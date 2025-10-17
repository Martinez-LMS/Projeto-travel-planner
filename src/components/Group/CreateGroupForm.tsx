import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  FileText,
  Plus,
  X
} from 'lucide-react';
import { useTravelStore } from '../../store/travelStore';
import { useAuthStore } from '../../store/authStore';
import { NavigationActions } from '../Navigation/NavigationActions';
import { useGeocoding } from '../../hooks/useGeocoding';

const createGroupSchema = z.object({
  name: z.string().min(2, 'Nome deve ter pelo menos 2 caracteres'),
  description: z.string().optional(),
  destination: z.string().min(2, 'Destino é obrigatório'),
  startDate: z.string().min(1, 'Data de início é obrigatória'),
  endDate: z.string().min(1, 'Data de fim é obrigatória'),
  totalBudget: z.number().min(0, 'Orçamento deve ser positivo'),
});

type CreateGroupFormData = z.infer<typeof createGroupSchema>;

interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  color: string;
}

const defaultCategories: BudgetCategory[] = [
  { id: '1', name: 'Hospedagem', allocated: 0, color: '#16a34a' },
  { id: '2', name: 'Alimentação', allocated: 0, color: '#16a34a' },
  { id: '3', name: 'Transporte', allocated: 0, color: '#16a34a' },
  { id: '4', name: 'Atrações', allocated: 0, color: '#16a34a' },
];

export const CreateGroupForm: React.FC = () => {
  const navigate = useNavigate();
  const { createGroup } = useTravelStore();
  const { user } = useAuthStore();
  const [isLoading, setIsLoading] = useState(false);
  const [categories, setCategories] = useState<BudgetCategory[]>(defaultCategories);
  const [newCategoryName, setNewCategoryName] = useState('');
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    setError,
    watch,
  } = useForm<CreateGroupFormData>({
    resolver: zodResolver(createGroupSchema),
  });

  // Geocoding para o destino
  const { coordinates: destinationCoordinates, formattedAddress: destinationAddress } = useGeocoding(watch('destination') || '');

  const totalBudget = watch('totalBudget') || 0;
  const totalAllocated = categories.reduce((acc, cat) => acc + cat.allocated, 0);

  const addCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory: BudgetCategory = {
        id: Date.now().toString(),
        name: newCategoryName.trim(),
        allocated: 0,
        color: '#16a34a',
      };
      setCategories([...categories, newCategory]);
      setNewCategoryName('');
    }
  };

  const removeCategory = (id: string) => {
    setCategories(categories.filter(cat => cat.id !== id));
  };

  const updateCategoryAllocation = (id: string, allocated: number) => {
    setCategories(categories.map(cat => 
      cat.id === id ? { ...cat, allocated } : cat
    ));
  };

  const onSubmit = async (data: CreateGroupFormData) => {
    if (totalAllocated > totalBudget) {
      setError('totalBudget', {
        message: 'Total alocado nas categorias não pode ser maior que o orçamento total',
      });
      return;
    }

    setIsLoading(true);
    try {
      const groupData = {
        name: data.name,
        description: data.description,
        destination: data.destination,
        startDate: new Date(data.startDate),
        endDate: new Date(data.endDate),
        createdBy: user?.id || '',
        members: [
          {
            id: '1',
            userId: user?.id || '',
            user: user!,
            role: 'admin' as const,
            joinedAt: new Date(),
          },
        ],
        itinerary: [],
        budget: {
          total: data.totalBudget,
          categories: categories.map(cat => ({
            id: cat.id,
            name: cat.name,
            allocated: cat.allocated,
            spent: 0,
            color: cat.color,
          })),
          expenses: [],
          contributions: [],
        },
        photos: [],
      };

      const newGroup = await createGroup(groupData);
      navigate(`/group/${newGroup.id}`);
    } catch (error) {
      setError('root', {
        message: error instanceof Error ? error.message : 'Erro ao criar grupo',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <button
              onClick={() => navigate('/groups')}
              style={{ 
                padding: '0.5rem', 
                backgroundColor: 'transparent', 
                border: 'none', 
                cursor: 'pointer',
                borderRadius: '8px',
                color: '#6b7280',
                flexShrink: 0
              }}
            >
              <ArrowLeft size={20} />
            </button>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem', whiteSpace: 'nowrap' }}>
                Nova Viagem
              </h1>
              <p style={{ color: '#6b7280', whiteSpace: 'nowrap' }}>
                Planeje uma viagem incrível com seus amigos
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <form onSubmit={handleSubmit(onSubmit)} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Basic Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '12px', 
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', 
              border: '1px solid #e5e7eb', 
              padding: '1.5rem' 
            }}
          >
            <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <FileText size={20} />
              Informações Básicas
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              <div>
                <label htmlFor="name" className="form-label">
                  Nome da Viagem *
                </label>
                <input
                  {...register('name')}
                  type="text"
                  className="form-input"
                  placeholder="Ex: Viagem para Paris"
                />
                {errors.name && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="destination" className="form-label">
                  Destino *
                </label>
                <input
                  {...register('destination')}
                  type="text"
                  className="form-input"
                  placeholder="Ex: Paris, França"
                />
                {errors.destination && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    {errors.destination.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="startDate" className="form-label">
                  Data de Início *
                </label>
                <input
                  {...register('startDate')}
                  type="date"
                  className="form-input"
                />
                {errors.startDate && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    {errors.startDate.message}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="endDate" className="form-label">
                  Data de Fim *
                </label>
                <input
                  {...register('endDate')}
                  type="date"
                  className="form-input"
                />
                {errors.endDate && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    {errors.endDate.message}
                  </p>
                )}
              </div>
            </div>

            <div style={{ marginTop: '1.5rem' }}>
              <label htmlFor="description" className="form-label">
                Descrição (opcional)
              </label>
              <textarea
                {...register('description')}
                rows={3}
                className="form-input"
                placeholder="Descreva sua viagem..."
                style={{ resize: 'vertical' }}
              />
            </div>
          </motion.div>

          {/* Budget */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            style={{ 
              backgroundColor: 'white', 
              borderRadius: '12px', 
              boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', 
              border: '1px solid #e5e7eb', 
              padding: '1.5rem' 
            }}
          >
            <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <DollarSign size={20} />
              Orçamento
            </h2>
            
            <div style={{ marginBottom: '1.5rem' }}>
              <label htmlFor="totalBudget" className="form-label">
                Orçamento Total (R$) *
              </label>
              <input
                {...register('totalBudget', { valueAsNumber: true })}
                type="number"
                min="0"
                step="0.01"
                className="form-input"
                placeholder="0.00"
              />
              {errors.totalBudget && (
                <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                  {errors.totalBudget.message}
                </p>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <h3 style={{ fontWeight: '500', color: '#111827' }}>Categorias de Orçamento</h3>
              
              {categories.map((category) => (
                <div key={category.id} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div 
                    style={{ 
                      width: '16px', 
                      height: '16px', 
                      borderRadius: '50%',
                      backgroundColor: category.color 
                    }}
                  />
                  <span style={{ flex: 1, fontSize: '0.875rem', fontWeight: '500', color: '#374151' }}>
                    {category.name}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <span style={{ fontSize: '0.875rem', color: '#6b7280' }}>R$</span>
                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={category.allocated}
                      onChange={(e) => updateCategoryAllocation(category.id, parseFloat(e.target.value) || 0)}
                      style={{
                        width: '96px',
                        padding: '0.5rem 0.75rem',
                        border: '1px solid #d1d5db',
                        borderRadius: '8px',
                        fontSize: '0.875rem',
                        outline: 'none'
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => removeCategory(category.id)}
                      style={{
                        padding: '0.25rem',
                        color: '#dc2626',
                        backgroundColor: 'transparent',
                        border: 'none',
                        cursor: 'pointer'
                      }}
                    >
                      <X size={16} />
                    </button>
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                <input
                  type="text"
                  value={newCategoryName}
                  onChange={(e) => setNewCategoryName(e.target.value)}
                  placeholder="Nova categoria"
                  style={{
                    flex: 1,
                    padding: '0.5rem 0.75rem',
                    border: '1px solid #d1d5db',
                    borderRadius: '8px',
                    fontSize: '0.875rem',
                    outline: 'none'
                  }}
                />
                <button
                  type="button"
                  onClick={addCategory}
                  className="btn btn-primary"
                  style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                >
                  <Plus size={16} />
                  <span>Adicionar</span>
                </button>
              </div>

              <div style={{ paddingTop: '1rem', borderTop: '1px solid #e5e7eb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontWeight: '500', color: '#111827' }}>Total Alocado:</span>
                  <span style={{ 
                    fontWeight: '600', 
                    color: totalAllocated > totalBudget ? '#dc2626' : '#16a34a' 
                  }}>
                    R$ {totalAllocated.toFixed(2)}
                  </span>
                </div>
                {totalAllocated > totalBudget && (
                  <p style={{ color: '#dc2626', fontSize: '0.875rem', marginTop: '0.25rem' }}>
                    Total alocado excede o orçamento total
                  </p>
                )}
              </div>
            </div>
          </motion.div>

          {/* Navigation Preview */}
          {watch('destination') && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              style={{ 
                backgroundColor: 'white', 
                borderRadius: '12px', 
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', 
                border: '1px solid #e5e7eb', 
                padding: '1.5rem' 
              }}
            >
              <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Navigation size={20} />
                Navegação para o Destino
              </h2>
              <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem' }}>
                Teste a navegação para o destino do seu grupo
              </p>
              <NavigationActions
                destination={watch('destination') || ''}
                address={destinationAddress || undefined}
                coordinates={destinationCoordinates || undefined}
              />
            </motion.div>
          )}

          {/* Error Message */}
          {errors.root && (
            <div style={{ 
              backgroundColor: '#fef2f2', 
              border: '1px solid #fecaca', 
              borderRadius: '8px', 
              padding: '1rem' 
            }}>
              <p style={{ color: '#dc2626', fontSize: '0.875rem' }}>
                {errors.root.message}
              </p>
            </div>
          )}

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}
          >
            <button
              type="button"
              onClick={() => navigate('/dashboard')}
              className="btn btn-secondary"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="btn btn-primary"
            >
              {isLoading ? 'Criando...' : 'Criar Viagem'}
            </button>
          </motion.div>
        </form>
      </div>
    </div>
  );
};
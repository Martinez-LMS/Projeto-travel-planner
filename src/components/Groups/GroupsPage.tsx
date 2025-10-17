import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign,
  MoreVertical,
  Edit3,
  Trash2,
  Share2
} from 'lucide-react';
import { useTravelStore } from '../../store/travelStore';
import { useAuthStore } from '../../store/authStore';

export const GroupsPage: React.FC = () => {
  const { groups } = useTravelStore();
  const { user } = useAuthStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'upcoming' | 'completed'>('all');

  const filteredGroups = groups.filter(group => {
    const matchesSearch = group.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         group.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const now = new Date();
    const startDate = new Date(group.startDate);
    const endDate = new Date(group.endDate);
    
    let matchesFilter = true;
    if (filterStatus === 'active') {
      matchesFilter = startDate <= now && endDate >= now;
    } else if (filterStatus === 'upcoming') {
      matchesFilter = startDate > now;
    } else if (filterStatus === 'completed') {
      matchesFilter = endDate < now;
    }
    
    return matchesSearch && matchesFilter;
  });

  const getStatusColor = (group: any) => {
    const now = new Date();
    const startDate = new Date(group.startDate);
    const endDate = new Date(group.endDate);
    
    if (startDate > now) return '#f59e0b'; // Amarelo - Próximo
    if (startDate <= now && endDate >= now) return '#16a34a'; // Verde - Ativo
    return '#6b7280'; // Cinza - Concluído
  };

  const getStatusText = (group: any) => {
    const now = new Date();
    const startDate = new Date(group.startDate);
    const endDate = new Date(group.endDate);
    
    if (startDate > now) return 'Próximo';
    if (startDate <= now && endDate >= now) return 'Ativo';
    return 'Concluído';
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        {/* Header com fundo branco */}
        <div className="groups-header">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '2rem' }}>
            <div style={{ flex: 1 }}>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem', whiteSpace: 'nowrap' }}>
                Minhas Viagens
              </h1>
              <p style={{ color: '#6b7280', whiteSpace: 'nowrap' }}>
                Gerencie suas viagens
              </p>
            </div>
            <div style={{ flexShrink: 0 }}>
              <Link
                to="/create-group"
                className="btn btn-primary"
                style={{ textDecoration: 'none', whiteSpace: 'nowrap' }}
              >
                <Plus size={20} />
                <span>Nova Viagem</span>
              </Link>
            </div>
          </div>
        </div>

        {/* Filtros e Busca */}
        <div style={{ 
          backgroundColor: 'white', 
          borderRadius: '12px', 
          padding: '1.5rem', 
          marginBottom: '2rem',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            {/* Busca */}
            <div style={{ position: 'relative', flex: '1', minWidth: '300px' }}>
              <Search size={20} style={{ 
                position: 'absolute', 
                left: '0.75rem', 
                top: '50%', 
                transform: 'translateY(-50%)', 
                color: '#9ca3af' 
              }} />
              <input
                type="text"
                placeholder="Buscar viagens..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                style={{
                  width: '100%',
                  padding: '0.75rem 0.75rem 0.75rem 2.75rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  fontSize: '1rem',
                  outline: 'none'
                }}
              />
            </div>

            {/* Filtro de Status */}
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value as any)}
              style={{
                padding: '0.75rem 1rem',
                border: '1px solid #d1d5db',
                borderRadius: '8px',
                fontSize: '1rem',
                backgroundColor: 'white',
                outline: 'none',
                cursor: 'pointer'
              }}
            >
              <option value="all">Todas as viagens</option>
              <option value="upcoming">Próximos</option>
              <option value="active">Ativos</option>
              <option value="completed">Concluídos</option>
            </select>
          </div>
        </div>

        {/* Lista de Viagens */}
        {filteredGroups.length === 0 ? (
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '12px', 
            padding: '3rem', 
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <MapPin size={48} style={{ color: '#9ca3af', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>
              {searchTerm ? 'Nenhuma viagem encontrada' : 'Nenhuma viagem ainda'}
            </h3>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
              {searchTerm 
                ? 'Tente ajustar os filtros de busca' 
                : 'Crie sua primeira viagem'
              }
            </p>
            {!searchTerm && (
              <Link
                to="/create-group"
                className="btn btn-primary"
                style={{ textDecoration: 'none', display: 'inline-flex' }}
              >
                <Plus size={20} />
                <span>Criar Primeira Viagem</span>
              </Link>
            )}
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            {filteredGroups.map((group, index) => (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ 
                  backgroundColor: 'white', 
                  borderRadius: '12px', 
                  padding: '1.5rem',
                  boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                  border: '1px solid #e5e7eb',
                  transition: 'box-shadow 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)'}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
                      <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827' }}>
                        {group.name}
                      </h3>
                      <span style={{
                        padding: '0.25rem 0.75rem',
                        borderRadius: '12px',
                        fontSize: '0.75rem',
                        fontWeight: '500',
                        backgroundColor: getStatusColor(group) + '20',
                        color: getStatusColor(group)
                      }}>
                        {getStatusText(group)}
                      </span>
                    </div>
                    
                    <p style={{ color: '#6b7280', marginBottom: '1rem' }}>
                      {group.description || 'Sem descrição'}
                    </p>

                    <div style={{ display: 'flex', gap: '1.5rem', marginBottom: '1rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280' }}>
                        <MapPin size={16} />
                        <span style={{ fontSize: '0.875rem' }}>{group.destination}</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280' }}>
                        <Calendar size={16} />
                        <span style={{ fontSize: '0.875rem' }}>
                          {new Date(group.startDate).toLocaleDateString('pt-BR')} - {new Date(group.endDate).toLocaleDateString('pt-BR')}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280' }}>
                        <Users size={16} />
                        <span style={{ fontSize: '0.875rem' }}>{group.members.length} membros</span>
                      </div>
                    </div>

                    <div style={{ display: 'flex', gap: '1rem' }}>
                      <Link
                        to={`/group/${group.id}`}
                        className="btn btn-primary"
                        style={{ textDecoration: 'none', padding: '0.5rem 1rem', fontSize: '0.875rem' }}
                      >
                        Ver Detalhes
                      </Link>
                      <button
                        style={{
                          padding: '0.5rem 1rem',
                          border: '1px solid #d1d5db',
                          borderRadius: '8px',
                          backgroundColor: 'white',
                          color: '#374151',
                          fontSize: '0.875rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.5rem'
                        }}
                      >
                        <Share2 size={16} />
                        Compartilhar
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <button
                      style={{
                        padding: '0.5rem',
                        border: 'none',
                        backgroundColor: 'transparent',
                        color: '#6b7280',
                        cursor: 'pointer',
                        borderRadius: '4px'
                      }}
                    >
                      <MoreVertical size={20} />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

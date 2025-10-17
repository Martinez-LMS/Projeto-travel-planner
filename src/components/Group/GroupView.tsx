import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  DollarSign, 
  Camera, 
  MessageCircle,
  Plus,
  Navigation,
  Car,
  Clock,
  Edit3,
  Trash2
} from 'lucide-react';
import { useTravelStore } from '../../store/travelStore';
import { useAuthStore } from '../../store/authStore';
import { NavigationActions } from '../Navigation/NavigationActions';
import { useGeocoding } from '../../hooks/useGeocoding';
import type { ItineraryItem } from '../../types/index';

export const GroupView: React.FC = () => {
  const { groupId } = useParams<{ groupId: string }>();
  const navigate = useNavigate();
  const { groups, currentGroup, setCurrentGroup } = useTravelStore();
  const { user } = useAuthStore();
  const [activeTab, setActiveTab] = useState<'itinerary' | 'budget' | 'photos' | 'chat'>('itinerary');

  // Função para obter coordenadas do destino do grupo - MOVIDA PARA ANTES DO RETURN CONDICIONAL
  const { coordinates: groupCoordinates, formattedAddress: groupAddress } = useGeocoding(currentGroup?.destination || '');

  React.useEffect(() => {
    if (groupId) {
      setCurrentGroup(groupId);
    }
  }, [groupId, setCurrentGroup]);

  if (!currentGroup) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Grupo não encontrado</h2>
          <button
            onClick={() => navigate('/dashboard')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Voltar ao Dashboard
          </button>
        </div>
      </div>
    );
  }

  const tabs = [
    { id: 'itinerary', label: 'Itinerário', icon: MapPin },
    { id: 'budget', label: 'Orçamento', icon: DollarSign },
    { id: 'photos', label: 'Fotos', icon: Camera },
    { id: 'chat', label: 'Chat', icon: MessageCircle },
  ] as const;

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              {/* <button
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button> */}
              <div>
                <h1 className="text-2xl font-bold text-gray-900">{currentGroup.name}</h1>
                <p className="text-gray-600 mt-1">{currentGroup.destination}</p>
                <div className="group-info">
                  <span className="group-info-item calendar">
                    <Calendar className="w-4 h-4" />
                    {new Date(currentGroup.startDate).toLocaleDateString('pt-BR')} - {new Date(currentGroup.endDate).toLocaleDateString('pt-BR')}
                  </span>
                  <span className="group-info-item members">
                    <Users className="w-4 h-4" />
                    {currentGroup.members.length} membros
                  </span>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="btn-add-activity">
                <Plus className="w-4 h-4" />
                <span>Adicionar Atividade</span>
              </button>
            </div>
          </div>
          
          {/* Navigation Actions */}
          <div className="navigation-section">
            <div className="navigation-header">
              <Navigation className="w-5 h-5" />
              Navegação para o Destino
            </div>
            <p className="navigation-description">
              Teste a navegação para o destino do seu grupo
            </p>
            <NavigationActions
              destination={currentGroup.destination}
              address={groupAddress || undefined}
              coordinates={groupCoordinates || undefined}
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-gray-50 py-4" style={{ border: 'none', borderTop: 'none', borderBottom: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <div className="container" style={{ border: 'none' }}>
          <nav className="tab-navigation">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`tab-button ${activeTab === tab.id ? 'active' : ''}`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Content */}
      <div className="dashboard-content">
        {activeTab === 'itinerary' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-gray-900">Itinerário da Viagem</h2>
              <button className="btn-add-activity">
                <Plus className="w-4 h-4" />
                <span>Nova Atividade</span>
              </button>
            </div>

            <div className="space-y-4">
              {currentGroup.itinerary.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="activity-card"
                >
                  <div className="activity-header">
                    <div className="flex items-start">
                      <div className="activity-icon">
                        <Clock className="w-4 h-4 text-blue-600" />
                      </div>
                      <div className="activity-content">
                        <h3 className="activity-title">{item.title}</h3>
                        <p className="activity-time">
                          {new Date(item.startTime).toLocaleString('pt-BR')}
                          {item.endTime && ` - ${new Date(item.endTime).toLocaleString('pt-BR')}`}
                        </p>
                        
                        {item.description && (
                          <p className="activity-description">{item.description}</p>
                        )}
                        
                        <div className="activity-location">
                          <MapPin className="w-4 h-4" />
                          <span>{item.location.name}</span>
                          <span className="text-gray-400">•</span>
                          <span>{item.location.address}</span>
                        </div>

                        {item.cost && (
                          <div className="activity-cost">
                            <DollarSign className="w-4 h-4" />
                            <span>R$ {item.cost.toFixed(2)}</span>
                          </div>
                        )}

                        {/* Navigation Actions for this item */}
                        <NavigationActions
                          destination={item.title}
                          address={item.location.address}
                          coordinates={item.location.coordinates}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="activity-actions">
                    <button className="activity-action-button">
                      <Edit3 className="w-4 h-4" />
                    </button>
                    <button className="activity-action-button delete">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              ))}

              {currentGroup.itinerary.length === 0 && (
                <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                  <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Nenhuma atividade ainda
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Adicione atividades ao seu itinerário para começar a planejar
                  </p>
                  <button className="btn-add-activity mx-auto">
                    <Plus className="w-5 h-5" />
                    <span>Adicionar Primeira Atividade</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'budget' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Orçamento da Viagem</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Budget Overview */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Resumo do Orçamento</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Planejado</span>
                    <span className="font-semibold text-gray-900">R$ {currentGroup.budget.total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Total Gasto</span>
                    <span className="font-semibold text-red-600">
                      R$ {currentGroup.budget.expenses.reduce((acc, exp) => acc + exp.amount, 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Restante</span>
                    <span className="font-semibold text-green-600">
                      R$ {(currentGroup.budget.total - currentGroup.budget.expenses.reduce((acc, exp) => acc + exp.amount, 0)).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Categorias</h3>
                <div className="space-y-3">
                  {currentGroup.budget.categories.map((category) => (
                    <div key={category.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-gray-700">{category.name}</span>
                        <span className="text-sm text-gray-600">
                          R$ {category.spent.toFixed(2)} / R$ {category.allocated.toFixed(2)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${Math.min((category.spent / category.allocated) * 100, 100)}%`,
                            backgroundColor: category.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'photos' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Fotos da Viagem</h2>
            {currentGroup.photos.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-xl border border-gray-200">
                <Camera className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhuma foto ainda
                </h3>
                <p className="text-gray-600 mb-6">
                  Compartilhe fotos da sua viagem com o grupo
                </p>
                <button className="btn-add-activity mx-auto">
                  <Plus className="w-5 h-5" />
                  <span>Adicionar Fotos</span>
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {currentGroup.photos.map((photo) => (
                  <div key={photo.id} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
                    <img
                      src={photo.url}
                      alt={photo.caption || 'Foto da viagem'}
                      className="w-full h-48 object-cover"
                    />
                    {photo.caption && (
                      <div className="p-4">
                        <p className="text-sm text-gray-700">{photo.caption}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'chat' && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-gray-900">Chat do Grupo</h2>
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 h-96 flex flex-col">
              <div className="flex-1 p-6 overflow-y-auto">
                <div className="text-center py-12">
                  <MessageCircle className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">
                    Chat em breve
                  </h3>
                  <p className="text-gray-600">
                    O sistema de chat será implementado em breve
                  </p>
                </div>
              </div>
              <div className="border-t border-gray-200 p-4">
                <div className="flex items-center space-x-3">
                  <input
                    type="text"
                    placeholder="Digite sua mensagem..."
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    disabled
                  />
                  <button
                    disabled
                    className="bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed"
                  >
                    Enviar
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

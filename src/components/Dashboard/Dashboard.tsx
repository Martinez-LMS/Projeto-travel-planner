import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Users, 
  Calendar, 
  DollarSign, 
  Camera, 
  MessageCircle,
  Plus,
  ArrowRight,
  TrendingUp,
  Clock
} from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { useTravelStore } from '../../store/travelStore';

export const Dashboard: React.FC = () => {
  const { user } = useAuthStore();
  const { groups } = useTravelStore();

  const stats = [
    {
      title: 'Grupos Ativos',
      value: groups.length,
      icon: Users,
      change: '+2 este mês',
    },
    {
      title: 'Viagens Planejadas',
      value: groups.filter(g => new Date(g.startDate) > new Date()).length,
      icon: Calendar,
      change: '+1 esta semana',
    },
    {
      title: 'Total Gasto',
      value: 'R$ 2.450',
      icon: DollarSign,
      change: '+15% vs mês passado',
    },
    {
      title: 'Fotos Compartilhadas',
      value: groups.reduce((acc, g) => acc + g.photos.length, 0),
      icon: Camera,
      change: '+23 esta semana',
    },
  ];

  const recentActivities = [
    {
      id: '1',
      type: 'itinerary',
      title: 'Nova atividade adicionada',
      description: 'Torre Eiffel foi adicionada ao itinerário de Paris',
      time: '2 horas atrás',
      group: 'Viagem para Paris',
    },
    {
      id: '2',
      type: 'expense',
      title: 'Nova despesa registrada',
      description: 'João pagou R$ 150 pelo hotel',
      time: '4 horas atrás',
      group: 'Viagem para Paris',
    },
    {
      id: '3',
      type: 'photo',
      title: 'Nova foto compartilhada',
      description: 'Maria compartilhou uma foto do Jardim de Luxemburgo',
      time: '1 dia atrás',
      group: 'Viagem para Paris',
    },
  ];

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem' }}>
                Olá, {user?.name}! 👋
              </h1>
              <p style={{ color: '#6b7280' }}>
                Bem-vindo ao seu painel de viagens
              </p>
            </div>
            <Link
              to="/create-group"
              className="btn btn-primary"
              style={{ textDecoration: 'none' }}
            >
              <Plus size={20} />
              <span>Nova Viagem</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        {/* Stats Grid */}
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="stat-card"
            >
              <div className="stat-content">
                <div className="stat-info">
                  <h3>{stat.title}</h3>
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-change">
                    <TrendingUp size={12} />
                    {stat.change}
                  </div>
                </div>
                <div className="stat-icon" style={{ backgroundColor: '#16a34a' }}>
                  <stat.icon size={24} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          {/* Recent Groups */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827' }}>Seus Grupos</h2>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>Grupos de viagem que você participa</p>
            </div>
            <div style={{ padding: '1.5rem' }}>
              {groups.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                  <MapPin size={48} style={{ color: '#9ca3af', margin: '0 auto 1rem' }} />
                  <h3 style={{ fontSize: '1.125rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>
                    Nenhum grupo ainda
                  </h3>
                  <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>
                    Crie seu primeiro grupo de viagem ou entre em um existente
                  </p>
                  <Link
                    to="/create-group"
                    className="btn btn-primary"
                    style={{ textDecoration: 'none', display: 'inline-flex' }}
                  >
                    <Plus size={20} />
                    <span>Nova Viagem</span>
                  </Link>
                </div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {groups.map((group, index) => (
                    <motion.div
                      key={group.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      style={{ border: '1px solid #e5e7eb', borderRadius: '8px', padding: '1rem', transition: 'box-shadow 0.2s' }}
                      onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
                      onMouseLeave={(e) => e.currentTarget.style.boxShadow = 'none'}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <div style={{ flex: 1 }}>
                          <h3 style={{ fontWeight: '600', color: '#111827' }}>{group.name}</h3>
                          <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>{group.destination}</p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.5rem', fontSize: '0.75rem', color: '#6b7280' }}>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <Calendar size={12} />
                              {new Date(group.startDate).toLocaleDateString('pt-BR')}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                              <Users size={12} />
                              {group.members.length} membros
                            </span>
                          </div>
                        </div>
                        <Link
                          to={`/group/${group.id}`}
                          style={{ color: '#16a34a', textDecoration: 'none' }}
                        >
                          <ArrowRight size={20} />
                        </Link>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Recent Activities */}
          <div style={{ backgroundColor: 'white', borderRadius: '12px', boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)', border: '1px solid #e5e7eb' }}>
            <div style={{ padding: '1.5rem', borderBottom: '1px solid #e5e7eb' }}>
              <h2 style={{ fontSize: '1.125rem', fontWeight: '600', color: '#111827' }}>Atividades Recentes</h2>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>Últimas atualizações dos seus grupos</p>
            </div>
            <div style={{ padding: '1.5rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {recentActivities.map((activity, index) => (
                  <motion.div
                    key={activity.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}
                  >
                    <div style={{ width: '32px', height: '32px', backgroundColor: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      {activity.type === 'itinerary' && <MapPin size={16} style={{ color: '#16a34a' }} />}
                      {activity.type === 'expense' && <DollarSign size={16} style={{ color: '#16a34a' }} />}
                      {activity.type === 'photo' && <Camera size={16} style={{ color: '#16a34a' }} />}
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '0.875rem', fontWeight: '500', color: '#111827' }}>{activity.title}</p>
                      <p style={{ fontSize: '0.875rem', color: '#6b7280', marginTop: '0.25rem' }}>{activity.description}</p>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.5rem' }}>
                        <span style={{ fontSize: '0.75rem', color: '#6b7280' }}>{activity.group}</span>
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af' }}>•</span>
                        <span style={{ fontSize: '0.75rem', color: '#6b7280', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                          <Clock size={12} />
                          {activity.time}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
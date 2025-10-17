import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  MapPin, 
  Star, 
  Users, 
  Calendar,
  Plane,
  Mountain,
  Camera,
  Heart,
  Share2
} from 'lucide-react';
import { NavigationActions } from '../Navigation/NavigationActions';

interface Destination {
  id: string;
  name: string;
  country: string;
  image: string;
  rating: number;
  price: string;
  description: string;
  attractions: string[];
  bestTime: string;
  duration: string;
}

const mockDestinations: Destination[] = [
  {
    id: '1',
    name: 'Paris',
    country: 'França',
    image: 'https://images.unsplash.com/photo-1502602898536-47ad22581b52?w=400&h=300&fit=crop',
    rating: 4.8,
    price: 'R$ 3.500',
    description: 'A cidade luz, famosa por sua arquitetura, arte e gastronomia.',
    attractions: ['Torre Eiffel', 'Louvre', 'Notre-Dame', 'Champs-Élysées'],
    bestTime: 'Abril - Outubro',
    duration: '5-7 dias'
  },
  {
    id: '2',
    name: 'Tóquio',
    country: 'Japão',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=400&h=300&fit=crop',
    rating: 4.9,
    price: 'R$ 4.200',
    description: 'Metrópole futurista que combina tradição e modernidade.',
    attractions: ['Senso-ji', 'Tokyo Skytree', 'Shibuya', 'Tsukiji'],
    bestTime: 'Março - Maio',
    duration: '7-10 dias'
  },
  {
    id: '3',
    name: 'Nova York',
    country: 'Estados Unidos',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=400&h=300&fit=crop',
    rating: 4.7,
    price: 'R$ 2.800',
    description: 'A cidade que nunca dorme, cheia de energia e oportunidades.',
    attractions: ['Times Square', 'Central Park', 'Estatua da Liberdade', 'Brooklyn Bridge'],
    bestTime: 'Abril - Junho',
    duration: '5-7 dias'
  },
  {
    id: '4',
    name: 'Londres',
    country: 'Reino Unido',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop',
    rating: 4.6,
    price: 'R$ 3.200',
    description: 'História, cultura e tradição em uma cidade cosmopolita.',
    attractions: ['Big Ben', 'London Eye', 'Tower Bridge', 'British Museum'],
    bestTime: 'Maio - Setembro',
    duration: '5-7 dias'
  },
  {
    id: '5',
    name: 'Roma',
    country: 'Itália',
    image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop',
    rating: 4.8,
    price: 'R$ 2.900',
    description: 'A cidade eterna, berço da civilização ocidental.',
    attractions: ['Coliseu', 'Vaticano', 'Fontana di Trevi', 'Pantheon'],
    bestTime: 'Abril - Junho',
    duration: '4-6 dias'
  },
  {
    id: '6',
    name: 'Barcelona',
    country: 'Espanha',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400&h=300&fit=crop',
    rating: 4.7,
    price: 'R$ 2.600',
    description: 'Arte, arquitetura e praias mediterrâneas.',
    attractions: ['Sagrada Família', 'Park Güell', 'Las Ramblas', 'Casa Batlló'],
    bestTime: 'Maio - Setembro',
    duration: '4-6 dias'
  }
];

export const ExplorePage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'europe' | 'asia' | 'americas'>('all');

  const categories = [
    { id: 'all', name: 'Todos', icon: Plane },
    { id: 'europe', name: 'Europa', icon: Mountain },
    { id: 'asia', name: 'Ásia', icon: Camera },
    { id: 'americas', name: 'Américas', icon: Heart },
  ];

  const filteredDestinations = mockDestinations.filter(destination => {
    const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         destination.country.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesCategory = true;
    if (selectedCategory === 'europe') {
      matchesCategory = ['França', 'Reino Unido', 'Itália', 'Espanha'].includes(destination.country);
    } else if (selectedCategory === 'asia') {
      matchesCategory = ['Japão'].includes(destination.country);
    } else if (selectedCategory === 'americas') {
      matchesCategory = ['Estados Unidos'].includes(destination.country);
    }
    
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="dashboard-container">
      {/* Header */}
      <div className="dashboard-header">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#111827', marginBottom: '0.25rem' }}>
                Explorar Destinos
              </h1>
              <p style={{ color: '#6b7280' }}>
                Descubra lugares incríveis para sua próxima viagem
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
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
                placeholder="Buscar destinos..."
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
          </div>

          {/* Categorias */}
          <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', flexWrap: 'wrap' }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id as any)}
                style={{
                  padding: '0.5rem 1rem',
                  border: '1px solid #d1d5db',
                  borderRadius: '8px',
                  backgroundColor: selectedCategory === category.id ? '#16a34a' : 'white',
                  color: selectedCategory === category.id ? 'white' : '#374151',
                  fontSize: '0.875rem',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  transition: 'all 0.2s'
                }}
              >
                <category.icon size={16} />
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Grid de Destinos */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', 
          gap: '1.5rem' 
        }}>
          {filteredDestinations.map((destination, index) => (
            <motion.div
              key={destination.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{ 
                backgroundColor: 'white', 
                borderRadius: '12px', 
                overflow: 'hidden',
                boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
                border: '1px solid #e5e7eb',
                transition: 'box-shadow 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 1px 3px 0 rgba(0, 0, 0, 0.1)'}
            >
              {/* Imagem */}
              <div style={{ position: 'relative', height: '200px', overflow: 'hidden' }}>
                <img
                  src={destination.image}
                  alt={destination.name}
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: 'cover' 
                  }}
                />
                <div style={{
                  position: 'absolute',
                  top: '0.75rem',
                  right: '0.75rem',
                  backgroundColor: 'rgba(0, 0, 0, 0.7)',
                  color: 'white',
                  padding: '0.25rem 0.5rem',
                  borderRadius: '4px',
                  fontSize: '0.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.25rem'
                }}>
                  <Star size={12} fill="currentColor" />
                  {destination.rating}
                </div>
              </div>

              {/* Conteúdo */}
              <div style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#111827', marginBottom: '0.25rem' }}>
                      {destination.name}
                    </h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#6b7280' }}>
                      <MapPin size={16} />
                      <span style={{ fontSize: '0.875rem' }}>{destination.country}</span>
                    </div>
                  </div>
                  <div style={{ 
                    backgroundColor: '#dcfce7', 
                    color: '#166534', 
                    padding: '0.25rem 0.75rem', 
                    borderRadius: '12px',
                    fontSize: '0.875rem',
                    fontWeight: '500'
                  }}>
                    {destination.price}
                  </div>
                </div>

                <p style={{ color: '#6b7280', fontSize: '0.875rem', marginBottom: '1rem', lineHeight: '1.5' }}>
                  {destination.description}
                </p>

                <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.75rem', color: '#6b7280' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Calendar size={12} />
                    <span>{destination.bestTime}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <Users size={12} />
                    <span>{destination.duration}</span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                  {destination.attractions.slice(0, 2).map((attraction, idx) => (
                    <span
                      key={idx}
                      style={{
                        backgroundColor: '#f3f4f6',
                        color: '#374151',
                        padding: '0.25rem 0.5rem',
                        borderRadius: '6px',
                        fontSize: '0.75rem'
                      }}
                    >
                      {attraction}
                    </span>
                  ))}
                  {destination.attractions.length > 2 && (
                    <span style={{
                      backgroundColor: '#f3f4f6',
                      color: '#374151',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem'
                    }}>
                      +{destination.attractions.length - 2}
                    </span>
                  )}
                </div>

                {/* Navigation Actions */}
                <NavigationActions
                  destination={`${destination.name}, ${destination.country}`}
                  address={`${destination.name}, ${destination.country}`}
                />

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
                  <button
                    className="btn btn-primary"
                    style={{ flex: 1, textDecoration: 'none', fontSize: '0.875rem', padding: '0.5rem 1rem' }}
                  >
                    Nova Viagem
                  </button>
                  <button
                    style={{
                      padding: '0.5rem',
                      border: '1px solid #d1d5db',
                      borderRadius: '8px',
                      backgroundColor: 'white',
                      color: '#6b7280',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}
                  >
                    <Share2 size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div style={{ 
            backgroundColor: 'white', 
            borderRadius: '12px', 
            padding: '3rem', 
            textAlign: 'center',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
            border: '1px solid #e5e7eb'
          }}>
            <Search size={48} style={{ color: '#9ca3af', margin: '0 auto 1rem' }} />
            <h3 style={{ fontSize: '1.125rem', fontWeight: '500', color: '#111827', marginBottom: '0.5rem' }}>
              Nenhum destino encontrado
            </h3>
            <p style={{ color: '#6b7280' }}>
              Tente ajustar os filtros de busca
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

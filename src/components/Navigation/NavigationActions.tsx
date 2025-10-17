import React, { useState } from 'react';
import { MapPin, Navigation, Car, ExternalLink, Copy, Check } from 'lucide-react';

interface NavigationActionsProps {
  destination: string;
  address?: string;
  coordinates?: {
    lat: number;
    lng: number;
  };
}

export const NavigationActions: React.FC<NavigationActionsProps> = ({
  destination,
  address,
  coordinates
}) => {
  const [copied, setCopied] = useState(false);

  // Função para abrir no Google Maps
  const openInGoogleMaps = () => {
    let url = '';
    
    if (coordinates) {
      // Se temos coordenadas, usar elas
      url = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
    } else if (address) {
      // Se temos endereço, usar ele
      url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address)}`;
    } else {
      // Se só temos o nome do destino, usar ele
      url = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination)}`;
    }
    
    window.open(url, '_blank');
  };

  // Função para abrir no Waze
  const openInWaze = () => {
    let url = '';
    
    if (coordinates) {
      url = `https://waze.com/ul?ll=${coordinates.lat},${coordinates.lng}&navigate=yes`;
    } else if (address) {
      url = `https://waze.com/ul?q=${encodeURIComponent(address)}&navigate=yes`;
    } else {
      url = `https://waze.com/ul?q=${encodeURIComponent(destination)}&navigate=yes`;
    }
    
    window.open(url, '_blank');
  };

  // Função para pedir Uber
  const requestUber = () => {
    let url = '';
    
    if (coordinates) {
      url = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&destination[latitude]=${coordinates.lat}&destination[longitude]=${coordinates.lng}&destination[formatted_address]=${encodeURIComponent(destination)}`;
    } else if (address) {
      url = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&destination[formatted_address]=${encodeURIComponent(address)}`;
    } else {
      url = `https://m.uber.com/ul/?action=setPickup&pickup=my_location&destination[formatted_address]=${encodeURIComponent(destination)}`;
    }
    
    window.open(url, '_blank');
  };

  // Função para copiar endereço
  const copyAddress = async () => {
    const textToCopy = address || destination;
    try {
      await navigator.clipboard.writeText(textToCopy);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Erro ao copiar endereço:', err);
    }
  };

  return (
    <div style={{ 
      backgroundColor: 'white', 
      borderRadius: '12px', 
      padding: '1rem', 
      boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
      border: '1px solid #e5e7eb',
      marginTop: '1rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
        <MapPin size={20} style={{ color: '#16a34a' }} />
        <h3 style={{ fontSize: '1rem', fontWeight: '600', color: '#111827' }}>
          Navegação
        </h3>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {/* Endereço */}
        <div style={{ 
          padding: '0.75rem', 
          backgroundColor: '#f9fafb', 
          borderRadius: '8px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <div>
            <p style={{ fontSize: '0.875rem', fontWeight: '500', color: '#374151', marginBottom: '0.25rem' }}>
              Destino
            </p>
            <p style={{ fontSize: '0.875rem', color: '#6b7280' }}>
              {address || destination}
            </p>
          </div>
          <button
            onClick={copyAddress}
            className="btn-copy"
            style={{
              color: copied ? '#16a34a' : '#6b7280',
              display: 'flex',
              alignItems: 'center',
              gap: '0.25rem'
            }}
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            <span style={{ fontSize: '0.75rem' }}>
              {copied ? 'Copiado!' : 'Copiar'}
            </span>
          </button>
        </div>

        {/* Botões de Ação */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))', gap: '0.75rem' }}>
          {/* Google Maps */}
          <button
            onClick={openInGoogleMaps}
            style={{
              padding: '0.75rem',
              backgroundColor: '#16a34a',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#15803d'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#16a34a'}
          >
            <Navigation size={16} />
            <span>Google Maps</span>
            <ExternalLink size={14} />
          </button>

          {/* Waze */}
          <button
            onClick={openInWaze}
            style={{
              padding: '0.75rem',
              backgroundColor: '#3b82f6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
          >
            <Navigation size={16} />
            <span>Waze</span>
            <ExternalLink size={14} />
          </button>

          {/* Uber */}
          <button
            onClick={requestUber}
            style={{
              padding: '0.75rem',
              backgroundColor: '#000000',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontSize: '0.875rem',
              fontWeight: '500',
              transition: 'background-color 0.2s'
            }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#374151'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#000000'}
          >
            <Car size={16} />
            <span>Pedir Uber</span>
            <ExternalLink size={14} />
          </button>
        </div>

        {/* Informação adicional */}
        <div style={{ 
          padding: '0.75rem', 
          backgroundColor: '#fef3c7', 
          borderRadius: '8px',
          border: '1px solid #f59e0b'
        }}>
          <p style={{ fontSize: '0.75rem', color: '#92400e', textAlign: 'center' }}>
            💡 Os aplicativos serão abertos em uma nova aba. Certifique-se de que estão instalados no seu dispositivo.
          </p>
        </div>
      </div>
    </div>
  );
};


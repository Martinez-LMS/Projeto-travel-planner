import { useState, useEffect } from 'react';

interface Coordinates {
  lat: number;
  lng: number;
}

interface GeocodingResult {
  coordinates: Coordinates | null;
  formattedAddress: string | null;
  isLoading: boolean;
  error: string | null;
}

// Hook para geocodificação usando a API do Google Maps
export const useGeocoding = (address: string): GeocodingResult => {
  const [coordinates, setCoordinates] = useState<Coordinates | null>(null);
  const [formattedAddress, setFormattedAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!address.trim()) {
      setCoordinates(null);
      setFormattedAddress(null);
      setError(null);
      return;
    }

    const geocodeAddress = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Simulação de geocodificação (em produção, usar API real)
        // Para demo, vamos simular coordenadas para alguns destinos conhecidos
        const mockCoordinates: Record<string, { lat: number; lng: number; formatted: string }> = {
          'paris': { lat: 48.8566, lng: 2.3522, formatted: 'Paris, França' },
          'paris, frança': { lat: 48.8566, lng: 2.3522, formatted: 'Paris, França' },
          'torre eiffel': { lat: 48.8584, lng: 2.2945, formatted: 'Torre Eiffel, Paris, França' },
          'louvre': { lat: 48.8606, lng: 2.3376, formatted: 'Museu do Louvre, Paris, França' },
          'notre-dame': { lat: 48.8530, lng: 2.3499, formatted: 'Notre-Dame de Paris, França' },
          'champs-élysées': { lat: 48.8566, lng: 2.2972, formatted: 'Champs-Élysées, Paris, França' },
          'tóquio': { lat: 35.6762, lng: 139.6503, formatted: 'Tóquio, Japão' },
          'tokyo': { lat: 35.6762, lng: 139.6503, formatted: 'Tóquio, Japão' },
          'nova york': { lat: 40.7128, lng: -74.0060, formatted: 'Nova York, NY, EUA' },
          'new york': { lat: 40.7128, lng: -74.0060, formatted: 'Nova York, NY, EUA' },
          'times square': { lat: 40.7580, lng: -73.9855, formatted: 'Times Square, Nova York, NY, EUA' },
          'central park': { lat: 40.7829, lng: -73.9654, formatted: 'Central Park, Nova York, NY, EUA' },
          'londres': { lat: 51.5074, lng: -0.1278, formatted: 'Londres, Reino Unido' },
          'london': { lat: 51.5074, lng: -0.1278, formatted: 'Londres, Reino Unido' },
          'big ben': { lat: 51.4994, lng: -0.1245, formatted: 'Big Ben, Londres, Reino Unido' },
          'london eye': { lat: 51.5033, lng: -0.1196, formatted: 'London Eye, Londres, Reino Unido' },
          'roma': { lat: 41.9028, lng: 12.4964, formatted: 'Roma, Itália' },
          'rome': { lat: 41.9028, lng: 12.4964, formatted: 'Roma, Itália' },
          'coliseu': { lat: 41.8902, lng: 12.4922, formatted: 'Coliseu, Roma, Itália' },
          'colosseum': { lat: 41.8902, lng: 12.4922, formatted: 'Coliseu, Roma, Itália' },
          'vaticano': { lat: 41.9022, lng: 12.4539, formatted: 'Vaticano, Roma, Itália' },
          'barcelona': { lat: 41.3851, lng: 2.1734, formatted: 'Barcelona, Espanha' },
          'sagrada família': { lat: 41.4036, lng: 2.1744, formatted: 'Sagrada Família, Barcelona, Espanha' },
          'park güell': { lat: 41.4145, lng: 2.1527, formatted: 'Park Güell, Barcelona, Espanha' },
        };

        const normalizedAddress = address.toLowerCase().trim();
        const found = mockCoordinates[normalizedAddress];

        if (found) {
          setCoordinates(found);
          setFormattedAddress(found.formatted);
        } else {
          // Se não encontrou nas coordenadas mockadas, usar o endereço original
          setCoordinates(null);
          setFormattedAddress(address);
        }
      } catch (err) {
        setError('Erro ao obter coordenadas do endereço');
        setCoordinates(null);
        setFormattedAddress(address);
      } finally {
        setIsLoading(false);
      }
    };

    // Debounce para evitar muitas chamadas
    const timeoutId = setTimeout(geocodeAddress, 500);
    return () => clearTimeout(timeoutId);
  }, [address]);

  return {
    coordinates,
    formattedAddress,
    isLoading,
    error,
  };
};

// Hook para geocodificação reversa (converter coordenadas em endereço)
export const useReverseGeocoding = (coordinates: Coordinates | null): GeocodingResult => {
  const [formattedAddress, setFormattedAddress] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!coordinates) {
      setFormattedAddress(null);
      setError(null);
      return;
    }

    const reverseGeocode = async () => {
      setIsLoading(true);
      setError(null);

      try {
        // Simulação de geocodificação reversa
        // Em produção, usar API real do Google Maps
        const mockAddresses: Record<string, string> = {
          '48.8566,2.3522': 'Paris, França',
          '48.8584,2.2945': 'Torre Eiffel, Paris, França',
          '35.6762,139.6503': 'Tóquio, Japão',
          '40.7128,-74.0060': 'Nova York, NY, EUA',
          '51.5074,-0.1278': 'Londres, Reino Unido',
          '41.9028,12.4964': 'Roma, Itália',
          '41.3851,2.1734': 'Barcelona, Espanha',
        };

        const coordKey = `${coordinates.lat},${coordinates.lng}`;
        const found = mockAddresses[coordKey];

        if (found) {
          setFormattedAddress(found);
        } else {
          setFormattedAddress(`${coordinates.lat}, ${coordinates.lng}`);
        }
      } catch (err) {
        setError('Erro ao obter endereço das coordenadas');
        setFormattedAddress(`${coordinates.lat}, ${coordinates.lng}`);
      } finally {
        setIsLoading(false);
      }
    };

    reverseGeocode();
  }, [coordinates]);

  return {
    coordinates,
    formattedAddress,
    isLoading,
    error,
  };
};


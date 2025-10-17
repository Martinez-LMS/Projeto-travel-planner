import { create } from 'zustand';
import type { TravelGroup, ItineraryItem, Budget, Expense, Photo, ChatMessage } from '../types/index';

interface TravelState {
  groups: TravelGroup[];
  currentGroup: TravelGroup | null;
  isLoading: boolean;
  
  // Group management
  createGroup: (groupData: Omit<TravelGroup, 'id' | 'createdAt' | 'updatedAt'>) => Promise<TravelGroup>;
  joinGroup: (groupId: string) => Promise<void>;
  leaveGroup: (groupId: string) => Promise<void>;
  setCurrentGroup: (groupId: string) => void;
  
  // Itinerary management
  addItineraryItem: (item: Omit<ItineraryItem, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateItineraryItem: (itemId: string, updates: Partial<ItineraryItem>) => Promise<void>;
  deleteItineraryItem: (itemId: string) => Promise<void>;
  reorderItinerary: (items: ItineraryItem[]) => Promise<void>;
  
  // Budget management
  addExpense: (expense: Omit<Expense, 'id'>) => Promise<void>;
  updateExpense: (expenseId: string, updates: Partial<Expense>) => Promise<void>;
  deleteExpense: (expenseId: string) => Promise<void>;
  
  // Photos
  addPhoto: (photo: Omit<Photo, 'id' | 'uploadedAt'>) => Promise<void>;
  deletePhoto: (photoId: string) => Promise<void>;
  
  // Chat
  addMessage: (message: Omit<ChatMessage, 'id' | 'createdAt'>) => Promise<void>;
}

// Mock data for development
const mockGroups: TravelGroup[] = [
  {
    id: '1',
    name: 'Viagem para Paris',
    description: 'Uma aventura incrível pela cidade luz',
    destination: 'Paris, França',
    startDate: new Date('2024-06-01'),
    endDate: new Date('2024-06-07'),
    createdBy: '1',
    members: [
      {
        id: '1',
        userId: '1',
        user: {
          id: '1',
          name: 'João Silva',
          email: 'joao@example.com',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
          createdAt: new Date('2024-01-01'),
        },
        role: 'admin',
        joinedAt: new Date('2024-01-01'),
      },
      {
        id: '2',
        userId: '2',
        user: {
          id: '2',
          name: 'Maria Santos',
          email: 'maria@example.com',
          avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face',
          createdAt: new Date('2024-01-02'),
        },
        role: 'member',
        joinedAt: new Date('2024-01-02'),
      },
    ],
    itinerary: [
      {
        id: '1',
        title: 'Chegada em Paris',
        description: 'Check-in no hotel e descanso',
        location: {
          name: 'Hotel Le Marais',
          address: '123 Rue de Rivoli, 75001 Paris, França',
          coordinates: { lat: 48.8566, lng: 2.3522 },
        },
        startTime: new Date('2024-06-01T14:00:00'),
        endTime: new Date('2024-06-01T16:00:00'),
        category: 'accommodation',
        cost: 150,
        createdBy: '1',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      },
      {
        id: '2',
        title: 'Torre Eiffel',
        description: 'Visita ao símbolo de Paris',
        location: {
          name: 'Torre Eiffel',
          address: 'Champ de Mars, 5 Avenue Anatole France, 75007 Paris, França',
          coordinates: { lat: 48.8584, lng: 2.2945 },
        },
        startTime: new Date('2024-06-02T10:00:00'),
        endTime: new Date('2024-06-02T12:00:00'),
        category: 'attraction',
        cost: 25,
        createdBy: '1',
        createdAt: new Date('2024-01-01'),
        updatedAt: new Date('2024-01-01'),
      },
    ],
    budget: {
      total: 2000,
      categories: [
        { id: '1', name: 'Hospedagem', allocated: 800, spent: 0, color: '#3b82f6' },
        { id: '2', name: 'Alimentação', allocated: 600, spent: 0, color: '#10b981' },
        { id: '3', name: 'Transporte', allocated: 400, spent: 0, color: '#f59e0b' },
        { id: '4', name: 'Atrações', allocated: 200, spent: 0, color: '#ef4444' },
      ],
      expenses: [],
      contributions: [],
    },
    photos: [],
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-01'),
  },
];

export const useTravelStore = create<TravelState>((set, get) => ({
  groups: mockGroups,
  currentGroup: null,
  isLoading: false,

  createGroup: async (groupData) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const newGroup: TravelGroup = {
      ...groupData,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    set(state => ({
      groups: [...state.groups, newGroup],
      currentGroup: newGroup,
      isLoading: false,
    }));
    
    return newGroup;
  },

  joinGroup: async (groupId: string) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set({ isLoading: false });
  },

  leaveGroup: async (groupId: string) => {
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      groups: state.groups.filter(g => g.id !== groupId),
      currentGroup: state.currentGroup?.id === groupId ? null : state.currentGroup,
      isLoading: false,
    }));
  },

  setCurrentGroup: (groupId: string) => {
    const group = get().groups.find(g => g.id === groupId);
    set({ currentGroup: group || null });
  },

  addItineraryItem: async (item) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newItem: ItineraryItem = {
      ...item,
      id: Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { ...g, itinerary: [...g.itinerary, newItem], updatedAt: new Date() }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { ...state.currentGroup, itinerary: [...state.currentGroup.itinerary, newItem], updatedAt: new Date() }
        : null,
      isLoading: false,
    }));
  },

  updateItineraryItem: async (itemId: string, updates: Partial<ItineraryItem>) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { 
              ...g, 
              itinerary: g.itinerary.map(item => 
                item.id === itemId 
                  ? { ...item, ...updates, updatedAt: new Date() }
                  : item
              ),
              updatedAt: new Date()
            }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { 
            ...state.currentGroup, 
            itinerary: state.currentGroup.itinerary.map(item => 
              item.id === itemId 
                ? { ...item, ...updates, updatedAt: new Date() }
                : item
            ),
            updatedAt: new Date()
          }
        : null,
      isLoading: false,
    }));
  },

  deleteItineraryItem: async (itemId: string) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { 
              ...g, 
              itinerary: g.itinerary.filter(item => item.id !== itemId),
              updatedAt: new Date()
            }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { 
            ...state.currentGroup, 
            itinerary: state.currentGroup.itinerary.filter(item => item.id !== itemId),
            updatedAt: new Date()
          }
        : null,
      isLoading: false,
    }));
  },

  reorderItinerary: async (items: ItineraryItem[]) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { ...g, itinerary: items, updatedAt: new Date() }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { ...state.currentGroup, itinerary: items, updatedAt: new Date() }
        : null,
      isLoading: false,
    }));
  },

  addExpense: async (expense) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newExpense: Expense = {
      ...expense,
      id: Date.now().toString(),
    };
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { 
              ...g, 
              budget: {
                ...g.budget,
                expenses: [...g.budget.expenses, newExpense],
                categories: g.budget.categories.map(cat => 
                  cat.name === expense.category 
                    ? { ...cat, spent: cat.spent + expense.amount }
                    : cat
                )
              },
              updatedAt: new Date()
            }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { 
            ...state.currentGroup, 
            budget: {
              ...state.currentGroup.budget,
              expenses: [...state.currentGroup.budget.expenses, newExpense],
              categories: state.currentGroup.budget.categories.map(cat => 
                cat.name === expense.category 
                  ? { ...cat, spent: cat.spent + expense.amount }
                  : cat
              )
            },
            updatedAt: new Date()
          }
        : null,
      isLoading: false,
    }));
  },

  updateExpense: async (expenseId: string, updates: Partial<Expense>) => {
    // Implementation similar to updateItineraryItem
    set({ isLoading: false });
  },

  deleteExpense: async (expenseId: string) => {
    // Implementation similar to deleteItineraryItem
    set({ isLoading: false });
  },

  addPhoto: async (photo) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newPhoto: Photo = {
      ...photo,
      id: Date.now().toString(),
      uploadedAt: new Date(),
    };
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { ...g, photos: [...g.photos, newPhoto], updatedAt: new Date() }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { ...state.currentGroup, photos: [...state.currentGroup.photos, newPhoto], updatedAt: new Date() }
        : null,
      isLoading: false,
    }));
  },

  deletePhoto: async (photoId: string) => {
    const { currentGroup } = get();
    if (!currentGroup) return;
    
    set({ isLoading: true });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 500));
    
    set(state => ({
      groups: state.groups.map(g => 
        g.id === currentGroup.id 
          ? { 
              ...g, 
              photos: g.photos.filter(photo => photo.id !== photoId),
              updatedAt: new Date()
            }
          : g
      ),
      currentGroup: state.currentGroup 
        ? { 
            ...state.currentGroup, 
            photos: state.currentGroup.photos.filter(photo => photo.id !== photoId),
            updatedAt: new Date()
          }
        : null,
      isLoading: false,
    }));
  },

  addMessage: async (message) => {
    // Implementation for chat messages
    set({ isLoading: false });
  },
}));

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  createdAt: Date;
}

export interface TravelGroup {
  id: string;
  name: string;
  description?: string;
  destination: string;
  startDate: Date;
  endDate: Date;
  createdBy: string;
  members: GroupMember[];
  itinerary: ItineraryItem[];
  budget: Budget;
  photos: Photo[];
  createdAt: Date;
  updatedAt: Date;
}

export interface GroupMember {
  id: string;
  userId: string;
  user: User;
  role: 'admin' | 'member';
  joinedAt: Date;
}

export interface ItineraryItem {
  id: string;
  title: string;
  description?: string;
  location: {
    name: string;
    address: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  startTime: Date;
  endTime?: Date;
  category: 'attraction' | 'restaurant' | 'transport' | 'accommodation' | 'activity' | 'other';
  cost?: number;
  notes?: string;
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Budget {
  total: number;
  categories: BudgetCategory[];
  expenses: Expense[];
  contributions: Contribution[];
}

export interface BudgetCategory {
  id: string;
  name: string;
  allocated: number;
  spent: number;
  color: string;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  category: string;
  paidBy: string;
  splitBetween: string[];
  date: Date;
  description?: string;
  receipt?: string;
}

export interface Contribution {
  id: string;
  userId: string;
  amount: number;
  date: Date;
  description?: string;
}

export interface Photo {
  id: string;
  url: string;
  caption?: string;
  uploadedBy: string;
  uploadedAt: Date;
  location?: {
    name: string;
    coordinates: {
      lat: number;
      lng: number;
    };
  };
  tags: string[];
}

export interface ChatMessage {
  id: string;
  groupId: string;
  userId: string;
  user: User;
  content: string;
  type: 'text' | 'image' | 'location' | 'expense';
  metadata?: any;
  createdAt: Date;
}

export interface Notification {
  id: string;
  userId: string;
  type: 'invitation' | 'expense' | 'itinerary' | 'message' | 'reminder';
  title: string;
  message: string;
  read: boolean;
  data?: any;
  createdAt: Date;
}

export interface LocationSuggestion {
  place_id: string;
  formatted_address: string;
  name: string;
  geometry: {
    location: {
      lat: number;
      lng: number;
    };
  };
  types: string[];
  rating?: number;
  price_level?: number;
  photos?: Array<{
    photo_reference: string;
    height: number;
    width: number;
  }>;
}

export interface RouteInfo {
  distance: string;
  duration: string;
  steps: RouteStep[];
}

export interface RouteStep {
  instruction: string;
  distance: string;
  duration: string;
  maneuver?: string;
}

export interface UberEstimate {
  product_id: string;
  display_name: string;
  estimate: string;
  low_estimate: number;
  high_estimate: number;
  surge_multiplier: number;
  currency_code: string;
}

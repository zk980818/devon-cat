export interface Pet {
  id: string;
  name: string;
  breed: string;
  birthDate: string;
  arrivalDate: string;
  weight: number;
  neutered: boolean;
  photoUrl?: string;
  avatar?: string;
  age?: string;
  gender?: 'male' | 'female';
  ownerUid: string;
}

export interface CareLog {
  id: string;
  petId: string;
  type: 'feeding' | 'medical' | 'mood' | 'sop';
  date: string;
  title: string;
  value?: string | number;
  unit?: string;
  notes?: string;
  photoUrl?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  ownerUid: string;
}

export interface Toy {
  id: string;
  petId: string;
  name: string;
  type: string;
  preference: 'love' | 'neutral' | 'dislike';
  photoUrl?: string;
  rating: number;
  risk: 'low' | 'medium' | 'high';
  tags: string[];
  ownerUid: string;
}

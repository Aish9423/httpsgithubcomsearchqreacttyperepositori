export interface Tourist {
  id: string;
  name: string;
  digitalId: string;
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  safetyScore: number;
  status: 'safe' | 'warning' | 'emergency' | 'unknown';
  lastCheckIn: Date;
  emergencyContacts: string[];
  plannedRoute?: string;
}

export interface Incident {
  id: string;
  touristId: string;
  type: 'sos' | 'medical' | 'police' | 'fire' | 'suspicious' | 'environmental';
  location: {
    lat: number;
    lng: number;
    address: string;
  };
  description: string;
  timestamp: Date;
  status: 'pending' | 'dispatched' | 'resolved';
  severity: 'low' | 'medium' | 'high' | 'critical';
  assignedUnit?: string;
}

export interface Alert {
  id: string;
  type: 'restricted_zone' | 'weather' | 'environmental' | 'security';
  title: string;
  message: string;
  severity: 'info' | 'warning' | 'danger';
  location?: string;
  acknowledged: boolean;
  timestamp: Date;
}

export interface EmergencyContact {
  id: string;
  name: string;
  relationship: string;
  phone: string;
  email: string;
}

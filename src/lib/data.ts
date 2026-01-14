export interface Parcel {
  id: string;
  status: 'Picked Up' | 'In Transit' | 'Out for Delivery' | 'Delivered';
  location: string;
  lat: number;
  lng: number;
  driver: string;
  eta: string;
  deliveryDate: string;
  deliveryTime: string;
  customer: string;
  destination: string;
  destinationLat: number;
  destinationLng: number;
  weight: number;
  createdAt: string;
}

export interface Vehicle {
  type: string;
  emission: number;
}

export interface Ticket {
  id: string;
  priority: 'Urgent' | 'Medium' | 'Low';
  category: 'Tracking Issue' | 'Delivery Problem' | 'Billing' | 'Other';
  description: string;
  status: 'Open' | 'In Progress' | 'Resolved';
  createdAt: string;
}

export interface User {
  username: string;
  password: string;
  role: 'customer' | 'driver' | 'supervisor';
  name: string;
}

// Sri Lankan delivery locations with real coordinates
export const parcels: Parcel[] = [
  {
    id: 'ECO123',
    status: 'In Transit',
    location: 'Galle Road, Colombo',
    lat: 6.9271,
    lng: 79.8612,
    driver: 'Nuwan Perera',
    eta: '2:30 PM',
    deliveryDate: '2026-01-10',
    deliveryTime: '14:30',
    customer: 'customer@ecotrack.lk',
    destination: 'Kandy City Center',
    destinationLat: 7.2906,
    destinationLng: 80.6337,
    weight: 5.2,
    createdAt: '2026-01-10T08:00:00Z'
  },
  {
    id: 'ECO456',
    status: 'Delivered',
    location: 'Kandy City Center',
    lat: 7.2906,
    lng: 80.6337,
    driver: 'Saman Silva',
    eta: '11:15 AM',
    deliveryDate: '2026-01-09',
    deliveryTime: '11:15',
    customer: 'customer@ecotrack.lk',
    destination: 'Kandy City Center',
    destinationLat: 7.2906,
    destinationLng: 80.6337,
    weight: 3.8,
    createdAt: '2026-01-09T07:00:00Z'
  },
  {
    id: 'ECO789',
    status: 'Out for Delivery',
    location: 'Galle Fort',
    lat: 6.0329,
    lng: 80.2168,
    driver: 'Kamal Fernando',
    eta: '4:45 PM',
    deliveryDate: '2026-01-10',
    deliveryTime: '16:45',
    customer: 'customer@ecotrack.lk',
    destination: 'Galle Fort Area',
    destinationLat: 6.0329,
    destinationLng: 80.2168,
    weight: 7.5,
    createdAt: '2026-01-10T06:30:00Z'
  },
  {
    id: 'ECO234',
    status: 'Picked Up',
    location: 'Negombo Beach Road',
    lat: 7.2084,
    lng: 79.8358,
    driver: 'Nuwan Perera',
    eta: '5:00 PM',
    deliveryDate: '2026-01-10',
    deliveryTime: '17:00',
    customer: 'customer@ecotrack.lk',
    destination: 'Negombo',
    destinationLat: 7.2084,
    destinationLng: 79.8358,
    weight: 2.1,
    createdAt: '2026-01-10T10:00:00Z'
  },
  {
    id: 'ECO567',
    status: 'Delivered',
    location: 'Matara Beach',
    lat: 5.9549,
    lng: 80.5550,
    driver: 'Saman Silva',
    eta: '10:00 AM',
    deliveryDate: '2026-01-08',
    deliveryTime: '10:00',
    customer: 'customer@ecotrack.lk',
    destination: 'Matara',
    destinationLat: 5.9549,
    destinationLng: 80.5550,
    weight: 4.3,
    createdAt: '2026-01-08T09:00:00Z'
  }
];

export const drivers = ['Nuwan Perera', 'Saman Silva', 'Kamal Fernando'];

export const vehicles: Vehicle[] = [
  { type: 'Van', emission: 0.3 },
  { type: 'Electric Van', emission: 0.1 },
  { type: 'Truck', emission: 0.5 }
];

export const users: User[] = [
  {
    username: 'customer@ecotrack.lk',
    password: 'demo123',
    role: 'customer',
    name: 'Priya Jayasinghe'
  },
  {
    username: 'driver01',
    password: 'demo123',
    role: 'driver',
    name: 'Nuwan Perera'
  },
  {
    username: 'supervisor',
    password: 'demo123',
    role: 'supervisor',
    name: 'Chamara Wickramasinghe'
  }
];

// Initialize tickets in localStorage if not exists
export const initializeTickets = () => {
  if (!localStorage.getItem('ecotrack-tickets')) {
    const initialTickets: Ticket[] = [
      {
        id: 'TKT1001',
        priority: 'Medium',
        category: 'Tracking Issue',
        description: 'Package location not updating',
        status: 'In Progress',
        createdAt: '2026-01-09T14:30:00Z'
      },
      {
        id: 'TKT1002',
        priority: 'Low',
        category: 'Other',
        description: 'Question about delivery times',
        status: 'Resolved',
        createdAt: '2026-01-08T10:15:00Z'
      }
    ];
    localStorage.setItem('ecotrack-tickets', JSON.stringify(initialTickets));
  }
};

export const getTickets = (): Ticket[] => {
  const tickets = localStorage.getItem('ecotrack-tickets');
  return tickets ? JSON.parse(tickets) : [];
};

export const addTicket = (ticket: Omit<Ticket, 'id' | 'createdAt' | 'status'>): Ticket => {
  const tickets = getTickets();
  const newTicket: Ticket = {
    ...ticket,
    id: `TKT${1001 + tickets.length}`,
    status: 'Open',
    createdAt: new Date().toISOString()
  };
  tickets.unshift(newTicket);
  localStorage.setItem('ecotrack-tickets', JSON.stringify(tickets));
  return newTicket;
};

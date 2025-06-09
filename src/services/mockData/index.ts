// Comprehensive mock data service for Kaarigar360
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Booking, Rating, Worker } from '../../types';

// Storage keys
const STORAGE_KEYS = {
  BOOKINGS: '@kaarigar360:bookings',
  RATINGS: '@kaarigar360:ratings',
  WORKERS: '@kaarigar360:workers',
};

// Mock Workers Database
export const MOCK_WORKERS: Worker[] = [
  {
    uid: 'worker_1',
    email: 'ahmad.khan@example.com',
    role: 'worker',
    phoneNumber: '+923001234567',
    profile: {
      firstName: 'Ahmad',
      lastName: 'Khan',
      fullName: 'Ahmad Khan',
      address: 'DHA Phase 5, Lahore',
      cnic: '12345-1234567-1',
      cnicVerified: true,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      },
      skills: ['Electrician', 'General Maintenance'],
      rating: 4.8,
      description: 'Experienced electrician with 8+ years in residential and commercial work.',
      experienceYears: 8,
      hourlyRate: 1800,
    },
    createdAt: '2024-01-15T00:00:00.000Z',
    updatedAt: '2024-01-15T00:00:00.000Z',
  },
  {
    uid: 'worker_2',
    email: 'hassan.ali@example.com',
    role: 'worker',
    phoneNumber: '+923009876543',
    profile: {
      firstName: 'Hassan',
      lastName: 'Ali',
      fullName: 'Hassan Ali',
      address: 'Gulberg II, Lahore',
      cnic: '54321-7654321-2',
      cnicVerified: true,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      },
      skills: ['Plumber', 'Pipe Fitting'],
      rating: 4.6,
      description: 'Professional plumber specializing in bathroom and kitchen installations.',
      experienceYears: 6,
      hourlyRate: 1600,
    },
    createdAt: '2024-01-10T00:00:00.000Z',
    updatedAt: '2024-01-10T00:00:00.000Z',
  },
  {
    uid: 'worker_3',
    email: 'muhammad.yaseen@example.com',
    role: 'worker',
    phoneNumber: '+923157894561',
    profile: {
      firstName: 'Muhammad',
      lastName: 'Yaseen',
      fullName: 'Muhammad Yaseen',
      address: 'Johar Town, Lahore',
      cnic: '67890-1234567-3',
      cnicVerified: true,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      },
      skills: ['Carpenter', 'Furniture Making'],
      rating: 4.9,
      description: 'Master carpenter with expertise in custom furniture and home renovations.',
      experienceYears: 12,
      hourlyRate: 2000,
    },
    createdAt: '2024-01-05T00:00:00.000Z',
    updatedAt: '2024-01-08T00:00:00.000Z',
  },
  {
    uid: 'worker_4',
    email: 'usman.tariq@example.com',
    role: 'worker',
    phoneNumber: '+923336547891',
    profile: {
      firstName: 'Usman',
      lastName: 'Tariq',
      fullName: 'Usman Tariq',
      address: 'Model Town, Lahore',
      cnic: '13579-2468135-4',
      cnicVerified: false,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      },
      skills: ['Painter', 'Wall Treatment'],
      rating: 4.4,
      description: 'Professional painter with experience in interior and exterior painting.',
      experienceYears: 5,
      hourlyRate: 1400,
    },
    createdAt: '2024-01-12T00:00:00.000Z',
    updatedAt: '2024-01-12T00:00:00.000Z',
  },
];

// In-memory storage for dynamic data
let dynamicBookings: Booking[] = [];
let dynamicRatings: Rating[] = [];

// Initialize mock data
export const initializeMockData = async () => {
  try {
    const bookingsData = await AsyncStorage.getItem(STORAGE_KEYS.BOOKINGS);
    const ratingsData = await AsyncStorage.getItem(STORAGE_KEYS.RATINGS);
    
    if (bookingsData) {
      dynamicBookings = JSON.parse(bookingsData);
    }
    
    if (ratingsData) {
      dynamicRatings = JSON.parse(ratingsData);
    }
    
    console.log('Mock data initialized');
  } catch (error) {
    console.error('Error initializing mock data:', error);
  }
};

// Save data to AsyncStorage
const saveToStorage = async () => {
  try {
    await AsyncStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(dynamicBookings));
    await AsyncStorage.setItem(STORAGE_KEYS.RATINGS, JSON.stringify(dynamicRatings));
  } catch (error) {
    console.error('Error saving mock data:', error);
  }
};

// Worker Services
export const getWorkers = async (): Promise<Worker[]> => {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
  return MOCK_WORKERS;
};

export const getWorkerById = async (workerId: string): Promise<Worker | null> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  return MOCK_WORKERS.find(worker => worker.uid === workerId) || null;
};

export const searchWorkers = async (skillFilter?: string, searchQuery?: string): Promise<Worker[]> => {
  await new Promise(resolve => setTimeout(resolve, 800));
  
  let filteredWorkers = [...MOCK_WORKERS];
  
  if (skillFilter) {
    filteredWorkers = filteredWorkers.filter(worker =>
      worker.profile.skills.some(skill => 
        skill.toLowerCase().includes(skillFilter.toLowerCase())
      )
    );
  }
  
  if (searchQuery && searchQuery.trim()) {
    const query = searchQuery.toLowerCase().trim();
    filteredWorkers = filteredWorkers.filter(worker =>
      worker.profile.fullName.toLowerCase().includes(query) ||
      worker.profile.firstName.toLowerCase().includes(query) ||
      worker.profile.lastName.toLowerCase().includes(query) ||
      worker.profile.address.toLowerCase().includes(query) ||
      (worker.profile.description && worker.profile.description.toLowerCase().includes(query)) ||
      worker.profile.skills.some(skill => skill.toLowerCase().includes(query))
    );
  }
  
  return filteredWorkers;
};

// Booking Services
export const createBooking = async (bookingData: Omit<Booking, 'id' | 'createdAt'>): Promise<Booking> => {
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate API delay
  
  const newBooking: Booking = {
    ...bookingData,
    id: `booking_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    createdAt: new Date(),
  };
  
  dynamicBookings.push(newBooking);
  await saveToStorage();
  
  return newBooking;
};

export const getBookings = async (employerId?: string, workerId?: string): Promise<Booking[]> => {
  await new Promise(resolve => setTimeout(resolve, 500));
  
  let bookings = [...dynamicBookings];
  
  if (employerId) {
    bookings = bookings.filter(booking => booking.employerId === employerId);
  }
  
  if (workerId) {
    bookings = bookings.filter(booking => booking.workerId === workerId);
  }
  
  return bookings.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const updateBookingStatus = async (bookingId: string, status: Booking['status']): Promise<Booking> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const bookingIndex = dynamicBookings.findIndex(booking => booking.id === bookingId);
  if (bookingIndex === -1) {
    throw new Error('Booking not found');
  }
  
  dynamicBookings[bookingIndex].status = status;
  await saveToStorage();
  
  return dynamicBookings[bookingIndex];
};

export const processPayment = async (bookingId: string, paymentMethod: string): Promise<boolean> => {
  await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate payment processing
  
  const bookingIndex = dynamicBookings.findIndex(booking => booking.id === bookingId);
  if (bookingIndex === -1) {
    throw new Error('Booking not found');
  }
  
  // Simulate payment success (90% success rate)
  const success = Math.random() > 0.1;
  
  if (success) {
    dynamicBookings[bookingIndex].payment.status = 'completed';
    await saveToStorage();
  }
  
  return success;
};

// Rating Services
export const submitRating = async (ratingData: Omit<Rating, 'createdAt'>): Promise<Rating> => {
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const newRating: Rating = {
    ...ratingData,
    createdAt: new Date(),
  };
  
  dynamicRatings.push(newRating);
  await saveToStorage();
  
  // Update worker's rating
  const workerRatings = dynamicRatings.filter(rating => rating.workerId === ratingData.workerId);
  const averageRating = workerRatings.reduce((sum, rating) => sum + rating.rating, 0) / workerRatings.length;
  
  // Note: In a real app, you'd update the worker's rating in the database
  console.log(`Worker ${ratingData.workerId} new average rating: ${averageRating.toFixed(1)}`);
  
  return newRating;
};

export const getWorkerRatings = async (workerId: string): Promise<Rating[]> => {
  await new Promise(resolve => setTimeout(resolve, 300));
  
  return dynamicRatings
    .filter(rating => rating.workerId === workerId)
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

// Initialize data on app start
initializeMockData(); 
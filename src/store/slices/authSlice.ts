import AsyncStorage from '@react-native-async-storage/async-storage';
import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '../../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

const initialState: AuthState = {
  user: null,
  isAuthenticated: false,
  isLoading: true,
  error: null,
};

// Demo users for authentication
const DEMO_USERS = [
  {
    uid: 'user_1',
    email: 'john.doe@example.com',
    role: 'worker' as const,
    phoneNumber: '+923001234567',
    profile: {
      firstName: 'John',
      lastName: 'Doe',
      fullName: 'John Doe',
      address: 'DHA Phase 5, Lahore',
      cnic: '12345-1234567-1',
      cnicVerified: true,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      }
    },
    createdAt: new Date('2024-01-15'),
    updatedAt: new Date('2024-01-15'),
  },
  {
    uid: 'user_2',
    email: 'sarah.khan@example.com',
    role: 'employer' as const,
    phoneNumber: '+923009876543',
    profile: {
      firstName: 'Sarah',
      lastName: 'Khan',
      fullName: 'Sarah Khan',
      address: 'Gulberg II, Lahore',
      cnic: '54321-7654321-2',
      cnicVerified: true,
      cnicPhotos: {
        front: 'https://via.placeholder.com/400x250?text=CNIC+Front',
        back: 'https://via.placeholder.com/400x250?text=CNIC+Back'
      }
    },
    createdAt: new Date('2024-01-10'),
    updatedAt: new Date('2024-01-10'),
  },
];

// Async thunks
export const login = createAsyncThunk(
  'auth/login',
  async ({ email, password }: { email: string; password: string }) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const user = DEMO_USERS.find(u => u.email === email);
    if (!user) {
      throw new Error('User not found');
    }
    
    // Convert dates to ISO strings for serialization
    const serializedUser = {
      ...user,
      createdAt: user.createdAt.toISOString(),
      updatedAt: user.updatedAt.toISOString(),
    };
    
    // Store user in AsyncStorage
    await AsyncStorage.setItem('@kaarigar360:user', JSON.stringify(serializedUser));
    
    return serializedUser;
  }
);

export const register = createAsyncThunk(
  'auth/register',
  async (userData: Omit<User, 'uid' | 'createdAt' | 'updatedAt'>) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const now = new Date();
    const newUser = {
      ...userData,
      uid: `user_${Date.now()}`,
      createdAt: now.toISOString(),
      updatedAt: now.toISOString(),
    };
    
    // Store user in AsyncStorage
    await AsyncStorage.setItem('@kaarigar360:user', JSON.stringify(newUser));
    
    return newUser;
  }
);

export const loadStoredUser = createAsyncThunk(
  'auth/loadStoredUser',
  async () => {
    const userData = await AsyncStorage.getItem('@kaarigar360:user');
    if (userData) {
      const parsedUser = JSON.parse(userData);
      // Ensure dates are strings for serialization
      return {
        ...parsedUser,
        createdAt: typeof parsedUser.createdAt === 'string' ? parsedUser.createdAt : parsedUser.createdAt.toISOString(),
        updatedAt: typeof parsedUser.updatedAt === 'string' ? parsedUser.updatedAt : parsedUser.updatedAt.toISOString(),
      };
    }
    return null;
  }
);

export const logout = createAsyncThunk(
  'auth/logout',
  async () => {
    await AsyncStorage.removeItem('@kaarigar360:user');
    return null;
  }
);

export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (updatedData: Partial<User['profile']>, { getState }) => {
    const { auth } = getState() as { auth: AuthState };
    if (!auth.user) {
      throw new Error('No user logged in');
    }

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const updatedUser = {
      ...auth.user,
      profile: {
        ...auth.user.profile,
        ...updatedData,
        fullName: updatedData.firstName && updatedData.lastName 
          ? `${updatedData.firstName} ${updatedData.lastName}`
          : auth.user.profile.fullName,
      },
      updatedAt: new Date().toISOString(),
    };

    // Store updated user in AsyncStorage
    await AsyncStorage.setItem('@kaarigar360:user', JSON.stringify(updatedUser));

    return updatedUser;
  }
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action: PayloadAction<User | null>) => {
      state.user = action.payload;
      state.isAuthenticated = !!action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Login failed';
      })
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Registration failed';
      })
      // Load stored user
      .addCase(loadStoredUser.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(loadStoredUser.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.isAuthenticated = !!action.payload;
      })
      .addCase(loadStoredUser.rejected, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
      })
      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.isAuthenticated = false;
        state.error = null;
      })
      // Update profile
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = action.payload;
        state.error = null;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.error.message || 'Profile update failed';
      });
  },
});

export const { clearError, setUser } = authSlice.actions;
export default authSlice.reducer; 
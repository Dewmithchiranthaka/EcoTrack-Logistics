import { users, type User } from './data';

export const login = (username: string, password: string): User | null => {
  const storedUsers = getStoredUsers();
  const user = storedUsers.find(u => u.username === username && u.password === password);
  if (user) {
    localStorage.setItem('ecotrack-user', JSON.stringify(user));
    return user;
  }
  return null;
};

export const signup = (username: string, password: string, name: string, role: 'customer' | 'driver' | 'supervisor'): { success: boolean; message: string; user?: User } => {
  const storedUsers = getStoredUsers();
  
  // Check if username already exists
  if (storedUsers.find(u => u.username === username)) {
    return { success: false, message: 'Username already exists' };
  }
  
  const newUser: User = {
    username,
    password,
    name,
    role
  };
  
  storedUsers.push(newUser);
  localStorage.setItem('ecotrack-users', JSON.stringify(storedUsers));
  
  return { success: true, message: 'Account created successfully!', user: newUser };
};

export const logout = (): void => {
  localStorage.removeItem('ecotrack-user');
};

export const getCurrentUser = (): User | null => {
  const stored = localStorage.getItem('ecotrack-user');
  return stored ? JSON.parse(stored) : null;
};

export const isAuthenticated = (): boolean => {
  return getCurrentUser() !== null;
};

export const getStoredUsers = (): User[] => {
  const stored = localStorage.getItem('ecotrack-users');
  if (!stored) {
    localStorage.setItem('ecotrack-users', JSON.stringify(users));
    return users;
  }
  return JSON.parse(stored);
};

export const initializeUsers = () => {
  if (!localStorage.getItem('ecotrack-users')) {
    localStorage.setItem('ecotrack-users', JSON.stringify(users));
  }
};

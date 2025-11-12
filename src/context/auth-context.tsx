'use client';

import { createContext, useContext, useState, ReactNode } from 'react';

// For now, we'll define a simple user object.
// In a real app, this would be more complex and likely come from an auth provider.
type User = {
  name: string;
  email: string;
  role: 'admin' | 'employee';
};

interface AuthContextType {
  user: User | null;
  // In a real app, you'd have login/logout functions here.
  // For this example, we'll just have a static user.
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// For this scaffold, we'll simulate a logged-in admin user.
const MOCK_USER: User = {
    name: 'HR Manager',
    email: 'hr.manager@synergy.com',
    role: 'admin',
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USER);

  return (
    <AuthContext.Provider value={{ user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

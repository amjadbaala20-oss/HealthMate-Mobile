import { createContext, useContext, useState, ReactNode } from 'react';

interface AuthContextType {
  isAuthenticated: boolean;
  user: { name: string; email: string } | null;
  login: (email: string, password: string) => void;
  signup: (name: string, email: string, password: string) => void;
  loginWithGoogle: () => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  const login = (email: string, password: string) => {
    // Simulate login - in production, this would call an API
    console.log('Login:', { email, password });
    setUser({ name: 'User', email });
    setIsAuthenticated(true);
  };

  const signup = (name: string, email: string, password: string) => {
    // Simulate signup - in production, this would call an API
    console.log('Signup:', { name, email, password });
    setUser({ name, email });
    setIsAuthenticated(true);
  };

  const loginWithGoogle = () => {
    // Simulate Google login - in production, this would use OAuth
    console.log('Google login initiated');
    setUser({ name: 'Google User', email: 'user@gmail.com' });
    setIsAuthenticated(true);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, signup, loginWithGoogle, logout }}>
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

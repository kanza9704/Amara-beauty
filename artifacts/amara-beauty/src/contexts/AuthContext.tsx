import { createContext, useContext, useState, useEffect, ReactNode } from "react";

type User = {
  name: string;
  email: string;
};

type AuthModalState = "login" | "signup" | null;

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  authModal: AuthModalState;
  login: (email: string, password?: string) => Promise<void>;
  signup: (name: string, email: string, password?: string) => Promise<void>;
  logout: () => void;
  openAuthModal: (type: "login" | "signup") => void;
  closeAuthModal: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [authModal, setAuthModal] = useState<AuthModalState>(null);

  useEffect(() => {
    try {
      const savedUser = localStorage.getItem("amara_user");
      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (e) {
      console.error("Failed to parse user from local storage", e);
    }
  }, []);

  const login = async (email: string, _password?: string) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    const name = email.split("@")[0];
    const userData = { name, email };
    setUser(userData);
    localStorage.setItem("amara_user", JSON.stringify(userData));
    setIsLoading(false);
  };

  const signup = async (name: string, email: string, _password?: string) => {
    setIsLoading(true);
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 800));
    const userData = { name, email };
    setUser(userData);
    localStorage.setItem("amara_user", JSON.stringify(userData));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("amara_user");
  };

  const openAuthModal = (type: "login" | "signup") => {
    setAuthModal(type);
  };

  const closeAuthModal = () => {
    setAuthModal(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        authModal,
        login,
        signup,
        logout,
        openAuthModal,
        closeAuthModal,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

  type AuthModalState = "login" | "signup" | null;

  interface AuthUser { name: string; email: string }

  interface AuthContextType {
    user: AuthUser | null;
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
    const [user, setUser] = useState<AuthUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [authModal, setAuthModal] = useState<AuthModalState>(null);

    useEffect(() => {
      const stored = localStorage.getItem("amara_user");
      if (stored) {
        try { setUser(JSON.parse(stored)); } catch {}
      }
      setIsLoading(false);
    }, []);

    const login = async (email: string) => {
      const u = { name: email.split("@")[0], email };
      setUser(u);
      localStorage.setItem("amara_user", JSON.stringify(u));
      setAuthModal(null);
    };

    const signup = async (name: string, email: string) => {
      const u = { name, email };
      setUser(u);
      localStorage.setItem("amara_user", JSON.stringify(u));
      setAuthModal(null);
    };

    const logout = () => {
      setUser(null);
      localStorage.removeItem("amara_user");
    };

    const openAuthModal = (type: "login" | "signup") => setAuthModal(type);
    const closeAuthModal = () => setAuthModal(null);

    return (
      <AuthContext.Provider value={{ user, isLoading, authModal, login, signup, logout, openAuthModal, closeAuthModal }}>
        {children}
      </AuthContext.Provider>
    );
  }

  export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
  }
  
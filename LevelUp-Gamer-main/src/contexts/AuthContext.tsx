

import { createContext, useContext, useState, useEffect, type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useData, type User } from "./DataContext";

const AUTH_KEY = 'currentUserId'; 


type LoginResult = {
  success: boolean;
  user: User | null;
  message: string | null;
};

type AuthContextType = {
  currentUser: User | null; 
  login: (email: string, pass: string) => LoginResult; 
  logout: () => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  

  const { users } = useData(); 

 
  const [currentUserId, setCurrentUserId] = useState<number | null>(() => {
    try {
      const storedId = localStorage.getItem(AUTH_KEY);
      return storedId ? JSON.parse(storedId) : null;
    } catch (error) {
      console.error("Error al leer el ID de usuario de localStorage", error);
      return null;
    }
  });
  
  const navigate = useNavigate();
  
  //Guardamos el id en localstorage
  useEffect(() => {
    if (currentUserId) {
      localStorage.setItem(AUTH_KEY, JSON.stringify(currentUserId));
    } else {
      localStorage.removeItem(AUTH_KEY);
    }
  }, [currentUserId]);


  const currentUser = users.find(u => u.id === currentUserId) || null;

  
  const login = (email: string, pass: string): LoginResult => {
    
    const user = users.find(u => u.email === email);

    if (!user) {
      return { success: false, user: null, message: "Correo no encontrado." };
    }
    if (user.password !== pass) {
      return { success: false, user: null, message: "Contraseña incorrecta." };
    }

    setCurrentUserId(user.id); 
    return { success: true, user: user, message: null }; 
  };

  const logout = () => {
    setCurrentUserId(null); 
    navigate("/"); 
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de <AuthProvider>");
  return ctx;
};
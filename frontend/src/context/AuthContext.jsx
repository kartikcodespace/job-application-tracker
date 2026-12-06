
import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setTokenState] = useState(
    () => localStorage.getItem("token")
  );

  function saveToken(newToken) {
    localStorage.setItem("token", newToken);
    setTokenState(newToken);
  }

  function logout() {
    localStorage.removeItem("token");
    setTokenState(null);
  }

  return (
    <AuthContext.Provider value={{ token, saveToken, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

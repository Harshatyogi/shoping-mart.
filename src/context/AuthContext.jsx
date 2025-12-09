import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { name, email }

  const login = (email, password) => {
    // Dummy login (no backend)
    setUser({ name: "Demo User", email });
  };

  const signup = (name, email, password) => {
    // Dummy signup (no backend)
    setUser({ name, email });
  };

  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

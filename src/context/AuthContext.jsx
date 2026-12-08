
import {
  createContext,
  useContext,
  useState,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(
    () => JSON.parse(localStorage.getItem("users")) || []
  );

  const [currentUser, setCurrentUser] = useState(
    () => JSON.parse(localStorage.getItem("currentUser")) || null
  );

  function register(name, email, password) {
    if (!name.trim() || !email.trim() || !password.trim()) {
      return "Please fill all fields";
    }

    const cleanEmail = email.trim().toLowerCase();

    const existingUser = users.find(
      (user) => user.email === cleanEmail
    );

    if (existingUser) {
      return "Email already registered";
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: cleanEmail,
      password,
    };

    const updatedUsers = [...users, newUser];

    setUsers(updatedUsers);

    localStorage.setItem(
      "users",
      JSON.stringify(updatedUsers)
    );

    return "success";
  }

  function login(email, password) {
    const cleanEmail = email.trim().toLowerCase();

    const user = users.find(
      (user) =>
        user.email === cleanEmail &&
        user.password === password
    );

    if (!user) {
      return "Invalid email or password";
    }

    setCurrentUser(user);

    localStorage.setItem(
      "currentUser",
      JSON.stringify(user)
    );

    return "success";
  }

  function logout() {
    setCurrentUser(null);
    localStorage.removeItem("currentUser");
  }

  return (
    <AuthContext.Provider
      value={{
        users,
        currentUser,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

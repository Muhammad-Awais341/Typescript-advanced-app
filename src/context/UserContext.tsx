import React, { createContext, useContext, useState, useEffect } from "react";
import type { User } from "../types";

type UserContextType = {
  currentUser: User | null;
  availableUsers: User[];
  registerUser: (username: string, password: string) => void;
  loginUser: (username: string, password: string) => boolean;
  logoutUser: () => void;
};

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [availableUsers, setAvailableUsers] = useState<User[]>([]);

  // Load users from localStorage at startup
  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users") || "[]");
    setAvailableUsers(storedUsers);
  }, []);

  // Save users whenever they change
  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(availableUsers));
  }, [availableUsers]);

  const registerUser = (username: string, password: string) => {
    const newUser: User = {
      id: Date.now(),
      userName: username,
      password: password,
      isModerator: false
    };
    setAvailableUsers([...availableUsers, newUser]);
  };

  const loginUser = (username: string, password: string): boolean => {
    const foundUser = availableUsers.find(
      (u) => u.userName === username && u.password === password
    );
    if (foundUser) {
      setCurrentUser(foundUser);
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  return (
    <UserContext.Provider
      value={{ currentUser, availableUsers, registerUser, loginUser, logoutUser }}
    >
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) throw new Error("useUser must be used inside UserProvider");
  return context;
};

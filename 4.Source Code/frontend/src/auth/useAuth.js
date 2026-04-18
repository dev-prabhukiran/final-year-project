import { useState, useEffect } from "react";
import * as repo from "./userRepository";
import * as cryptoUtil from "./crypto";
import * as session from "./session";

export const useAuth = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    const init = async () => {
      const userId = session.getSession();
      if (userId) {
        const dbUser = await repo.findUserById(userId);
        if (dbUser) {
          setUser(sanitizeUser(dbUser));
        }
      }
      setLoading(false);
    };
    init();
  }, []);

  const sanitizeUser = (user) => {
    const { password, ...safeUser } = user;
    return safeUser;
  };

  const signup = async ({ name, email, password }) => {
    const existing = await repo.findUserByEmail(email);
    if (existing) {
      return { success: false, data: null, error: "EMAIL_ALREADY_EXISTS" };
    }

    const hashed = await cryptoUtil.hashPassword(password);

    const newUser = {
      name,
      email,
      password: hashed,
      createdAt: new Date().toISOString(),
    };

    const id = await repo.createUser(newUser);
    session.setSession(id);

    const savedUser = { ...newUser, id };
    setUser(sanitizeUser(savedUser));

    return {
      success: true,
      data: sanitizeUser(savedUser),
      error: null,
    };
  };

  const login = async ({ email, password }) => {
    const dbUser = await repo.findUserByEmail(email);
    if (!dbUser) {
      return { success: false, data: null, error: "INVALID_CREDENTIALS" };
    }

    const valid = await cryptoUtil.comparePassword(password, dbUser.password);
    if (!valid) {
      return { success: false, data: null, error: "INVALID_CREDENTIALS" };
    }

    session.setSession(dbUser.id);
    setUser(sanitizeUser(dbUser));

    return {
      success: true,
      data: sanitizeUser(dbUser),
      error: null,
    };
  };

  const logout = () => {
    session.clearSession();
    setUser(null);
    return { success: true, data: null, error: null };
  };

  const getProfile = async () => {
    if (!user) {
      return { success: false, data: null, error: "UNAUTHORIZED" };
    }

    const dbUser = await repo.findUserById(user.id);
    return { success: true, data: sanitizeUser(dbUser), error: null };
  };

  const updateProfile = async ({ name }) => {
    if (!user) {
      return { success: false, data: null, error: "UNAUTHORIZED" };
    }

    const updated = await repo.updateUser(user.id, { name });
    setUser(sanitizeUser(updated));

    return { success: true, data: sanitizeUser(updated), error: null };
  };

  const changePassword = async ({ currentPassword, newPassword }) => {
    if (!user) {
      return { success: false, data: null, error: "UNAUTHORIZED" };
    }

    const dbUser = await repo.findUserById(user.id);
    const valid = await cryptoUtil.comparePassword(
      currentPassword,
      dbUser.password,
    );

    if (!valid) {
      return {
        success: false,
        data: null,
        error: "INVALID_CURRENT_PASSWORD",
      };
    }

    const newHashed = await cryptoUtil.hashPassword(newPassword);
    await repo.updateUser(user.id, { password: newHashed });

    return { success: true, data: null, error: null };
  };

  const forgotPassword = async ({ email }) => {
    const dbUser = await repo.findUserByEmail(email);
    if (!dbUser) {
      return { success: false, data: null, error: "EMAIL_NOT_FOUND" };
    }

    return { success: true, data: null, error: null };
  };

  const resetPassword = async ({ email, newPassword }) => {
    const dbUser = await repo.findUserByEmail(email);
    if (!dbUser) {
      return { success: false, data: null, error: "EMAIL_NOT_FOUND" };
    }

    const newHashed = await cryptoUtil.hashPassword(newPassword);
    await repo.updateUser(dbUser.id, { password: newHashed });

    return { success: true, data: null, error: null };
  };

  const deleteAccount = async ({ password }) => {
    if (!user) {
      return { success: false, data: null, error: "UNAUTHORIZED" };
    }

    const dbUser = await repo.findUserById(user.id);
    const valid = await cryptoUtil.comparePassword(password, dbUser.password);

    if (!valid) {
      return { success: false, data: null, error: "INVALID_CREDENTIALS" };
    }

    await repo.deleteUser(user.id);
    logout();

    return { success: true, data: null, error: null };
  };

  return {
    user,
    isAuthenticated,
    loading,
    signup,
    login,
    logout,
    getProfile,
    updateProfile,
    changePassword,
    forgotPassword,
    resetPassword,
    deleteAccount,
  };
};

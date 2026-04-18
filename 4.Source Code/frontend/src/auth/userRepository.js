import { getDB, USER_STORE } from "./db";

export const createUser = async (user) => {
  const db = await getDB();
  return db.add(USER_STORE, user);
};

export const findUserByEmail = async (email) => {
  const db = await getDB();
  return db.getFromIndex(USER_STORE, "email", email);
};

export const findUserById = async (id) => {
  const db = await getDB();
  return db.get(USER_STORE, Number(id));
};

export const updateUser = async (id, updatedFields) => {
  const db = await getDB();
  const user = await db.get(USER_STORE, Number(id));
  if (!user) return null;

  const updatedUser = { ...user, ...updatedFields };
  await db.put(USER_STORE, updatedUser);
  return updatedUser;
};

export const deleteUser = async (id) => {
  const db = await getDB();
  await db.delete(USER_STORE, Number(id));
};

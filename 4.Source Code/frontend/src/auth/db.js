import { openDB } from "idb";

const DB_NAME = "app-db";
const DB_VERSION = 2;

export const USER_STORE = "users";
export const NOTES_STORE = "notes";

export const getDB = async () => {
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db, oldVersion) {
      if (oldVersion < 1) {
        if (!db.objectStoreNames.contains(USER_STORE)) {
          const userStore = db.createObjectStore(USER_STORE, {
            keyPath: "id",
            autoIncrement: true,
          });

          userStore.createIndex("email", "email", { unique: true });
        }
      }

      if (oldVersion < 2) {
        if (!db.objectStoreNames.contains(NOTES_STORE)) {
          const notesStore = db.createObjectStore(NOTES_STORE, {
            keyPath: "id",
          });

          notesStore.createIndex("userId", "userId", {
            unique: false,
          });
        }
      }
    },
  });
};

const SESSION_KEY = "current_user_id";

export const setSession = (userId) => {
  localStorage.setItem(SESSION_KEY, userId);
};

export const getSession = () => {
  return localStorage.getItem(SESSION_KEY);
};

export const clearSession = () => {
  localStorage.removeItem(SESSION_KEY);
};

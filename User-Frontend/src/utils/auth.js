export const AUTH_TOKEN_KEY = "userToken";
export const AUTH_USER_KEY = "userData";

const readStoredUser = () => {
  if (typeof window === "undefined") return null;

  try {
    const rawUser = localStorage.getItem(AUTH_USER_KEY);
    return rawUser ? JSON.parse(rawUser) : null;
  } catch (error) {
    return null;
  }
};

export const getAuthState = () => {
  if (typeof window === "undefined") {
    return { token: "", user: null, isLoggedIn: false };
  }

  const token = localStorage.getItem(AUTH_TOKEN_KEY) || "";
  const user = readStoredUser();

  return {
    token,
    user,
    isLoggedIn: Boolean(token && user),
  };
};

export const saveAuthState = (user, token) => {
  if (typeof window === "undefined") return;

  if (token) {
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  }

  if (user) {
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(user));
  }

  window.dispatchEvent(new Event("auth:updated"));
};

export const clearAuthState = () => {
  if (typeof window === "undefined") return;

  localStorage.removeItem(AUTH_TOKEN_KEY);
  localStorage.removeItem(AUTH_USER_KEY);
  window.dispatchEvent(new Event("auth:updated"));
};

export const getDisplayName = (user = {}) => {
  const firstName =
    user.FirstName ||
    user.firstName ||
    user.name?.split(" ")[0] ||
    "User";

  const lastName =
    user.LastName ||
    user.lastName ||
    user.name?.split(" ").slice(1).join(" ") ||
    "";

  return [firstName, lastName].filter(Boolean).join(" ").trim();
};

export const getInitials = (user = {}) => {
  const displayName = getDisplayName(user);
  const initials = displayName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  return initials || "U";
};

export const buildProfileFromUser = (user = {}) => ({
  firstName:
    user.FirstName ||
    user.firstName ||
    user.name?.split(" ")[0] ||
    "",
  lastName:
    user.LastName ||
    user.lastName ||
    user.name?.split(" ").slice(1).join(" ") ||
    "",
  email: user.email || "",
  phone: user.PhoneNo || user.phone || "",
  address: user.address || "",
  pincode: user.pincode || "",
});

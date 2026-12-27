import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

const AuthContext = createContext(null);

const USER_STORAGE_KEY = "kinoUser";
const ACCOUNTS_STORAGE_KEY = "kinoAccounts";

function readAccounts() {
  try {
    const accounts = JSON.parse(
      localStorage.getItem(ACCOUNTS_STORAGE_KEY) || "[]"
    );

    if (!Array.isArray(accounts)) return [];

    return accounts.filter(
      (account) =>
        account &&
        typeof account.email === "string" &&
        account.email.trim() !== ""
    );
  } catch {
    return [];
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      const savedUser = JSON.parse(
        localStorage.getItem(USER_STORAGE_KEY) || "null"
      );

      if (
        savedUser &&
        typeof savedUser.email === "string" &&
        savedUser.email.trim() !== ""
      ) {
        setUser({
          ...savedUser,
          newsletter: Boolean(savedUser.newsletter),
        });
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    } catch {
      localStorage.removeItem(USER_STORAGE_KEY);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const login = useCallback((credentials) => {
    const email = String(credentials?.email || "")
      .trim()
      .toLowerCase();

    const password = String(credentials?.password || "");

    const account = readAccounts().find(
      (item) =>
        item.email.toLowerCase() === email &&
        item.password === password
    );

    if (!account) {
      throw new Error("Неверный email или пароль.");
    }

    const currentUser = {
      name: account.name,
      email: account.email,
      favoriteGenre: account.favoriteGenre || "Не выбран",
      newsletter: Boolean(account.newsletter),
      isLoggedIn: true,
    };

    setUser(currentUser);

    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify(currentUser)
    );

    return currentUser;
  }, []);

  const register = useCallback((formData) => {
    const accounts = readAccounts();

    const name = String(formData?.name || "").trim();

    const email = String(formData?.email || "")
      .trim()
      .toLowerCase();

    const password = String(formData?.password || "");

    const favoriteGenre =
      String(formData?.favoriteGenre || "").trim();

    const newsletter = Boolean(formData?.newsletter);

    if (!name) {
      throw new Error("Укажите имя пользователя.");
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new Error("Укажите корректный email.");
    }

    if (password.length < 6) {
      throw new Error("Пароль должен содержать минимум 6 символов.");
    }

    if (accounts.some((item) => item.email.toLowerCase() === email)) {
      throw new Error("Аккаунт с таким email уже существует.");
    }

    const account = {
      name,
      email,
      password,
      favoriteGenre: favoriteGenre || "Не выбран",
      newsletter,
    };

    localStorage.setItem(
      ACCOUNTS_STORAGE_KEY,
      JSON.stringify([...accounts, account])
    );

    const currentUser = {
      name: account.name,
      email: account.email,
      favoriteGenre: account.favoriteGenre,
      newsletter: account.newsletter,
      isLoggedIn: true,
    };

    setUser(currentUser);

    localStorage.setItem(
      USER_STORAGE_KEY,
      JSON.stringify(currentUser)
    );

    return currentUser;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(USER_STORAGE_KEY);
  }, []);

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user?.email),
      isLoading,
      login,
      register,
      logout,
    }),
    [user, isLoading, login, register, logout]
  );

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth должен использоваться внутри AuthProvider"
    );
  }

  return context;
}
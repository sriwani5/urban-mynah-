import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import {
  AuthUser,
  Role,
  fetchAllUsers,
  fetchCurrentUser,
  fetchManagerDashboard,
  fetchUserDashboard,
  loginUser,
  logoutUser,
  registerUser,
  updateUserRole,
} from '../models/authModel';

const TOKEN_STORAGE_KEY = 'urban_mynah_token';

interface AuthContextType {
  user: AuthUser | null;
  token: string | null;
  isLoading: boolean;
  authError: string | null;
  authSuccess: string | null;
  usersList: AuthUser[];
  rbacStatus: string | null;
  clearMessages: () => void;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => Promise<void>;
  checkUserDashboard: () => Promise<void>;
  checkManagerDashboard: () => Promise<void>;
  loadAllUsers: () => Promise<void>;
  changeRole: (userId: string, role: Role) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    localStorage.getItem(TOKEN_STORAGE_KEY)
  );
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [authSuccess, setAuthSuccess] = useState<string | null>(null);
  const [usersList, setUsersList] = useState<AuthUser[]>([]);
  const [rbacStatus, setRbacStatus] = useState<string | null>(null);

  const clearMessages = () => {
    setAuthError(null);
    setAuthSuccess(null);
    setRbacStatus(null);
  };

  // Restore session on page refresh if token exists
  useEffect(() => {
    if (!token) return;

    let cancelled = false;
    const restoreSession = async () => {
      try {
        const { status, body } = await fetchCurrentUser(token);
        if (cancelled) return;
        if (status === 200 && body.success && body.data) {
          setUser(body.data);
        } else {
          localStorage.removeItem(TOKEN_STORAGE_KEY);
          setToken(null);
          setUser(null);
        }
      } catch {
        // Backend might not be running yet; keep UI usable
      }
    };

    restoreSession();
    return () => {
      cancelled = true;
    };
  }, [token]);

  const login = async (email: string, password: string): Promise<boolean> => {
    setIsLoading(true);
    clearMessages();
    try {
      const { status, body } = await loginUser(email, password);
      if (status === 200 && body.success && body.token && body.data) {
        localStorage.setItem(TOKEN_STORAGE_KEY, body.token);
        setToken(body.token);
        setUser(body.data);
        setAuthSuccess(`Signed in as ${body.data.name} (${body.data.role}).`);
        return true;
      }
      setAuthError(body.message || 'Invalid email or password.');
      return false;
    } catch {
      setAuthError('Cannot connect to backend server (http://localhost:5000).');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string
  ): Promise<boolean> => {
    setIsLoading(true);
    clearMessages();
    try {
      const { status, body } = await registerUser(name, email, password);
      if (status === 201 && body.success) {
        setAuthSuccess('Account created! Please sign in with your credentials.');
        return true;
      }
      setAuthError(body.message || 'Registration failed.');
      return false;
    } catch {
      setAuthError('Cannot connect to backend server (http://localhost:5000).');
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    if (token) {
      try {
        await logoutUser(token);
      } catch {
        // Clear local session even if backend is unreachable
      }
    }
    localStorage.removeItem(TOKEN_STORAGE_KEY);
    setToken(null);
    setUser(null);
    setUsersList([]);
    clearMessages();
  };

  const checkUserDashboard = async () => {
    if (!token) return;
    setRbacStatus(null);
    try {
      const { status, body } = await fetchUserDashboard(token);
      setRbacStatus(`[${status}] ${body.message || 'Done'}`);
    } catch {
      setRbacStatus('Failed to reach backend server.');
    }
  };

  const checkManagerDashboard = async () => {
    if (!token) return;
    setRbacStatus(null);
    try {
      const { status, body } = await fetchManagerDashboard(token);
      setRbacStatus(`[${status}] ${body.message || 'Done'}`);
    } catch {
      setRbacStatus('Failed to reach backend server.');
    }
  };

  const loadAllUsers = async () => {
    if (!token) return;
    setRbacStatus(null);
    try {
      const { status, body } = await fetchAllUsers(token);
      if (status === 200 && body.success && body.data) {
        setUsersList(body.data);
        setRbacStatus(`[200] Loaded ${body.data.length} registered users.`);
      } else {
        setUsersList([]);
        setRbacStatus(`[${status}] ${body.message || 'Access denied.'}`);
      }
    } catch {
      setRbacStatus('Failed to reach backend server.');
    }
  };

  const changeRole = async (userId: string, role: Role) => {
    if (!token) return;
    try {
      const { status, body } = await updateUserRole(token, userId, role);
      if (status === 200 && body.success && body.data) {
        setUsersList((prev) =>
          prev.map((u) => (u.id === userId ? body.data! : u))
        );
        setRbacStatus(`[200] ${body.message}`);
      } else {
        setRbacStatus(`[${status}] ${body.message || 'Could not update role.'}`);
      }
    } catch {
      setRbacStatus('Failed to reach backend server.');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isLoading,
        authError,
        authSuccess,
        usersList,
        rbacStatus,
        clearMessages,
        login,
        register,
        logout,
        checkUserDashboard,
        checkManagerDashboard,
        loadAllUsers,
        changeRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthController = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthController must be used within an AuthProvider');
  }
  return context;
};

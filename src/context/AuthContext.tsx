import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, AuthState, Notification } from '../types/auth';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (email: string, password: string) => Promise<boolean>;
  approveUser: (userId: string) => void;
  denyUser: (userId: string) => void;
  updatePassword: (newPassword: string) => Promise<boolean>;
  notifications: Notification[];
  markNotificationRead: (id: string) => void;
  dismissNotification: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    pendingUsers: []
  });

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'warning',
      title: 'Water Tank Low',
      message: 'Tank water level at 25% - Rice Paddy C',
      time: '5 min ago',
      farmId: 3,
      read: false
    },
    {
      id: '2',
      type: 'info',
      title: 'Weather Update',
      message: 'Rain expected tomorrow - adjust irrigation',
      time: '1 hour ago',
      read: false
    },
    {
      id: '3',
      type: 'success',
      title: 'Harvest Ready',
      message: 'Wheat Field A ready for harvest',
      time: '3 hours ago',
      farmId: 1,
      read: false
    }
  ]);

  // Load auth state from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem('agrovision_user');
    const savedPendingUsers = localStorage.getItem('agrovision_pending_users');
    
    if (savedUser) {
      const user = JSON.parse(savedUser);
      setAuthState(prev => ({
        ...prev,
        user,
        isAuthenticated: true
      }));
    }

    if (savedPendingUsers) {
      const pendingUsers = JSON.parse(savedPendingUsers);
      setAuthState(prev => ({
        ...prev,
        pendingUsers
      }));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    // Admin credentials
    if (email === 'newsboy5970@gmail.com' && password === 'Hmye5970@') {
      const adminUser: User = {
        id: 'admin-1',
        email,
        role: 'admin',
        approved: true,
        createdAt: new Date().toISOString()
      };

      setAuthState(prev => ({
        ...prev,
        user: adminUser,
        isAuthenticated: true
      }));

      localStorage.setItem('agrovision_user', JSON.stringify(adminUser));
      return true;
    }

    // Check if user exists and is approved
    const savedUsers = localStorage.getItem('agrovision_approved_users');
    if (savedUsers) {
      const approvedUsers: User[] = JSON.parse(savedUsers);
      const user = approvedUsers.find(u => u.email === email);
      
      if (user && user.approved) {
        // In a real app, you'd verify the password here
        setAuthState(prev => ({
          ...prev,
          user,
          isAuthenticated: true
        }));

        localStorage.setItem('agrovision_user', JSON.stringify(user));
        return true;
      }
    }

    return false;
  };

  const register = async (email: string, password: string): Promise<boolean> => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      email,
      role: 'user',
      approved: false,
      createdAt: new Date().toISOString()
    };

    const updatedPendingUsers = [...authState.pendingUsers, newUser];
    
    setAuthState(prev => ({
      ...prev,
      pendingUsers: updatedPendingUsers
    }));

    localStorage.setItem('agrovision_pending_users', JSON.stringify(updatedPendingUsers));

    // Add notification for admin
    if (authState.user?.role === 'admin') {
      const newNotification: Notification = {
        id: `notif-${Date.now()}`,
        type: 'info',
        title: 'New User Registration',
        message: `${email} has requested access`,
        time: 'Just now',
        userId: newUser.id,
        read: false
      };
      setNotifications(prev => [newNotification, ...prev]);
    }

    return true;
  };

  const approveUser = (userId: string) => {
    const userToApprove = authState.pendingUsers.find(u => u.id === userId);
    if (!userToApprove) return;

    const approvedUser = { ...userToApprove, approved: true };
    
    // Remove from pending
    const updatedPendingUsers = authState.pendingUsers.filter(u => u.id !== userId);
    
    // Add to approved users
    const savedApprovedUsers = localStorage.getItem('agrovision_approved_users');
    const approvedUsers = savedApprovedUsers ? JSON.parse(savedApprovedUsers) : [];
    const updatedApprovedUsers = [...approvedUsers, approvedUser];

    setAuthState(prev => ({
      ...prev,
      pendingUsers: updatedPendingUsers
    }));

    localStorage.setItem('agrovision_pending_users', JSON.stringify(updatedPendingUsers));
    localStorage.setItem('agrovision_approved_users', JSON.stringify(updatedApprovedUsers));

    // Add success notification
    const newNotification: Notification = {
      id: `notif-${Date.now()}`,
      type: 'success',
      title: 'User Approved',
      message: `${approvedUser.email} has been approved`,
      time: 'Just now',
      read: false
    };
    setNotifications(prev => [newNotification, ...prev]);
  };

  const denyUser = (userId: string) => {
    const updatedPendingUsers = authState.pendingUsers.filter(u => u.id !== userId);
    
    setAuthState(prev => ({
      ...prev,
      pendingUsers: updatedPendingUsers
    }));

    localStorage.setItem('agrovision_pending_users', JSON.stringify(updatedPendingUsers));
  };

  const updatePassword = async (newPassword: string): Promise<boolean> => {
    if (!authState.user) return false;

    // In a real app, you'd make an API call here
    // For now, we'll just simulate success
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 1000);
    });
  };

  const logout = () => {
    setAuthState({
      user: null,
      isAuthenticated: false,
      pendingUsers: authState.pendingUsers
    });
    localStorage.removeItem('agrovision_user');
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const dismissNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  return (
    <AuthContext.Provider value={{
      ...authState,
      login,
      logout,
      register,
      approveUser,
      denyUser,
      updatePassword,
      notifications,
      markNotificationRead,
      dismissNotification
    }}>
      {children}
    </AuthContext.Provider>
  );
};
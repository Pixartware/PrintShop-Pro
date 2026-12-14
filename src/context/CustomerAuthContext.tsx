import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { CustomerUser, Address, Order } from '../types';

interface CustomerAuthContextType {
  customer: CustomerUser | null;
  customerToken: string | null;
  isLoggedIn: boolean;
  isApproved: boolean;
  isPending: boolean;
  isRejected: boolean;
  orders: Order[];
  loadingOrders: boolean;
  loginCustomer: (customerData: CustomerUser, initialOrders?: Order[], token?: string | null) => void;
  logoutCustomer: () => void;
  updateProfile: (updates: Partial<CustomerUser>) => Promise<void>;
  updateAddress: (address: Address) => Promise<void>;
  changeCustomerPassword: (
    currentPassword: string,
    newPassword: string
  ) => Promise<{ success: boolean; message?: string; error?: string }>;
  refreshOrders: () => Promise<void>;
  refreshCustomerStatus: () => Promise<CustomerUser | null>;
  addOrderToHistory: (order: Order) => void;
}

const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined);

const STORAGE_KEY = 'printshoppro_customer_session';
const TOKEN_KEY = 'printshoppro_customer_token';
const ORDERS_KEY = 'printshoppro_customer_orders';

export const CustomerAuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [customer, setCustomer] = useState<CustomerUser | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [customerToken, setCustomerToken] = useState<string | null>(() => {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(ORDERS_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [loadingOrders, setLoadingOrders] = useState(false);

  const refreshCustomerStatus = useCallback(async (): Promise<CustomerUser | null> => {
    if (!customer?.phone) return null;
    try {
      const headers: Record<string, string> = {};
      if (customerToken) headers['Authorization'] = `Bearer ${customerToken}`;
      const res = await fetch(`/api/customer/me?phone=${encodeURIComponent(customer.phone)}`, { headers });
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.customer) {
          setCustomer(data.customer);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data.customer));
          if (data.token) {
            setCustomerToken(data.token);
            localStorage.setItem(TOKEN_KEY, data.token);
          } else {
            setCustomerToken(null);
            localStorage.removeItem(TOKEN_KEY);
          }
          if (data.orders) {
            setOrders(data.orders);
            localStorage.setItem(ORDERS_KEY, JSON.stringify(data.orders));
          }
          return data.customer;
        }
      } else if (res.status === 404) {
        // User removed by admin
        setCustomer(null);
        setCustomerToken(null);
        localStorage.removeItem(STORAGE_KEY);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(ORDERS_KEY);
      }
    } catch (err) {
      console.warn('Could not refresh customer approval status:', err);
    }
    return customer;
  }, [customer?.phone, customerToken]);

  const refreshOrders = useCallback(async () => {
    if (!customer?.phone) return;
    setLoadingOrders(true);
    try {
      const res = await fetch(`/api/customer/orders?phone=${encodeURIComponent(customer.phone)}`);
      if (res.ok) {
        const data = await res.json();
        if (data.data) {
          setOrders(data.data);
          localStorage.setItem(ORDERS_KEY, JSON.stringify(data.data));
        }
      }
    } catch (err) {
      console.warn('Could not refresh customer orders from server:', err);
    } finally {
      setLoadingOrders(false);
    }
  }, [customer?.phone]);

  useEffect(() => {
    if (customer?.phone) {
      refreshCustomerStatus();
    } else {
      setOrders([]);
      localStorage.removeItem(ORDERS_KEY);
    }
  }, [customer?.phone]);

  const loginCustomer = (customerData: CustomerUser, initialOrders?: Order[], token?: string | null) => {
    setCustomer(customerData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(customerData));
    if (token) {
      setCustomerToken(token);
      localStorage.setItem(TOKEN_KEY, token);
    } else {
      setCustomerToken(null);
      localStorage.removeItem(TOKEN_KEY);
    }
    if (initialOrders && initialOrders.length > 0) {
      setOrders(initialOrders);
      localStorage.setItem(ORDERS_KEY, JSON.stringify(initialOrders));
    } else {
      setTimeout(() => refreshOrders(), 100);
    }
  };

  const logoutCustomer = () => {
    setCustomer(null);
    setCustomerToken(null);
    setOrders([]);
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(ORDERS_KEY);
  };

  const updateProfile = async (updates: Partial<CustomerUser>) => {
    if (!customer) return;
    const updated = { ...customer, ...updates };
    setCustomer(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    try {
      await fetch('/api/customer/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated)
      });
    } catch {}
  };

  const updateAddress = async (address: Address) => {
    if (!customer) return;
    const updated = { ...customer, saved_address: address };
    setCustomer(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

    try {
      await fetch('/api/customer/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          phone: customer.phone,
          saved_address: address
        })
      });
    } catch {}
  };

  const changeCustomerPassword = async (currentPassword: string, newPassword: string) => {
    if (!customer) {
      return { success: false, error: 'Please log in first.' };
    }
    try {
      const headers: Record<string, string> = { 'Content-Type': 'application/json' };
      if (customerToken) headers['Authorization'] = `Bearer ${customerToken}`;
      const res = await fetch('/api/customer/change-password', {
        method: 'POST',
        headers,
        body: JSON.stringify({
          phone: customer.phone,
          current_password: currentPassword,
          new_password: newPassword
        })
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        return { success: false, error: json.error || 'Could not update password.' };
      }
      return { success: true, message: json.message || 'Password updated successfully!' };
    } catch (err: any) {
      return { success: false, error: err?.message || 'Network error while updating password.' };
    }
  };

  const addOrderToHistory = (order: Order) => {
    setOrders(prev => {
      const exists = prev.some(o => o.order_number === order.order_number);
      const next = exists ? prev.map(o => o.order_number === order.order_number ? order : o) : [order, ...prev];
      localStorage.setItem(ORDERS_KEY, JSON.stringify(next));
      return next;
    });
  };

  const isApproved = Boolean(customer && customer.status === 'approved');
  const isPending = Boolean(customer && (!customer.status || customer.status === 'pending'));
  const isRejected = Boolean(customer && customer.status === 'rejected');

  return (
    <CustomerAuthContext.Provider
      value={{
        customer,
        customerToken,
        isLoggedIn: !!customer,
        isApproved,
        isPending,
        isRejected,
        orders,
        loadingOrders,
        loginCustomer,
        logoutCustomer,
        updateProfile,
        updateAddress,
        changeCustomerPassword,
        refreshOrders,
        refreshCustomerStatus,
        addOrderToHistory
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
};

export const useCustomerAuth = () => {
  const ctx = useContext(CustomerAuthContext);
  if (!ctx) throw new Error('useCustomerAuth must be used within CustomerAuthProvider');
  return ctx;
};

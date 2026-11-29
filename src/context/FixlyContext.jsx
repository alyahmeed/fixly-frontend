import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { fixlyApi } from '../services/api';
import { authApi } from '../services/authApi';
import { CATEGORIES } from '../data/categories';
import { SERVICES } from '../data/services';
import { TECHNICIANS } from '../data/technicians';

const FixlyContext = createContext(null);

const VALID_COUPONS = {
  FIX15: { code: 'FIX15', discount: 100, label: 'خصم بقيمة 100 ج.م على الطلب' },
  FIXLY10: { code: 'FIXLY10', discount: 50, label: 'خصم بقيمة 50 ج.م على الطلب' },
};

export function FixlyProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [cart, setCart] = useState(() => fixlyApi.getCart());
  const [coupon, setCoupon] = useState(() => fixlyApi.getCoupon());
  const [city, setCityState] = useState(() => fixlyApi.getCity());
  const [bookings, setBookings] = useState([]);
  const [loadingBookings, setLoadingBookings] = useState(true);
  const [catalogLoading] = useState(false);
  const [catalogError] = useState(null);

  useEffect(() => {
    let active = true;
    async function restoreSession() {
      try {
        const currentUser = await authApi.me();
        if (active) setUser(currentUser);
      } catch {
        authApi.logout();
        if (active) setUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    }
    restoreSession();
    return () => {
      active = false;
    };
  }, []);

  const login = async ({ email, password }) => {
    const loggedInUser = await authApi.login({ email, password });
    setUser(loggedInUser);
    return loggedInUser;
  };

  const register = async (payload) => {
    const registeredUser = await authApi.register(payload);
    setUser(registeredUser);
    return registeredUser;
  };

  const logout = () => {
    authApi.logout();
    setUser(null);
  };

  const refreshBookings = useCallback(async () => {
    setLoadingBookings(true);
    const data = await fixlyApi.getBookings();
    setBookings(data);
    setLoadingBookings(false);
  }, []);

  useEffect(() => {
    refreshBookings();
  }, [refreshBookings]);

  useEffect(() => {
    fixlyApi.saveCart(cart);
  }, [cart]);

  useEffect(() => {
    fixlyApi.saveCoupon(coupon);
  }, [coupon]);

  const setCity = (nextCity) => {
    setCityState(nextCity);
    fixlyApi.saveCity(nextCity);
  };

  const addToCart = (service) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.serviceId === service.id);
      if (existing) {
        return prev.map((item) =>
          item.serviceId === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [
        ...prev,
        {
          serviceId: service.id,
          title: service.title,
          price: service.price,
          category: service.category,
          duration: service.duration,
          quantity: 1,
        },
      ];
    });
  };

  const updateCartQty = (serviceId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.serviceId === serviceId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (serviceId) => {
    setCart((prev) => prev.filter((item) => item.serviceId !== serviceId));
  };

  const clearCart = () => {
    setCart([]);
    setCoupon(null);
  };

  const applyCoupon = (rawCode) => {
    const code = (rawCode || '').trim().toUpperCase();
    if (!code) return { ok: false, message: 'يرجى إدخال كود الخصم' };
    const matched = VALID_COUPONS[code];
    if (!matched) {
      return { ok: false, message: 'كود الخصم غير صالح (جرّب FIX15)' };
    }
    setCoupon(matched);
    return { ok: true, coupon: matched };
  };

  const removeCoupon = () => setCoupon(null);

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = coupon ? Math.min(coupon.discount, subtotal) : 0;
  const total = Math.max(0, subtotal - discount);

  const createBooking = async (payload) => {
    const created = await fixlyApi.createBooking(payload);
    await refreshBookings();
    clearCart();
    return created;
  };

  const updateBookingStatus = async (id, status) => {
    const updated = await fixlyApi.updateBookingStatus(id, status);
    await refreshBookings();
    return updated;
  };

  const advanceBookingStatus = async (id) => {
    const updated = await fixlyApi.advanceBookingStatus(id);
    await refreshBookings();
    return updated;
  };

  const assignTechnician = async (bookingId, technicianId, notes) => {
    const updated = await fixlyApi.assignTechnician(bookingId, technicianId, notes);
    await refreshBookings();
    return updated;
  };

  const submitBookingRating = async (id, stars, comment) => {
    const updated = await fixlyApi.submitBookingRating(id, stars, comment);
    await refreshBookings();
    return updated;
  };

  const value = {
    user,
    authLoading,
    login,
    register,
    logout,
    categories: CATEGORIES,
    services: SERVICES,
    technicians: TECHNICIANS,
    catalogLoading,
    catalogError,
    bookings,
    loadingBookings,
    cart,
    coupon,
    city,
    subtotal,
    discount,
    total,
    setCity,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    createBooking,
    updateBookingStatus,
    advanceBookingStatus,
    assignTechnician,
    submitBookingRating,
    refreshBookings,
  };

  return <FixlyContext.Provider value={value}>{children}</FixlyContext.Provider>;
}

export function useFixly() {
  const ctx = useContext(FixlyContext);
  if (!ctx) {
    throw new Error('useFixly must be used within FixlyProvider');
  }
  return ctx;
}

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { SERVICES } from '../data/services';
import { PROMO_CODES } from '../data/categories';
import { bookingsApi } from '../services/bookingsApi';
import { techniciansApi } from '../services/techniciansApi';
import { authApi } from '../services/authApi';

const FixlyContext = createContext(null);

const DEFAULT_CART = [
  { service: SERVICES[0], quantity: 1 },
  { service: SERVICES[1], quantity: 1 },
];

export function FixlyProvider({ children }) {
  const [cart, setCart] = useState(DEFAULT_CART);
  const [promo, setPromo] = useState(PROMO_CODES.FIX15);
  const [bookings, setBookings] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [user, setUser] = useState(() => authApi.getCurrentUser());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function loadInitial() {
      const [loadedBookings, loadedTechs] = await Promise.all([
        bookingsApi.getBookings(),
        techniciansApi.getTechnicians(),
      ]);
      if (!active) return;
      setBookings(loadedBookings);
      setTechnicians(loadedTechs);
      setLoading(false);
    }
    loadInitial();
    return () => {
      active = false;
    };
  }, []);

  const addToCart = (service) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.service.id === service.id);
      if (existing) {
        return prev.map((item) =>
          item.service.id === service.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { service, quantity: 1 }];
    });
  };

  const updateCartQuantity = (serviceId, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.service.id === serviceId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (serviceId) => {
    setCart((prev) => prev.filter((item) => item.service.id !== serviceId));
  };

  const clearCart = () => {
    setCart([]);
    setPromo(null);
  };

  const applyPromoCode = (code) => {
    const found = PROMO_CODES[code.trim().toUpperCase()];
    if (found) {
      setPromo(found);
      return { ok: true, promo: found };
    }
    return { ok: false };
  };

  const removePromoCode = () => setPromo(null);

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.service.price * item.quantity, 0),
    [cart]
  );

  const discount = promo && subtotal > 0 ? Math.min(promo.discount, subtotal) : 0;
  const total = Math.max(0, subtotal - discount);

  const createBooking = async (bookingData) => {
    const created = await bookingsApi.createBooking(bookingData);
    setBookings((prev) => [created, ...prev]);
    return created;
  };

  const assignTechnician = async (bookingId, technicianId, adminNotes) => {
    const updated = await bookingsApi.assignTechnician(bookingId, technicianId, adminNotes);
    setBookings(updated);
  };

  const advanceOrderStatus = async (bookingId) => {
    const updated = await bookingsApi.advanceBookingStatus(bookingId);
    setBookings(updated);
  };

  const updateOrderStatus = async (bookingId, status) => {
    const updated = await bookingsApi.updateBookingStatus(bookingId, status);
    setBookings(updated);
  };

  const submitRating = async (bookingId, stars, comment) => {
    const updated = await bookingsApi.submitRating(bookingId, stars, comment);
    setBookings(updated);
  };

  const resetDemoData = async () => {
    const fresh = await bookingsApi.resetDemoData();
    setBookings(fresh);
  };

  const login = async (credentials) => {
    const loggedIn = await authApi.login(credentials);
    setUser(loggedIn);
    return loggedIn;
  };

  const register = async (payload) => {
    const registered = await authApi.register(payload);
    setUser(registered);
    return registered;
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  const value = {
    cart,
    promo,
    subtotal,
    discount,
    total,
    bookings,
    technicians,
    user,
    loading,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
    createBooking,
    assignTechnician,
    advanceOrderStatus,
    updateOrderStatus,
    submitRating,
    resetDemoData,
    login,
    register,
    logout,
  };

  return <FixlyContext.Provider value={value}>{children}</FixlyContext.Provider>;
}

export function useFixly() {
  const ctx = useContext(FixlyContext);
  if (!ctx) throw new Error('useFixly must be used within FixlyProvider');
  return ctx;
}

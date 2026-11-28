import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { PROMO_CODES } from '../data/categories';
import { authApi } from '../services/authApi';
import { servicesApi } from '../services/servicesApi';

const FixlyContext = createContext(null);

export function FixlyProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [promo, setPromo] = useState(null);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState('');

  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);

  useEffect(() => {
    let active = true;

    async function loadAppInit() {
      try {
        const [cats, servs] = await Promise.all([
          servicesApi.getCategories(),
          servicesApi.getServices(),
        ]);
        if (active) {
          setCategories(cats);
          setServices(servs);
          setCatalogError('');
        }
      } catch (err) {
        if (active) {
          setCatalogError(err.message || 'تعذر تحميل الخدمات من الخادم');
        }
      } finally {
        if (active) setCatalogLoading(false);
      }

      try {
        const currentUser = await authApi.me();
        if (active) setUser(currentUser);
      } catch {
        if (active) setUser(null);
      } finally {
        if (active) setAuthLoading(false);
      }
    }

    loadAppInit();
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

  const logout = () => {
    authApi.logout();
    setUser(null);
  };

  const value = {
    cart,
    promo,
    subtotal,
    discount,
    total,
    categories,
    services,
    catalogLoading,
    catalogError,
    user,
    authLoading,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    clearCart,
    applyPromoCode,
    removePromoCode,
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

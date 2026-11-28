import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { FixlyProvider } from './context/FixlyContext';
import LandingPage from './pages/LandingPage';
import ServicesPage from './pages/ServicesPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import MyOrdersPage from './pages/MyOrdersPage';
import AdminOrdersPage from './pages/AdminOrdersPage';
import TechnicianPage from './pages/TechnicianPage';
import AuthPage from './pages/AuthPage';

export default function App() {
  return (
    <FixlyProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/services" element={<Navigate to="/services/ac" replace />} />
          <Route path="/services/:category" element={<ServicesPage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/confirmation/:id" element={<ConfirmationPage />} />
          <Route path="/my-orders" element={<MyOrdersPage />} />
          <Route path="/admin/orders" element={<AdminOrdersPage />} />
          <Route path="/technician" element={<TechnicianPage />} />
          <Route path="/login" element={<AuthPage initialMode="login" />} />
          <Route path="/register" element={<AuthPage initialMode="register" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </FixlyProvider>
  );
}

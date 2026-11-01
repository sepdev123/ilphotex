import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ui/ErrorBoundary';

// Lazy load components for better performance
const PublicLayout = lazy(() => import('./components/layout/PublicLayout'));
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const Home = lazy(() => import('./pages/public/Home'));
const Services = lazy(() => import('./pages/public/Services'));
const About = lazy(() => import('./pages/public/About'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Quote = lazy(() => import('./pages/public/Quote'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const Portal = lazy(() => import('./pages/customer/Portal'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const Quotations = lazy(() => import('./pages/admin/Quotations'));
const Customers = lazy(() => import('./pages/admin/Customers'));
const Reports = lazy(() => import('./pages/admin/Reports'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const AdminModule = lazy(() => import('./pages/admin/AdminModule'));
const Transport = lazy(() => import('./pages/admin/Transport'));
const Users = lazy(() => import('./pages/admin/Users'));
const Notifications = lazy(() => import('./pages/admin/Notifications'));
const Messages = lazy(() => import('./pages/admin/Messages'));
const TransportBooking = lazy(() => import('./pages/customer/TransportBooking'));

// Loading fallback
function LoadingSpinner() {
  return (
    <div className="min-h-screen grid place-items-center bg-[#F5F7FB]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-12 h-12 border-4 border-[#0879C9] border-t-transparent rounded-full animate-spin" />
        <p className="text-[#64748B] text-sm font-medium">Loading...</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/quote" element={<Quote />} />
              </Route>

              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/portal" element={<Portal />} />
              <Route path="/portal/transport-booking" element={<TransportBooking />} />

              {/* Admin Routes */}
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Dashboard />} />
                <Route path="/admin/quotations" element={<Quotations />} />
                <Route path="/admin/customers" element={<Customers />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route path="/admin/settings" element={<Settings />} />
                <Route path="/admin/transport" element={<Transport />} />
                <Route path="/admin/users" element={<Users />} />
                <Route path="/admin/notifications" element={<Notifications />} />
                <Route path="/admin/messages" element={<Messages />} />
                <Route path="/admin/:module" element={<AdminModule />} />
              </Route>
            </Routes>
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

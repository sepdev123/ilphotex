import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import WhatsAppFloatingButton from './components/ui/WhatsAppFloatingButton';

// Lazy load components for better performance
const PublicLayout = lazy(() => import('./components/layout/PublicLayout'));
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const Home = lazy(() => import('./pages/public/Home'));
const OurMarket = lazy(() => import('./pages/public/OurMarket'));
const Services = lazy(() => import('./pages/public/Services'));
const About = lazy(() => import('./pages/public/About'));
const EventsNews = lazy(() => import('./pages/public/EventsNews'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Quote = lazy(() => import('./pages/public/Quote'));
const DiscoverMore = lazy(() => import('./pages/public/DiscoverMore'));

// Education Services
const SchoolUniforms = lazy(() => import('./pages/public/education/SchoolUniforms'));
const BooksSupplies = lazy(() => import('./pages/public/education/BooksSupplies'));
const PrintingMaterials = lazy(() => import('./pages/public/education/PrintingMaterials'));
const SchoolBranding = lazy(() => import('./pages/public/education/SchoolBranding'));
const SchoolWebsite = lazy(() => import('./pages/public/education/SchoolWebsite'));
const SchoolManagementSystem = lazy(() => import('./pages/public/education/SchoolManagementSystem'));
const Training = lazy(() => import('./pages/public/education/Training'));
const SupportServices = lazy(() => import('./pages/public/education/SupportServices'));
const ComputerSupply = lazy(() => import('./pages/public/education/ComputerSupply'));

// ICT Services
const WebsiteDevelopment = lazy(() => import('./pages/public/ict/WebsiteDevelopment'));
const SoftwareDevelopment = lazy(() => import('./pages/public/ict/SoftwareDevelopment'));
const MobileApplication = lazy(() => import('./pages/public/ict/MobileApplication'));
const GraphicDesign = lazy(() => import('./pages/public/ict/GraphicDesign'));
const ComputerRepair = lazy(() => import('./pages/public/ict/ComputerRepair'));
const NetworkingCCTV = lazy(() => import('./pages/public/ict/NetworkingCCTV'));
const ICTDigitalMarketing = lazy(() => import('./pages/public/ict/DigitalMarketing'));
const HostingMaintenance = lazy(() => import('./pages/public/ict/HostingMaintenance'));
const ICTTraining = lazy(() => import('./pages/public/ict/ICTTraining'));
const AIAssistant = lazy(() => import('./pages/public/ict/AIAssistant'));
const AutomationSystem = lazy(() => import('./pages/public/ict/AutomationSystem'));

// Transport Services
const SchoolTransport = lazy(() => import('./pages/public/transport/SchoolTransport'));
const VehicleHire = lazy(() => import('./pages/public/transport/VehicleHire'));
const DeliveryServices = lazy(() => import('./pages/public/transport/DeliveryServices'));
const EventTransport = lazy(() => import('./pages/public/transport/EventTransport'));
const ToursTravel = lazy(() => import('./pages/public/transport/ToursTravel'));
const LogisticsServices = lazy(() => import('./pages/public/transport/LogisticsServices'));

// Business Services
const MarketingPromotion = lazy(() => import('./pages/public/business/MarketingPromotion'));
const BusinessBranding = lazy(() => import('./pages/public/business/BusinessBranding'));
const Consultancy = lazy(() => import('./pages/public/business/Consultancy'));
const OnlineBusiness = lazy(() => import('./pages/public/business/OnlineBusiness'));
const BusinessTraining = lazy(() => import('./pages/public/business/BusinessTraining'));
const BusinessDevelopment = lazy(() => import('./pages/public/business/BusinessDevelopment'));
const BusinessDigitalMarketing = lazy(() => import('./pages/public/business/DigitalMarketing'));
const Login = lazy(() => import('./pages/auth/Login'));
const Register = lazy(() => import('./pages/auth/Register'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const Portal = lazy(() => import('./pages/customer/Portal'));
const CustomerMarket = lazy(() => import('./pages/customer/market/OurMarket'));
const Checkout = lazy(() => import('./pages/customer/market/Checkout'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const MarketProducts = lazy(() => import('./pages/admin/MarketProducts'));
const Quotations = lazy(() => import('./pages/admin/Quotations'));
const Customers = lazy(() => import('./pages/admin/Customers'));
const Reports = lazy(() => import('./pages/admin/Reports'));
const Settings = lazy(() => import('./pages/admin/Settings'));
const AdminProfile = lazy(() => import('./pages/admin/Profile'));
const AdminModule = lazy(() => import('./pages/admin/AdminModule'));
const Transport = lazy(() => import('./pages/admin/Transport'));
const Users = lazy(() => import('./pages/admin/Users'));
const Notifications = lazy(() => import('./pages/admin/Notifications'));
const Messages = lazy(() => import('./pages/admin/Messages'));
const AdminEventsNews = lazy(() => import('./pages/admin/EventsNews'));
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
                <Route path="/our-market" element={<OurMarket />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/events-news" element={<EventsNews />} />
                <Route path="/events-news/:id" element={<EventsNews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/quote" element={<Quote />} />
                <Route path="/discover-more" element={<DiscoverMore />} />

                {/* Education Services */}
                <Route path="/education/school-uniforms" element={<SchoolUniforms />} />
                <Route path="/education/books-supplies" element={<BooksSupplies />} />
                <Route path="/education/printing-materials" element={<PrintingMaterials />} />
                <Route path="/education/school-branding" element={<SchoolBranding />} />
                <Route path="/education/school-website" element={<SchoolWebsite />} />
                <Route path="/education/school-management-system" element={<SchoolManagementSystem />} />
                <Route path="/education/training" element={<Training />} />
                <Route path="/education/support-services" element={<SupportServices />} />
                <Route path="/education/computer-supply" element={<ComputerSupply />} />

                {/* ICT Services */}
                <Route path="/ict/website-development" element={<WebsiteDevelopment />} />
                <Route path="/ict/software-development" element={<SoftwareDevelopment />} />
                <Route path="/ict/mobile-application" element={<MobileApplication />} />
                <Route path="/ict/graphic-design" element={<GraphicDesign />} />
                <Route path="/ict/computer-repair" element={<ComputerRepair />} />
                <Route path="/ict/networking-cctv" element={<NetworkingCCTV />} />
                <Route path="/ict/digital-marketing" element={<ICTDigitalMarketing />} />
                <Route path="/ict/hosting-maintenance" element={<HostingMaintenance />} />
                <Route path="/ict/ict-training" element={<ICTTraining />} />
                <Route path="/ict/ai-assistant" element={<AIAssistant />} />
                <Route path="/ict/automation-system" element={<AutomationSystem />} />

                {/* Transport Services */}
                <Route path="/transport/school-transport" element={<SchoolTransport />} />
                <Route path="/transport/vehicle-hire" element={<VehicleHire />} />
                <Route path="/transport/delivery-services" element={<DeliveryServices />} />
                <Route path="/transport/event-transport" element={<EventTransport />} />
                <Route path="/transport/tours-travel" element={<ToursTravel />} />
                <Route path="/transport/logistics-services" element={<LogisticsServices />} />

                {/* Business Services */}
                <Route path="/business/marketing-promotion" element={<MarketingPromotion />} />
                <Route path="/business/business-branding" element={<BusinessBranding />} />
                <Route path="/business/consultancy" element={<Consultancy />} />
                <Route path="/business/online-business" element={<OnlineBusiness />} />
                <Route path="/business/business-training" element={<BusinessTraining />} />
                <Route path="/business/business-development" element={<BusinessDevelopment />} />
                <Route path="/business/digital-marketing" element={<BusinessDigitalMarketing />} />
              </Route>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/portal" element={<Portal />} />
              <Route path="/portal/our-market" element={<CustomerMarket />} />
              <Route path="/portal/checkout" element={<Checkout />} />
              <Route path="/portal/transport-booking" element={<TransportBooking />} />

              {/* Admin Routes */}
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<Dashboard />} />
                <Route path="/admin/our-market" element={<MarketProducts />} />
                <Route path="/admin/quotations" element={<Quotations />} />
                <Route path="/admin/customers" element={<Customers />} />
                <Route path="/admin/reports" element={<Reports />} />
                <Route path="/admin/settings" element={<Settings />} />
                <Route path="/admin/profile" element={<AdminProfile />} />
                <Route path="/admin/transport" element={<Transport />} />
                <Route path="/admin/users" element={<Users />} />
                <Route path="/admin/notifications" element={<Notifications />} />
                <Route path="/admin/messages" element={<Messages />} />
                <Route path="/admin/events-news" element={<AdminEventsNews />} />
                <Route path="/admin/:module" element={<AdminModule />} />
              </Route>
            </Routes>
            <WhatsAppFloatingButton />
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

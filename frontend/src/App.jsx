import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import { AuthProvider, useAuth } from './context/AuthContext';
import ErrorBoundary from './components/ui/ErrorBoundary';
import WhatsAppFloatingButton from './components/ui/WhatsAppFloatingButton';
import { SITE_URL } from './config/environment';
import { getStaffPermissionRole, getStaffRoleHome, hasFullAdminAccess } from './config/staffRoles';

// Lazy load components for better performance
const PublicLayout = lazy(() => import('./components/layout/PublicLayout'));
const AcademyLayout = lazy(() => import('./components/layout/AcademyLayout'));
const AdminLayout = lazy(() => import('./components/layout/AdminLayout'));
const Home = lazy(() => import('./pages/public/Home'));
const Services = lazy(() => import('./pages/public/Services'));
const About = lazy(() => import('./pages/public/About'));
const EventsNews = lazy(() => import('./pages/public/EventsNews'));
const NewsIndex = lazy(() => import('./pages/public/NewsIndex'));
const Contact = lazy(() => import('./pages/public/Contact'));
const Quote = lazy(() => import('./pages/public/Quote'));
const DiscoverMore = lazy(() => import('./pages/public/DiscoverMore'));
const InternshipProgram = lazy(() => import('./pages/public/academy/InternshipProgram'));
const AcademyOurWork = lazy(() => import('./pages/public/academy/OurWork'));
const AcademyGallery = lazy(() => import('./pages/public/academy/Gallery'));
const AcademyApply = lazy(() => import('./pages/public/academy/AcademyApply'));
const AcademyLogin = lazy(() => import('./pages/public/academy/AcademyLogin'));
const AcademyPortal = lazy(() => import('./pages/public/academy/AcademyPortal'));
const AcademyStudentLayout = lazy(() => import('./pages/public/academy/AcademyStudentLayout'));
const AcademyMyLearning = lazy(() => import('./pages/public/academy/AcademyMyLearning'));
const AcademyTryItYourself = lazy(() => import('./pages/public/academy/AcademyTryItYourself'));
const AcademyCourses = lazy(() => import('./pages/public/academy/AcademyCourses'));
const AcademyMyPortal = lazy(() => import('./pages/public/academy/AcademyMyPortal'));
const AcademyCompleteProfile = lazy(() => import('./pages/public/academy/AcademyCompleteProfile'));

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
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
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
const SupportRequests = lazy(() => import('./pages/admin/SupportRequests'));
const CustomerSupportWidget = lazy(() => import('./components/ui/CustomerSupportWidget'));
const AdminEventsNews = lazy(() => import('./pages/admin/EventsNews'));
const AcademyApplications = lazy(() => import('./pages/admin/AcademyApplications'));
const AdminAcademyGallery = lazy(() => import('./pages/admin/AcademyGallery'));
const AdminRecentDocuments = lazy(() => import('./pages/admin/RecentDocuments'));
const RecentDocumentsPage = lazy(() => import('./pages/public/RecentDocumentsPage'));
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

function SuperAdminGate({ children }) {
  const { user, isAuthenticated } = useAuth();
  return isAuthenticated && user?.role === 'super_admin' ? children : <Navigate to="/admin" replace />;
}

function AdminRoleGate({ roles, children }) {
  const { user, isAuthenticated } = useAuth();
  const permissionRole = getStaffPermissionRole(user?.role);
  const allowed = hasFullAdminAccess(user?.role) || roles.includes(permissionRole);
  return isAuthenticated && allowed ? children : <Navigate to={getStaffRoleHome(user?.role)} replace />;
}

function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const privatePath = pathname === '/login'
      || pathname === '/register'
      || pathname === '/forgot-password'
      || pathname.startsWith('/admin')
      || pathname.startsWith('/portal')
      || pathname.startsWith('/academy/portal');

    const seoPages = [
      ['/services', 'IT, Education, Transport & Business Services | ILPHOTEX LTD', 'Explore ILPHOTEX education, ICT, transport and business services in Rwanda.'],
      ['/about', 'About ILPHOTEX LTD | Innovate, Connect & Grow', 'Learn about ILPHOTEX LTD, our mission, services and commitment to reliable solutions in Rwanda.'],
      ['/contact', 'Contact ILPHOTEX LTD | Kigali, Rwanda', 'Contact ILPHOTEX LTD in Kigali for education, ICT, transport and business service requests.'],
      ['/quote', 'Request a Quotation | ILPHOTEX LTD Rwanda', 'Request a quotation for education, ICT, transport or business services from ILPHOTEX LTD.'],
      ['/our-update', 'News & Updates | ILPHOTEX LTD', 'Read the latest ILPHOTEX LTD news, updates and company announcements.'],
      ['/recent-documents', 'Recent Documents & Resources | ILPHOTEX LTD', 'Read and download ILPHOTEX LTD guides, reports and public documents.'],
      ['/events-news', 'Events & News | ILPHOTEX LTD', 'Discover ILPHOTEX LTD events, news and professional updates.'],
      ['/academy', 'ILPHOTEX Academy | Professional Training Rwanda', 'Explore ILPHOTEX Academy internships, professional certifications and practical training in Rwanda.'],
      ['/academy/internship-program', 'Internship Programs | ILPHOTEX Academy Rwanda', 'Discover professional internship and certification opportunities at ILPHOTEX Academy.'],
      ['/academy/our-work', 'Academy Projects & Work | ILPHOTEX LTD', 'View ILPHOTEX Academy projects, practical work and professional learning outcomes.'],
      ['/academy/gallery', 'Academy Gallery | ILPHOTEX LTD', 'View photos and highlights from ILPHOTEX Academy events and training activities.'],
      ['/academy/apply', 'Apply to ILPHOTEX Academy | Rwanda', 'Apply for an ILPHOTEX Academy internship or professional training program.'],
      ['/education/', 'Education Services | ILPHOTEX LTD Rwanda', 'School ICT systems, supplies, printing, training and education support services.'],
      ['/ict/', 'ICT Services | ILPHOTEX LTD Rwanda', 'Web development, software, networking, CCTV, hosting and ICT support services in Rwanda.'],
      ['/transport/', 'Transport & Logistics Services | ILPHOTEX LTD Rwanda', 'School transport, vehicle hire, delivery, logistics, tours and travel services in Rwanda.'],
      ['/business/', 'Business Services | ILPHOTEX LTD Rwanda', 'Business branding, marketing, consultancy, training and digital growth services in Rwanda.'],
    ];

    const matched = seoPages.find(([path]) => path === '/services'
      ? pathname === path
      : pathname.startsWith(path));
    const title = privatePath
      ? 'ILPHOTEX LTD'
      : matched?.[1] || 'ILPHOTEX LTD | Education, ICT, Transport & Business Services';
    const description = privatePath
      ? 'Secure access to ILPHOTEX LTD accounts and services.'
      : matched?.[2] || 'ILPHOTEX LTD provides quality education, ICT, transport and business services in Rwanda.';

    document.title = title;

    const setMeta = (selector, attribute, key, value) => {
      let element = document.head.querySelector(selector);
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name', 'description', description);
    setMeta('meta[name="robots"]', 'name', 'robots', privatePath ? 'noindex, nofollow' : 'index, follow');
    setMeta('meta[property="og:title"]', 'property', 'og:title', title);
    setMeta('meta[property="og:description"]', 'property', 'og:description', description);
    setMeta('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMeta('meta[property="og:image"]', 'property', 'og:image', `${SITE_URL}/logo.jpg`);
    setMeta('meta[property="og:url"]', 'property', 'og:url', `${SITE_URL}${pathname}`);
    setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    setMeta('meta[name="twitter:image"]', 'name', 'twitter:image', `${SITE_URL}/logo.jpg`);

    let canonical = document.head.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', privatePath ? `${SITE_URL}/` : `${SITE_URL}${pathname}`);
  }, [pathname]);

  return null;
}

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <SeoManager />
          <Suspense fallback={<LoadingSpinner />}>
            <Routes>
              {/* Public Routes */}
              <Route element={<PublicLayout />}>
                <Route path="/" element={<Home />} />
                <Route path="/services/:categorySlug" element={<Services />} />
                <Route path="/services" element={<Services />} />
                <Route path="/about" element={<About />} />
                <Route path="/events-news" element={<NewsIndex />} />
                <Route path="/events-news/:id" element={<EventsNews />} />
                <Route path="/our-update" element={<NewsIndex />} />
                <Route path="/our-update/:id" element={<EventsNews />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/quote" element={<Quote />} />
                <Route path="/discover-more" element={<DiscoverMore />} />
                <Route path="/recent-documents" element={<RecentDocumentsPage />} />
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
              <Route path="/academy" element={<AcademyLayout />}>
                <Route index element={<Navigate to="internship-program" replace />} />
                <Route path="internship-program" element={<InternshipProgram />} />
                <Route path="our-work" element={<AcademyOurWork />} />
                <Route path="gallery" element={<AcademyGallery />} />
                <Route path="apply" element={<AcademyApply />} />
                <Route path="login" element={<AcademyLogin />} />
              </Route>
              <Route path="/academy/portal" element={<AcademyStudentLayout />}>
                <Route index element={<AcademyPortal />} />
                <Route path="my-learning" element={<AcademyMyLearning />} />
                <Route path="try-it-yourself" element={<AcademyTryItYourself />} />
                <Route path="courses" element={<AcademyCourses />} />
                <Route path="my-portal" element={<AcademyMyPortal />} />
                <Route path="complete-profile" element={<AcademyCompleteProfile />} />
              </Route>
              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/portal" element={<Portal />} />
              <Route path="/portal/transport-booking" element={<TransportBooking />} />

              {/* Admin Routes */}
              <Route element={<AdminLayout />}>
                <Route path="/admin" element={<AdminRoleGate roles={['customer_support']}><Dashboard /></AdminRoleGate>} />
                <Route path="/admin/requests" element={<AdminRoleGate roles={['customer_support']}><Quotations /></AdminRoleGate>} />
                <Route path="/admin/quotations" element={<AdminRoleGate roles={['customer_support']}><Quotations /></AdminRoleGate>} />
                <Route path="/admin/customers" element={<AdminRoleGate roles={['customer_support']}><Customers /></AdminRoleGate>} />
                <Route path="/admin/reports" element={<AdminRoleGate roles={[]}><Reports /></AdminRoleGate>} />
                <Route path="/admin/settings" element={<AdminRoleGate roles={['developer']}><Settings /></AdminRoleGate>} />
                <Route path="/admin/profile" element={<AdminProfile />} />
                <Route path="/admin/transport" element={<AdminRoleGate roles={[]}><Transport /></AdminRoleGate>} />
                <Route path="/admin/deliveries" element={<AdminRoleGate roles={[]}><Transport initialTab="deliveries" /></AdminRoleGate>} />
                <Route path="/admin/users" element={<SuperAdminGate><Users /></SuperAdminGate>} />
                <Route path="/admin/notifications" element={<SuperAdminGate><Notifications /></SuperAdminGate>} />
                <Route path="/admin/messages" element={<AdminRoleGate roles={['customer_support']}><Messages /></AdminRoleGate>} />
                <Route path="/admin/support-requests" element={<AdminRoleGate roles={['customer_support']}><SupportRequests /></AdminRoleGate>} />
                <Route path="/admin/events-news" element={<AdminRoleGate roles={['marketing']}><AdminEventsNews /></AdminRoleGate>} />
                <Route path="/admin/academy-applications" element={<SuperAdminGate><AcademyApplications /></SuperAdminGate>} />
                <Route path="/admin/academy-gallery" element={<AdminRoleGate roles={['marketing']}><AdminAcademyGallery /></AdminRoleGate>} />
                <Route path="/admin/recent-documents" element={<SuperAdminGate><AdminRecentDocuments /></SuperAdminGate>} />
                <Route path="/admin/services" element={<AdminRoleGate roles={['marketing', 'developer']}><AdminModule module="services" /></AdminRoleGate>} />
                <Route path="/admin/:module" element={<AdminRoleGate roles={[]}><AdminModule /></AdminRoleGate>} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
            <CustomerSupportWidget />
            <WhatsAppFloatingButton />
          </Suspense>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;

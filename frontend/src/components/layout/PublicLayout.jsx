import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import ClientTestimonials from './ClientTestimonials';
import RecentDocuments from './RecentDocuments';
import OurPartners from './OurPartners';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <ClientTestimonials />
      <RecentDocuments />
      <OurPartners />
      <Footer />
    </div>
  );
}

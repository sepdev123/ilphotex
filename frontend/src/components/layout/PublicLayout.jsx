import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';

export default function PublicLayout() {
  const { pathname } = useLocation();
  const isMarketPage = pathname === '/our-market';

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FB]">
      {!isMarketPage && <Navbar />}
      <main className="flex-1">
        <Outlet />
      </main>
      {!isMarketPage && <Footer />}
    </div>
  );
}

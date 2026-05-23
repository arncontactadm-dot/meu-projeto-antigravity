import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import WhatsAppPopup from '../components/WhatsAppPopup';

export default function RootLayout() {
  return (
    <div className="min-h-screen flex flex-col font-sans bg-dark text-light overflow-x-hidden">
      <Header />
      <main className="flex-1 w-full max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6 lg:py-8">
        <Outlet />
      </main>
      <Footer />
      <WhatsAppPopup />
    </div>
  );
}

import { Outlet } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header />
      <div className="container mx-auto px-4 py-8 flex flex-col md:flex-row flex-1 gap-8">
        <Sidebar />
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
      <Footer />
    </div>
  );
}

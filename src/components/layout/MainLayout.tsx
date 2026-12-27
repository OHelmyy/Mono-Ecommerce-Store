import { Outlet } from 'react-router'
import { CartDrawer } from '../cart/CartDrawer'
import AnnouncementBar from './AnnouncementBar'
import Footer from './Footer'
import Navbar from './Navbar'

export function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-on-background">
      <AnnouncementBar />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
    </div>
  );
}

import { useCallback, useState } from "react";
import useMenuLoader from "../../hooks/useMenuLoader";
import ContentArea from "../ContentArea/ContentArea";
import Sidebar from "../Sidebar/Sidebar";
import { ProcessedMenuItem } from "../../types/menu.type";

const Layout: React.FC = () => {
  const { menus, loading, error } = useMenuLoader();
  const [sidebarOpen, setSidebarOpen] = useState(false);

 const handleMenuClick = useCallback((menuItem: ProcessedMenuItem) => {
    if (window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, []);

  const handleToggleSidebar = useCallback(() => {
    setSidebarOpen(prev => !prev);
  }, []);

  const handleCloseSidebar = useCallback(() => {
    setSidebarOpen(false);
  }, []);

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      <header className="flex items-center gap-4 px-6 h-16 bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg">
        <button className="lg:hidden text-2xl hover:bg-white/20 rounded p-1 transition" onClick={handleToggleSidebar} aria-label="Toggle sidebar">☰</button>
        <h1 className="flex-1 text-2xl font-bold">My Application</h1>
        <div className="flex gap-3 items-center">
          {loading && <span className="text-sm opacity-80">Loading Menu...</span>}
          {error && <span className="text-sm font-semibold text-yellow-300">Error Loading Menu</span>}
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar items={menus} onItemClick={handleMenuClick} isOpen={sidebarOpen} onClose={handleCloseSidebar} />
        <ContentArea />
      </div>
    </div>
  );
};

export default Layout;
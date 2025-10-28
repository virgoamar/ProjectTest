import { useState, useCallback } from "react";
import { ProcessedMenuItem } from "../../types/menu.type";
import SidebarItem from "./SidebarItem";
import usePageNavigation from "../../hooks/usePageNavigation";

interface SidebarProps {
  items: ProcessedMenuItem[];
  onItemClick?: (item: ProcessedMenuItem) => void;
  isOpen?: boolean;
  onClose?: () => void;
}

const Sidebar = ({
  items,
  onItemClick,
  isOpen = false,
  onClose
}: SidebarProps) => {

const [expandedItems, setExpandedItems] = useState<Set<number>>(new Set());
const { navigateToPage } = usePageNavigation();

  const handleItemClick = useCallback((item: ProcessedMenuItem) => {
    if (item.children && item.children.length > 0) {
      setExpandedItems((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(item.MenuId)) {
          newSet.delete(item.MenuId);
        } else {
          newSet.add(item.MenuId);
        }
        return newSet;
      });
    } else {
      navigateToPage(item);
      onItemClick?.(item);
    }
  }, [navigateToPage, onItemClick]);


     return (
    <>
      {isOpen && <div className="fixed inset-0 bg-black/50 z-[100] lg:hidden" onClick={onClose} />}

      <aside className={`fixed lg:static left-0 top-0 h-screen w-72 bg-gradient-to-br from-indigo-600 to-purple-700 text-white flex flex-col shadow-lg z-[200] transition-transform duration-300 ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex justify-between items-center p-5 border-b border-white/10">
          <h2 className="text-xl font-semibold">Menu</h2>
          <button className="lg:hidden text-2xl hover:text-gray-200 transition" onClick={onClose} aria-label="Close sidebar">✕</button>
        </div>

        <nav className="flex-1 overflow-y-auto py-2">
          <ul className="space-y-0">
            {items.map((item) => (
              <SidebarItem
                key={item.MenuId}
                item={item}
                isExpanded={expandedItems.has(item.MenuId)}
                onItemClick={handleItemClick}
                level={0}
              />
            ))}
          </ul>
        </nav>

        <div className="p-4 border-t border-white/10 text-center text-sm opacity-75">
          <small>© 2024 Application</small>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import IMenuItem from "../../interfaces/IMenuItem";

// Helper function to get menu icons based on menu name
const getMenuIcon = (menuName: string): string => {
    // You can replace these with actual icon components or SVGs
    const icons: { [key: string]: string } = {
        'Dashboard': '📊',
        'Projects': '📁',
        'Tasks': '✓',
        'Reports': '📈',
        'Settings': '⚙️',
        'Users': '👥',
        'Profile': '👤',
    };
    return icons[menuName] || '▶️'; // Default icon if no match found
};

function SideBar() {
    const location = useLocation();
    const [menuItems, setMenuItems] = useState<IMenuItem[]>([]);

    // Function to organize menu items into a hierarchy
    const organizeMenuItems = (items: IMenuItem[]): IMenuItem[] => {
        const parentItems =  items;//items.filter(item => !item.ParentMenuId || item.ParentMenuId === "");
      ///  const childItems = items.filter(item => item.ParentMenuId && item.ParentMenuId !== "");
        
        return parentItems.sort((a, b) => a.Position - b.Position);
    };

    useEffect(() => {
        fetch('/data/menu.json')
            .then(response => response.json())
            .then((data: IMenuItem[]) => {
                const organizedMenu = organizeMenuItems(data);
                setMenuItems(organizedMenu);
                console.log('Menu items loaded:', organizedMenu);
            })
            .catch(error => console.error('Error loading menu:', error));
    }, []);

    return (
        <div className="h-[calc(100vh-4rem)] bg-gray-800 text-white w-64 fixed left-0 top-16 overflow-y-auto">
            <div className="p-4">
                <h2 className="text-xl font-semibold mb-4">Menu</h2>
                <nav>
                    <ul className="space-y-2">
                        {menuItems.map((item) => (
                            <li key={item.MenuId}>
                                <Link
                                    to={item.MenuUrl}
                                    className={`block py-2 px-4 hover:bg-gray-700 rounded transition-colors duration-200 
                                        ${location.pathname === item.MenuUrl ? 'bg-gray-700 text-white' : 'text-gray-300 hover:text-white'}`}
                                >
                                    <div className="flex items-center">
                                        {/* <span className="mr-2">{getMenuIcon(item.MenuName)}</span> */}
                                        <span>{item.MenuName}</span>
                                    </div>
                                    {/* {item.ParentMenuId && (
                                        <span className="text-xs text-gray-400 ml-2">
                                            (Sub-menu of {item.ParentMenuId})
                                        </span>
                                    )} */}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </div>
    );
}
export default SideBar;
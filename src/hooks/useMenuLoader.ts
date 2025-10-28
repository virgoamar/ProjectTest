import { useCallback, useEffect, useState } from "react";
import { MenuItem, ProcessedMenuItem } from "../types/menu.type";
import menuData from '@/data/menu.json';
import { buildMenuTree } from "../utils/menuHelper";

interface useMenuLoaderReturn {
    menus: ProcessedMenuItem[] | null;
    loading: boolean;
    error: string | null;
    refreshMenu: () => void;
}

export const useMenuLoader = ():useMenuLoaderReturn => {
    const [menus, setMenus] = useState<ProcessedMenuItem[] | null>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
  

    const loadMenu = useCallback(() => {
        try {
            setLoading(true);
            setError(null);
        
            // Simulate API call
            setTimeout(() => {
                const items = menuData as MenuItem[];
                const processedMenuItems = buildMenuTree(items);
                setMenus(processedMenuItems); // Set the processed menu items
                setLoading(false);
            }, 1000);
        
        } catch (err) {
            setError("Failed to load menu");
            setLoading(false);
        }
    }, []); // Added empty dependency array

    useEffect(() => {
        loadMenu();
    }, [loadMenu]);
    if (menus) {
        console.log(menus);
    }



   return { menus, loading, error, refreshMenu: loadMenu };
};

export default useMenuLoader;
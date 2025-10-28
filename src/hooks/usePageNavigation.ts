import { useCallback } from "react";
import { ProcessedMenuItem } from "../types/menu.type";
import { useNavigate } from "react-router-dom";

interface usePageNavigationReturn {
  getPageRoute: (menuItem: ProcessedMenuItem) => string;
  navigateToPage: (menuItem: ProcessedMenuItem) => void;
}

export const usePageNavigation = (): usePageNavigationReturn => {
  const navigate = useNavigate();
  const getPageRoute = useCallback((menuItem: ProcessedMenuItem): string => {
    switch (menuItem.pageType) {
      case "react":
        return menuItem.MenuUrl;
      case "external":
        return menuItem.MenuUrl;
      case "aspx":
        return `/aspx${menuItem.MenuUrl}`;
      case "mvc":
        return `/mvc${menuItem.MenuUrl}`;
      default:
        return "/";
    }
  }, []);

  const navigateToPage = useCallback((menuItem: ProcessedMenuItem): void => {
    const url = getPageRoute(menuItem);
    navigate(url, {
      state: {
        menuItem,
        pageType: menuItem.pageType,
        title: menuItem.MenuName,
      },
    });
  }, []);

  return { getPageRoute, navigateToPage };
};
export default usePageNavigation;

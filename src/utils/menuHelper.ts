import { MenuItem, ProcessedMenuItem } from "../types/menu.type";

export const isExternalUrl = (url: string): boolean => {
 // return /^(http|https):\/\//.test(url);
 return url.startsWith('http://') || url.startsWith('https://');
} 

export const getPageType = (url: string): 'react' | 'external' | 'aspx' | 'mvc' => {    
    if (!isExternalUrl(url)) {
    return 'react';
  }

  if (url.includes('.aspx')) {
    return 'aspx';
  }

  // Check for common MVC patterns
  if (url.includes('/admin/') || url.includes('/dashboard') || url.includes('/user')) {
    return 'mvc';
  }

  return 'external';
}

export const buildMenuTree  = (items: MenuItem[]): ProcessedMenuItem[] => {

     // Sort by Position
  const sorted = [...items].sort((a, b) => a.Position - b.Position);

    // Get root items (no parent or empty ParentMenuId)
  const roots = sorted.filter(
    (item) => !item.ParentMenuId || item.ParentMenuId === ''
  );

    // Build tree recursively
  const buildTree = (parentId: string = ''): ProcessedMenuItem[] => {
    return sorted
      .filter(
        (item) =>
          (item.ParentMenuId || '') === parentId
      )
      .map((item) => ({
        ...item,
        pageType: getPageType(item.MenuUrl),
        isExternal: isExternalUrl(item.MenuUrl),
        children: buildTree(item.AppId)
      }));
  };

  return buildTree('');
}
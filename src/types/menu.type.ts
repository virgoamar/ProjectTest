


export interface MenuItem {
  MenuId: number;
  AppId: string;
  ParentMenuId: string;
  MenuUrl: string;
  MenuName: string;
  Position: number;
  MenuCondition?: string;
}

export interface ProcessedMenuItem extends MenuItem {
  children?: ProcessedMenuItem[];
  pageType: 'react' | 'external' | 'aspx' | 'mvc';
  isExternal: boolean;
  level?: number;
}

export interface PageLoaderState {
  menuItem: ProcessedMenuItem;
  url: string;
  title: string;
}
import { memo, useCallback } from "react";
import type { ProcessedMenuItem } from "../../types/menu.type";

interface SideBarItemProps {
    item: ProcessedMenuItem;
    isExpanded: boolean;
    level?: number;
    onItemClick?: (item: ProcessedMenuItem) => void;
}

const SidebarItem = memo<SideBarItemProps>(({
    item,
    isExpanded,
    onItemClick,
    level = 0
}) => {
    const hasChildren = item.children && item.children.length > 0;

    const handleClick = useCallback(() => {
        onItemClick?.(item);
    }, [item, onItemClick]);

  return (
    <li className="relative">
      <button
        className={`w-full text-left px-4 py-3 flex items-center gap-3 hover:bg-white/10 transition-colors border-l-4 ${
          item.isExternal ? 'italic' : ''
        } border-l-transparent hover:border-l-yellow-300`}
        onClick={handleClick}
        style={{ paddingLeft: `${16 + level * 16}px` }}
        title={`${item.MenuName} ${item.isExternal ? '(External)' : ''}`}
      >
        <span className="flex-shrink-0 text-lg min-w-[20px]">
          {item.isExternal ? (
            <span>⟳</span>
          ) : (
            <span>⚛</span>
          )}
        </span>
        <span className="flex-1 truncate">{item?.MenuName}</span>
        {hasChildren && (
          <span className={`text-xs transition-transform ${isExpanded ? 'rotate-90' : ''}`}>
            ▶
          </span>
        )}
      </button>

      {hasChildren && isExpanded && item.children && (
        <ul className="bg-black/20">
          {item.children.map((child) => (
            <SidebarItem
              key={child.MenuId}
              item={child}
              isExpanded={false}
              onItemClick={onItemClick}
              level={(level || 0) + 1}
            />
          ))}
        </ul>
      )}
    </li>
  );
});

SidebarItem.displayName = 'SidebarItem';

export default SidebarItem;
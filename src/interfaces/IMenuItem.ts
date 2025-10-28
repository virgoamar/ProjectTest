interface IMenuItem {
    MenuId: number;
    MenuName: string;
    MenuUrl: string;
    Position: number;
    AppId: string;
    ParentMenuId: string;
    MenuCondition: string;
}

export default IMenuItem;
import React from "react";
import { type ColorName } from "../../utils/colors";
interface ListItemProps {
    onClick?: () => void;
    avatarChar?: string;
    children: React.ReactNode;
    className?: string;
    rightElement?: React.ReactNode;
    selected?: boolean;
    disabled?: boolean;
    roundAvatar?: boolean;
    accent?: boolean;
    variant?: ColorName;
}
declare const ListItem: React.FC<ListItemProps>;
export default ListItem;

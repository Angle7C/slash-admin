import { useEffect } from "react";
import { useTabManager } from "@/store/tabStore";

/**
 * 用于页面组件添加页签的hook
 * @param title 页签标题
 * @param icon 页签图标（可选）
 */
export function useTab(title: string, icon?: string) {
	const { handleAddTab } = useTabManager();

	useEffect(() => {
		handleAddTab(title, icon);
	}, [title, icon, handleAddTab]);
}

import { useMemo } from "react";
import { useLocation, useNavigate } from "react-router";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { StorageEnum } from "#/enum";

export type TabItem = {
	key: string;
	title: string;
	path: string;
	icon?: string;
	closable?: boolean;
};

type TabStore = {
	tabs: TabItem[];
	activeKey: string;
	actions: {
		addTab: (tab: Omit<TabItem, "key">) => void;
		removeTab: (key: string) => void;
		setActiveKey: (key: string) => void;
		clearTabs: () => void;
		updateTabTitle: (key: string, title: string) => void;
	};
};

// 工作台默认配置
const DEFAULT_WORKBENCH_TAB: TabItem = {
	key: "/workbench",
	title: "工作台",
	path: "/workbench",
	closable: false,
};

const useTabStore = create<TabStore>()(
	persist(
		(set, get) => ({
			// 默认包含工作台标签页
			tabs: [DEFAULT_WORKBENCH_TAB],
			// 默认激活工作台标签页
			activeKey: DEFAULT_WORKBENCH_TAB.key,
			actions: {
				addTab: (tab) => {
					const { tabs } = get();
					const existingTab = tabs.find((item) => item.path === tab.path);

					if (!existingTab) {
						// 确保工作台标签页不可关闭
						const isWorkbench = tab.path === "/workbench";
						console.log("isWorkbench", isWorkbench);
						const newTab: TabItem = {
							...tab,
							key: tab.path,
							closable: isWorkbench ? false : (tab.closable ?? true),
						};
						set({
							tabs: [...tabs, newTab],
							activeKey: newTab.key,
						});
					} else {
						set({ activeKey: existingTab.key });
					}
				},
				removeTab: (key) => {
					const { tabs, activeKey } = get();
					// 移除指定key的标签页，但保留不可关闭的标签页
					const newTabs = tabs.filter((tab) => tab.key !== key || tab.closable === false);

					// 如果尝试删除不可关闭的标签页，直接返回
					if (tabs.length === newTabs.length) {
						return;
					}

					let newActiveKey = activeKey;
					if (activeKey === key) {
						const removedIndex = tabs.findIndex((tab) => tab.key === key);
						newActiveKey = newTabs[Math.min(removedIndex, newTabs.length - 1)].key;
					}

					set({ tabs: newTabs, activeKey: newActiveKey });
				},
				setActiveKey: (key) => set({ activeKey: key }),
				clearTabs: () => {
					// 保留不可关闭的标签页
					const { tabs } = get();
					const unclosableTabs = tabs.filter((tab) => tab.closable === false);
					set({
						tabs: unclosableTabs.length > 0 ? unclosableTabs : [DEFAULT_WORKBENCH_TAB],
						activeKey: unclosableTabs[0]?.key || DEFAULT_WORKBENCH_TAB.key,
					});
				},
				updateTabTitle: (key, title) => {
					const { tabs } = get();
					const newTabs = tabs.map((tab) => (tab.key === key ? { ...tab, title } : tab));
					set({ tabs: newTabs });
				},
			},
		}),
		{
			name: StorageEnum.Tabs, // name of the item in the storage (must be unique)
			storage: createJSONStorage(() => localStorage), // (optional) by default, 'localStorage' is used
			partialize: (state) => ({ tabs: state.tabs, activeKey: state.activeKey }),
		},
	),
);

export const useTabs = () => useTabStore((state) => state.tabs);
export const useActiveKey = () => useTabStore((state) => state.activeKey);
export const useTabActions = () => useTabStore((state) => state.actions);

export const useTabManager = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const tabs = useTabs();
	const activeKey = useActiveKey();
	const { addTab, setActiveKey, removeTab } = useTabActions();

	// 根据当前路由添加页签
	const handleAddTab = useMemo(() => {
		return (title: string, icon?: string) => {
			addTab({
				title,
				path: location.pathname,
				icon,
			});
		};
	}, [location.pathname, addTab]);

	// 切换页签
	const handleTabChange = (key: string) => {
		setActiveKey(key);
		const tab = tabs.find((item) => item.key === key);
		if (tab) {
			navigate(tab.path);
		}
	};

	// 关闭页签
	const handleTabClose = (key: string) => {
		removeTab(key);
		const { activeKey: newActiveKey, tabs: newTabs } = useTabStore.getState();
		const tab = newTabs.find((item) => item.key === newActiveKey);
		if (tab && tab.path !== location.pathname) {
			navigate(tab.path);
		}
	};

	return {
		tabs,
		activeKey,
		handleAddTab,
		handleTabChange,
		handleTabClose,
	};
};

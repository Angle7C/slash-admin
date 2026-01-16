import { lazy, ReactNode } from "react";
import { useTab } from "@/hooks/useTab";

const Pages = import.meta.glob("/src/pages/**/*.tsx");
const lazyComponentCache = new Map<string, React.LazyExoticComponent<any>>();

// 路由路径到标题的映射
const routeTitleMap: Record<string, string> = {
	"/pages/dashboard/workbench": "工作台",
	"/pages/dashboard/analysis": "分析",
	"/pages/components/animate": "动画",
	"/pages/components/scroll": "滚动",
	"/pages/components/icon": "图标",
	"/pages/components/upload": "上传",
	"/pages/components/chart": "图表",
	"/pages/components/toast": "提示",
	"/pages/functions/clipboard": "剪贴板",
	"/pages/functions/token-expired": "令牌过期",
	"/pages/management/user/profile": "个人资料",
	"/pages/management/user/account": "账户设置",
	"/pages/management/system/permission": "权限管理",
	"/pages/management/system/role": "角色管理",
	"/pages/management/system/user": "用户管理",
	"/pages/management/system/user/detail": "用户详情",
	"/pages/sys/error/Page403": "403",
	"/pages/sys/error/Page404": "404",
	"/pages/sys/error/Page500": "500",
	"/pages/menu-level/menu-level-1a": "菜单1A",
	"/pages/menu-level/menu-level-1b/menu-level-2a": "菜单2A",
	"/pages/menu-level/menu-level-1b/menu-level-2b/menu-level-3a": "菜单3A",
	"/pages/menu-level/menu-level-1b/menu-level-2b/menu-level-3b": "菜单3B",
	"/pages/sys/others/link/iframe": "内嵌页面",
	"/pages/sys/others/link/external-link": "外部链接",
	"/pages/sys/others/permission": "权限测试",
	"/pages/sys/others/permission/page-test": "页面权限测试",
	"/pages/sys/others/calendar": "日历",
	"/pages/sys/others/kanban": "看板",
	"/pages/sys/others/blank": "空白页面",
};

// 从路径生成标题的函数
const generateTitleFromPath = (path: string): string => {
	// 如果有映射的标题，直接返回
	if (routeTitleMap[path]) {
		return routeTitleMap[path];
	}

	// 否则从路径中提取标题
	const pathParts = path.split("/");
	let title = pathParts[pathParts.length - 1];

	// 移除文件扩展名
	title = title.replace(".tsx", "");

	// 移除index
	title = title.replace("index", "");

	// 替换连字符和下划线为空格
	title = title.replace(/[-_]/g, " ");

	// 首字母大写
	title = title.replace(/\b\w/g, (l) => l.toUpperCase());

	// 如果标题为空，使用路径最后一部分
	if (!title) {
		title = pathParts[pathParts.length - 2] || "页面";
	}

	return title;
};

// 包装组件，用于添加页签支持
const withTabSupport = (Component: React.ComponentType<any>, path: string) => {
	return (props: any) => {
		// 生成标题
		const title = generateTitleFromPath(path);
		// 添加页签
		useTab(title);
		return <Component {...props} />;
	};
};

export const loadComponentFromPath = (path: string) => {
	const pathArr = path.split("/");
	pathArr.unshift("/src");

	if (!pathArr.includes(".tsx")) {
		return pathArr.push("index.tsx");
	}
	return Pages[pathArr.join("/")];
};

export const Component = (path = "", props?: any): ReactNode => {
	if (!path) return null;

	let importFn = Pages[`/src${path}.tsx`];
	if (!importFn) importFn = Pages[`/src${path}/index.tsx`];
	if (!importFn) {
		console.warn("Component not found for path:", path);
		return null;
	}

	let Element = lazyComponentCache.get(path);
	if (!Element) {
		// 动态导入组件
		const LazyComponent = lazy(importFn as any);
		// 添加页签支持
		const ComponentWithTab = withTabSupport(LazyComponent, path);
		// 缓存组件
		Element = lazy(() => Promise.resolve({ default: ComponentWithTab }));
		lazyComponentCache.set(path, Element);
	}
	return <Element {...props} />;
};

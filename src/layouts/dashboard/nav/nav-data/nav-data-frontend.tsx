import { Icon } from "@/components/icon";
import type { NavProps } from "@/components/nav";
import { Badge } from "@/ui/badge";

export const frontendNavData: NavProps["data"] = [
	{
		name: "仪表盘",
		items: [
			{
				title: "工作台",
				path: "/workbench",
				icon: <Icon icon="local:ic-workbench" size="24" />,
			},
			{
				title: "分析",
				path: "/analysis",
				icon: <Icon icon="local:ic-analysis" size="24" />,
			},
		],
	},
	{
		name: "页面",
		items: [
			// management
			{
				title: "管理",
				path: "/management",
				icon: <Icon icon="local:ic-management" size="24" />,
				children: [
					{
						title: "用户",
						path: "/management/user",
						children: [
							{
								title: "个人资料",
								path: "/management/user/profile",
							},
							{
								title: "账号",
								path: "/management/user/account",
							},
						],
					},
					{
						title: "系统",
						path: "/management/system",
						children: [
							{
								title: "权限",
								path: "/management/system/permission",
							},
							{
								title: "角色",
								path: "/management/system/role",
							},
							{
								title: "用户管理",
								path: "/management/system/user",
							},
						],
					},
				],
			},
			// menulevel
			{
				title: "菜单层级",
				path: "/menu_level",
				icon: <Icon icon="local:ic-menulevel" size="24" />,
				children: [
					{
						title: "菜单层级 1a",
						path: "/menu_level/1a",
					},
					{
						title: "菜单层级 1b",
						path: "/menu_level/1b",
						children: [
							{
								title: "菜单层级 1b-2a",
								path: "/menu_level/1b/2a",
							},
							{
								title: "菜单层级 1b-2b",
								path: "/menu_level/1b/2b",
								children: [
									{
										title: "菜单层级 1b-2b-3a",
										path: "/menu_level/1b/2b/3a",
									},
									{
										title: "菜单层级 1b-2b-3b",
										path: "/menu_level/1b/2b/3b",
									},
								],
							},
						],
					},
				],
			},
			// errors
			{
				title: "错误页面",
				path: "/error",
				icon: <Icon icon="bxs:error-alt" size="24" />,
				children: [
					{
						title: "403 禁止访问",
						path: "/error/403",
					},
					{
						title: "404 页面不存在",
						path: "/error/404",
					},
					{
						title: "500 服务器错误",
						path: "/error/500",
					},
				],
			},
		],
	},
	{
		name: "UI",
		items: [
			// components
			{
				title: "组件",
				path: "/components",
				icon: <Icon icon="solar:widget-5-bold-duotone" size="24" />,
				caption: "自定义 UI 组件",
				children: [
					{
						title: "图标",
						path: "/components/icon",
					},
					{
						title: "动画",
						path: "/components/animate",
					},
					{
						title: "滚动",
						path: "/components/scroll",
					},
					{
						title: "上传",
						path: "/components/upload",
					},
					{
						title: "图表",
						path: "/components/chart",
					},
					{
						title: "提示",
						path: "/components/toast",
					},
				],
			},
			// functions
			{
				title: "功能",
				path: "/functions",
				icon: <Icon icon="solar:plain-2-bold-duotone" size="24" />,
				children: [
					{
						title: "剪贴板",
						path: "/functions/clipboard",
					},
					{
						title: "令牌过期",
						path: "/functions/token_expired",
					},
				],
			},
		],
	},
	{
		name: "其他",
		items: [
			{
				title: "权限",
				path: "/permission",
				icon: <Icon icon="mingcute:safe-lock-fill" size="24" />,
			},
			{
				title: "权限页面测试",
				path: "/permission/page-test",
				icon: <Icon icon="mingcute:safe-lock-fill" size="24" />,
				auth: ["permission:read"],
				hidden: true,
			},
			{
				title: "日历",
				path: "/calendar",
				icon: <Icon icon="solar:calendar-bold-duotone" size="24" />,
				info: <Badge variant="warning">+12</Badge>,
			},
			{
				title: "看板",
				path: "/kanban",
				icon: <Icon icon="solar:clipboard-bold-duotone" size="24" />,
			},
			{
				title: "禁用项",
				path: "/disabled",
				icon: <Icon icon="local:ic-disabled" size="24" />,
				disabled: true,
			},
			{
				title: "标签",
				path: "#label",
				icon: <Icon icon="local:ic-label" size="24" />,
				info: (
					<Badge variant="info">
						<Icon icon="solar:bell-bing-bold-duotone" size={14} />
						New
					</Badge>
				),
			},
			{
				title: "链接",
				path: "/link",
				icon: <Icon icon="local:ic-external" size="24" />,
				children: [
					{
						title: "外部链接",
						path: "/link/external-link",
					},
					{
						title: "iframe",
						path: "/link/iframe",
					},
				],
			},
			{
				title: "空白页",
				path: "/blank",
				icon: <Icon icon="local:ic-blank" size="24" />,
			},
		],
	},
];

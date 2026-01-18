// import { USER_LIST } from "@/_mock/assets";

import { Table,  } from "antd";
import type { ColumnsType } from "antd/es/table";
import { BasicStatus } from "#/enum";
import { Icon } from "@/components/icon";
import { usePathname, useRouter } from "@/routes/hooks";
import { Badge } from "@/ui/badge";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import userService, { PageReq } from "@/api/services/userService";
import { useState, useEffect } from "react";
import { Page, } from "@/api/model/base";
import { UserRef } from "@/api/model/system";

export default function UserPage() {
	const { push } = useRouter();
	const pathname = usePathname();

	// 状态管理
	const [users, setUsers] = useState<UserRef[]>([]);
	const [loading, setLoading] = useState<boolean>(false);
	const [pagination, setPagination] = useState({
		total: 0,
		current: 1,
		pageSize: 10,
	});
	const [searchParams] = useState<PageReq>({});

	// 移除新增用户模态框相关状态，改为跳转到编辑页面创建用户

	// 获取用户列表
	const fetchUsers = async () => {
		setLoading(true);
		try {
			const pageReq: Page<PageReq> = {
				page: pagination.current,
				pageSize: pagination.pageSize,
				query: searchParams,
			};
			const response = await userService.page(pageReq);
			// 处理分页响应
			setUsers(response?.rows || []);
			// 更新分页信息
			setPagination(prev => ({
				...prev,
				total: response?.totalRowCount || 0,
			}));
		} catch (error) {
			console.error("Failed to fetch users:", error);
			setUsers([]); // 发生错误时确保users是数组
		} finally {
			setLoading(false);
		}
	};

	// 组件挂载时获取用户列表
	useEffect(() => {
		fetchUsers();
	}, [pagination.current, pagination.pageSize, searchParams]);

	// 打开创建用户页面
	const showCreateModal = () => {
		// 跳转到编辑页面，不带id参数表示创建新用户
		push("/management/system/user/edit");
	};

	// 删除用户
	const handleDelete = async (id: string|undefined) => {
		if(typeof id !== "string") {
			return;
		}

		try {
			await userService.deleteById([id]);
			fetchUsers(); // 刷新用户列表
		} catch (error) {
			console.error("Failed to delete user:", error);
		}
	};

	// 移除分配角色相关函数，后续将集成到编辑页面中

	const columns: ColumnsType<UserRef> = [
		{
			title: "姓名",
			dataIndex: "name",
			width: 300,
			render: (_, record) => {
				return (
					<div className="flex">
							{record.name}
						</div>
					);
				},
			},
			{
				title: "状态",
				dataIndex: "status",
				align: "center",
				width: 120,
				render: (status) => (
					<Badge variant={status === BasicStatus.DISABLE ? "error" : "success"}>
						{status === BasicStatus.DISABLE ? "禁用" : "启用"}
					</Badge>
				),
			},
			{
				title: "操作",
				key: "operation",
				align: "center",
				width: 150,
				render: (_, record) => (
					<div className="flex w-full justify-center text-gray-500">
						<Button
							variant="ghost"
							size="icon"
							onClick={() => {
								push(`${pathname}/${record.id}`);
							}}
						>
							<Icon icon="mdi:card-account-details" size={18} />
						</Button>
						<Button variant="ghost" size="icon" onClick={() => push(`${pathname}/edit?id=${record.id}`)}>
							<Icon icon="solar:pen-bold-duotone" size={18} />
						</Button>
						<Button variant="ghost" size="icon" onClick={() => handleDelete(record.id)}>
							<Icon icon="mingcute:delete-2-fill" size={18} className="text-error!" />
						</Button>
					</div>
				),
			},
	];

	// 处理分页变化
	const handlePaginationChange = (page: number, pageSize: number) => {
		setPagination(prev => ({
			...prev,
			current: page,
			pageSize,
		}));
	};

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<div>用户列表</div>
					<Button onClick={showCreateModal}>新增</Button>
				</div>
			</CardHeader>
			<CardContent>
				<Table
					rowKey="id"
					size="small"
					scroll={{ x: "max-content" }}
					loading={loading}
					pagination={{
						total: pagination.total,
						current: pagination.current,
						pageSize: pagination.pageSize,
						onChange: handlePaginationChange,
					}}
					columns={columns}
					dataSource={users}
				/>
			</CardContent>
		</Card>
	);
}

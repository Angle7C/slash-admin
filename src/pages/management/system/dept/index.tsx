import { Table, Form } from "antd";
import type { ColumnsType } from "antd/es/table";
import { BasicStatus } from "#/enum";
import { Icon } from "@/components/icon";
import { usePathname, useRouter } from "@/routes/hooks";
import { Badge } from "@/ui/badge";
import { Card, CardContent, CardHeader } from "@/ui/card";
import { page, deleteDept, DeptReq } from "@/api/services/deptService";
import { useState } from "react";
import { Dept } from "@/api/model/system";
import SearchForm from "./components/SearchForm";
import { Button } from "@/ui/button";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";

export default function DeptPage() {
	const { push } = useRouter();
	const pathname = usePathname();

	// 状态管理
	const [depts, setDepts] = useState<Dept[]>([]);
	const [pagination, setPagination] = useState({
		total: 0,
		current: 1,
		pageSize: 10,
	});
	const [form] = Form.useForm<DeptReq>();

	// 获取搜索参数
	const getSearchParams = () => {
		return {
			page: pagination.current,
			pageSize: pagination.pageSize,
			query: form.getFieldsValue(),
		};
	};

	// 使用useQuery获取部门列表
	const { refetch: fetchDepts, isPending: isLoading } = useQuery({
		queryKey: ["deptList", pagination.current, pagination.pageSize, form.getFieldsValue()],
		queryFn: async () => {
			const response = await page(getSearchParams());
			setDepts(response?.rows || []);
			setPagination(prev => ({
				...prev,
				total: response?.totalRowCount || 0,
			}));
			return response?.rows || [];
		},
	});

	// 搜索
	const handleSearch = () => {
		
		// 搜索时重置页码到第一页
		setPagination(prev => ({
			...prev,
			current: 1,
		}));
		fetchDepts();
	};

	// 重置
	const handleReset = () => {
		form.resetFields();
		// 重置时重置页码到第一页
		setPagination(prev => ({
			...prev,
			current: 1,
		}));
		fetchDepts();
	};



	// 打开创建部门页面
	const showCreateModal = () => {
		push(`${pathname}/edit`);
	};

	// 使用useMutation删除部门
	const { mutate: deleteDeptMutate, isPending: isDeleting } = useMutation({
		mutationFn: deleteDept,
		onSuccess: () => {
			toast.success("部门删除成功");
			fetchDepts();
		},
		onError: () => {
			toast.error("部门删除失败");
		},
	});

	// 删除部门
	const handleDelete = (id: string|undefined) => {
		if(typeof id !== "string") {
			return;
		}
		deleteDeptMutate([id]);
	};

	const columns: ColumnsType<Dept> = [
		{
			title: "部门编码",
			dataIndex: "code",
			width: 200,
		},
		{
			title: "部门名称",
			dataIndex: "name",
			width: 200,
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
					<Button variant="ghost" size="icon" onClick={() => push(`${pathname}/edit?id=${record.id}`)}>
						<Icon icon="solar:pen-bold-duotone" size={18} />
					</Button>
					<Button 
						variant="ghost" 
						size="icon" 
						onClick={() => handleDelete(record.id)}
						disabled={isDeleting}
					>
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
				{/* <div className="text-lg font-medium">部门列表</div> */}
					<SearchForm
					form={form}
					onSearch={handleSearch}
					onReset={handleReset}
				/>
			</CardHeader>
			<CardContent>
				{/* 搜索表单 */}
				
				
				{/* 工具条 */}
				<div className="flex justify-between items-center mb-4">
					<Button onClick={showCreateModal}>新增</Button>
				</div>
				
				<Table
					rowKey="id"
					size="small"
					scroll={{ x: "max-content" }}
					loading={isLoading}
					pagination={{
						total: pagination.total,
						current: pagination.current,
						pageSize: pagination.pageSize,
						onChange: handlePaginationChange,
					}}
					columns={columns}
					dataSource={depts}
				/>
			</CardContent>
		</Card>
	);
}
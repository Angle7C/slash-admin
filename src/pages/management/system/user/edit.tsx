import {  Form, Input,  Switch } from "antd";
import { BasicStatus } from "#/enum";
import {  useRouter} from "@/routes/hooks";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import userService, { UserInput } from "@/api/services/userService";
import { useEffect } from "react";

import { useSearchParams } from "react-router";
import DeptTreeSelect from "@/components/DeptTreeSelect";

export default function UserEditPage() {
	const [searchParams] = useSearchParams();
	const { push } = useRouter();

	// 获取id参数
	const id = searchParams.get('id');

	// 状态管理
	const [form] = Form.useForm<UserInput>();

	// 判断是否为创建新用户
	const isCreateMode = !id;

	// 获取用户详情
	const fetchUserDetail = async () => {
		if (!id) return;

		try {
			const response = await userService.findById(id);
												form.setFieldsValue({
				name: response.name,
				code: response.code,
				status: response.status,
				deptId: response.dept?.id,
			});
		} catch (error) {
			console.error("Failed to fetch user detail:", error);
		}
	};

	// 组件挂载时获取用户详情
	useEffect(() => {
		fetchUserDetail();
	}, [id]);

	// 关闭页面
	const handleCancel = () => {
		push("/management/system/user");
	};

	// 提交表单
	const handleOk = async () => {
		try {
			const values = await form.validateFields();
			if (isCreateMode) {
				// 创建用户
				await userService.save(values);
				push("/management/system/user");
			} else if (id) {
				// 编辑用户
				await userService.update({ ...values, id });
				push("/management/system/user");
			}
		} catch (error) {
			console.error("Failed to save user:", error);
		}
	};

	return (
		<Card>
			<CardHeader>
				<div className="flex items-center justify-between">
					<div>{isCreateMode ? "创建用户" : "编辑用户"}</div>
					<Button variant="ghost" onClick={handleCancel}>返回</Button>
				</div>
			</CardHeader>
			
			<CardContent>
				<Form
						form={form}
						layout="vertical"
						initialValues={{
							status: BasicStatus.ENABLE,
						}}
					>
					<Form.Item
						name="name"
						label="姓名"
						rules={[{ required: true, message: "请输入姓名！" }]}
					>
						<Input placeholder="请输入姓名" />
					</Form.Item>

					<Form.Item
						name="code"
						label="工号"
						rules={[{ required: true, message: "请输入工号！" }]}
					>
						<Input placeholder="请输入工号" />
					</Form.Item>

					<Form.Item
						name="deptId"
						label="部门"
					>
						<DeptTreeSelect
							placeholder="请选择部门"
							rootNodeDisabled={true}
						/>
					</Form.Item>

					{isCreateMode && (
						<Form.Item
							name="password"
							label="密码"
							rules={[{ required: true, message: "请输入密码！" }]}
						>
							<Input.Password placeholder="请输入密码" />
						</Form.Item>
					)}

					<Form.Item
						name="status"
						label="状态"
						valuePropName="checked"
						getValueFromEvent={(checked) => checked ? BasicStatus.ENABLE : BasicStatus.DISABLE}
					>
						<Switch checkedChildren="启用" unCheckedChildren="禁用" />
					</Form.Item>

					<div className="flex justify-end gap-2 mt-4">
						<Button variant="ghost" onClick={handleCancel}>取消</Button>
						<Button onClick={handleOk}>保存</Button>
					</div>
				</Form>
			</CardContent>
		</Card>
	);
}
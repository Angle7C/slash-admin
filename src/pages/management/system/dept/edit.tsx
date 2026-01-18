import { Form, Input, Switch } from "antd";
import { BasicStatus } from "#/enum";
import { useRouter } from "@/routes/hooks";
import { Button } from "@/ui/button";
import { Card, CardContent, CardHeader } from "@/ui/card";
import {
  update,
  save,
  detail,
  DeptInput,
} from "@/api/services/deptService";
import { useSearchParams } from "react-router";
import { useMutation, useQuery } from "@tanstack/react-query";
import { toast } from "sonner";
import DeptTreeSelect from "@/components/DeptTreeSelect";

export default function DeptEditPage() {
  const [searchParams] = useSearchParams();
  const { push } = useRouter();

  // 获取id参数
  const id = searchParams.get("id");

  // 状态管理
  const [form] = Form.useForm<DeptInput>();
  
  // 判断是否为创建新部门
  const isCreateMode = !id;

  // 获取部门详情
  // const { data: deptDetail, isLoading: isLoadingDetail } = 
  useQuery({
    queryKey: ["deptDetail", id],
    queryFn: async () => {
    let response=  await detail(id as string);
       form.setFieldsValue({
          code: response.code,
          name: response.name,
          status: response.status,
          parentId: response.parent?.id,
        });
        return response;
    },
    enabled: !isCreateMode && typeof id === "string",
  });

  // 保存部门
  const { mutate: saveDept } = useMutation({
    mutationFn: save,
    onSuccess: () => {
      toast.success("部门创建成功");
      push("/management/system/dept");
    },
    onError: () => {
      toast.error("部门创建失败");
    },
  });

  // 更新部门
  const { mutate: updateDept } = useMutation({
    mutationFn: (data: { deptData: DeptInput; id: string }) =>
      update(data.deptData, data.id),
    onSuccess: () => {
      toast.success("部门更新成功");
      push("/management/system/dept");
    },
    onError: () => {
      toast.error("部门更新失败");
    },
  });

  // 关闭页面
  const handleCancel = () => {
    push("/management/system/dept");
  };

  // 提交表单
  const handleOk = async () => {
    try {
      const values = await form.validateFields();
      if (isCreateMode) {
        // 创建部门
        saveDept(values);
      } else if (id) {
        // 编辑部门
        updateDept({ deptData: values, id });
      }
    } catch (error) {
      toast.error("表单验证失败");
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>{isCreateMode ? "创建部门" : "编辑部门"}</div>
          <Button variant="ghost" onClick={handleCancel}>
            返回
          </Button>
        </div>
      </CardHeader>

      <CardContent>
        <Form<DeptInput>
          form={form}
          layout="vertical"
          initialValues={{
            status: BasicStatus.ENABLE,
            parentId: undefined,
          }}
        >
          <Form.Item
            name="code"
            label="部门编码"
            rules={[{ required: true, message: "请输入部门编码！" }]}
          >
            <Input placeholder="请输入部门编码" />
          </Form.Item>

          <Form.Item
            name="name"
            label="部门名称"
            rules={[{ required: true, message: "请输入部门名称！" }]}
          >
            <Input placeholder="请输入部门名称" />
          </Form.Item>

          <Form.Item name="parentId" label="上级部门">
            <DeptTreeSelect
              placeholder="请选择上级部门"
              value={form.getFieldValue("parentId")}
              rootNodeDisabled={false}
            />
          </Form.Item>

          <Form.Item
            name="status"
            label="状态"
            valuePropName="checked"
            getValueFromEvent={(checked) =>
              checked ? BasicStatus.ENABLE : BasicStatus.DISABLE
            }
          >
            <Switch checkedChildren="启用" unCheckedChildren="禁用" />
          </Form.Item>

          <div className="flex justify-end gap-2 mt-4">
            <Button variant="ghost" onClick={handleCancel}>
              取消
            </Button>
            <Button
              type="submit"
              onClick={handleOk}
              // loading={isSaving || isUpdating}
            >
              保存
            </Button>
          </div>
        </Form>
      </CardContent>
    </Card>
  );
}

import { Form, FormInstance, Input, Select } from "antd";
import { Button } from "@/ui/button";
import { BasicStatus } from "#/enum";
import { DeptReq } from "@/api/services/deptService";

interface SearchFormProps {
  onSearch: () => void;
  onReset: () => void;
  form: FormInstance<DeptReq>;
}

export default function SearchForm({ onSearch, onReset, form }: SearchFormProps) {
  return (
    <Form<DeptReq>
      form={form}
      layout="inline"
      onFinish={onSearch}
      style={{ marginBottom: 16 }}
    >
      <Form.Item name="code" label="部门编码">
        <Input placeholder="请输入部门编码" style={{ width: 150 }} />
      </Form.Item>
      <Form.Item name="name" label="部门名称">
        <Input placeholder="请输入部门名称" style={{ width: 150 }} />
      </Form.Item>
      <Form.Item name="status" label="状态">
        <Select
          placeholder="请选择状态"
          style={{ width: 120 }}
          options={[
            { value: BasicStatus.ENABLE, label: "启用" },
            { value: BasicStatus.DISABLE, label: "禁用" },
          ]}
        />
      </Form.Item>
      <Form.Item>
        <Button  type="submit">搜索</Button>
      </Form.Item>
      <Form.Item>
        <Button onClick={onReset}>重置</Button>
      </Form.Item>
    </Form>
  );
}
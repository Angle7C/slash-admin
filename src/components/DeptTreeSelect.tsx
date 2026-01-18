import { TreeSelect } from "antd";
import { useState, useEffect } from "react";
import { getChildren } from "@/api/services/deptService";
import { toast } from "sonner";

interface TreeDataNode {
  value?: string;
  label?: string;
  children?: TreeDataNode[];
  isLeaf?: boolean;
  disabled?: boolean;
}

interface DeptTreeSelectProps {
  value?: string;
  onChange?: (value: string | undefined) => void;
  placeholder?: string;
  style?: React.CSSProperties;
  disabled?: boolean;
  rootNodeDisabled?: boolean;
}

export default function DeptTreeSelect({
  value,
  onChange,
  placeholder = "请选择部门",
  style,
  disabled = false,
  rootNodeDisabled = false,
}: DeptTreeSelectProps) {
  const [treeData, setTreeData] = useState<TreeDataNode[]>([
    {
      value: '0',
      label: "顶级部门",
      children: [],
      disabled: rootNodeDisabled,
    },
  ]);
  value = value===null||value===undefined ? '0' : value;
  
  // 检查节点是否已在树中
  const isNodeInTree = (nodes: TreeDataNode[], targetValue: string): boolean => {
    for (const node of nodes) {
      if (node.value === targetValue) {
        return true;
      }
      if (node.children && node.children.length > 0) {
        if (isNodeInTree(node.children, targetValue)) {
          return true;
        }
      }
    }
    return false;
  };

  // 递归加载所有父部门，直到找到目标节点或根节点
  const loadParentNodes = async (targetValue: string) => {
    // 如果目标值是根节点或已在树中，不需要加载
    if (targetValue === '0' || isNodeInTree(treeData, targetValue)) {
      return;
    }

    try {
      // 先加载根节点的子部门
      await loadChildNodes('0');
      
      // 检查目标节点是否已加载
      if (isNodeInTree(treeData, targetValue)) {
        return;
      }
    } catch (error) {
      toast.error("加载部门树失败");
    }
  };

  // 加载指定节点的子部门
  const loadChildNodes = async (parentValue: string) => {
    try {
      const isRoot = parentValue === '0';
      const childrenDepts = await getChildren(isRoot ? undefined : parentValue);
      
      // 确保 childrenDepts 是数组
      const deptsArray = Array.isArray(childrenDepts) ? childrenDepts : [];
      
      const formattedChildren: TreeDataNode[] = deptsArray.map((dept) => ({
        value: dept.id || '',
        label: dept.name || '',
        children: [],
        isLeaf: !dept.children || dept.children.length === 0,
        disabled: false,
      }));
      
      // 更新树数据
      setTreeData((prevData) => {
        const updateTree = (nodes: TreeDataNode[]): TreeDataNode[] => {
          return nodes.map((node) => {
            if (
              node.value === parentValue ||
              (parentValue === undefined && node.value === undefined)
            ) {
              return {
                ...node,
                children: formattedChildren,
                isLeaf: formattedChildren.length === 0,
              };
            }
            if (node.children) {
              return {
                ...node,
                children: updateTree(node.children),
              };
            }
            return node;
          });
        };
        return updateTree(prevData);
      });
    } catch (error) {
      toast.error("加载子部门失败");
    }
  };

  // 动态加载子部门
  const onLoadData = async (treeNode: any) => {
    await loadChildNodes(treeNode.props.value);
  };

  // 当value变化时，确保对应的部门节点已加载
  useEffect(() => {
    if (value && value !== '0') {
      loadParentNodes(value);
    }
  }, [value]);

  return (
    <TreeSelect
      style={{ width: "100%", ...style }}
      placeholder={placeholder}
      treeData={treeData}
      loadData={onLoadData}
      allowClear
      value={value}
      onChange={onChange}
      disabled={disabled}
      fieldNames={{
        value: "value",
        label: "label",
        children: "children",
      }}
    />
  );
}
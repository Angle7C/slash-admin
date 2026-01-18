import type { BaseEntity } from './base';



/**
 * 用户实体接口
 */
export interface User extends BaseEntity {
  /** 用户名称 */
  name?: string;
  /** 用户编码 */
  code?: string;
  /** 密码 */
  password?: string;
  /** 用户状态 0 禁用 1 正常 */
  status?: number;
 

}
export interface UserRef extends User {
   /** 关联角色列表 */
    roles?: Role[];
  /** 关联部门 */
  dept?: Dept;
}


/**
 * 角色实体接口
 */
export interface Role extends BaseEntity {
  /** 角色编码 */
  code?: string;
  /** 角色名称 */
  name?: string;
  /** 角色类型 */
  type?: string;
  /** 角色状态 0 禁用 1 正常 */
  status?: number;
  /** 关联用户列表 */

}
export interface RoleRef extends Role {
  users?: User[];
  /** 关联菜单列表 */
  menus?: Menu[];
}



/**
 * 部门实体接口
 */
export interface Dept extends BaseEntity {
  /** 部门名称 */
  name?: string;
  /** 部门编码 */
  code?: string;
  /** 部门树路径 */
  treePath?: string;
  /** 部门状态 0 禁用 1 正常 */
  status?: number;
  /** 排序 */
  sort?: number;
  /** 父部门 */
  parent?: Dept;
  /** 子部门列表 */
    children?: Dept[];
}
export interface DeptRef extends Dept {
 
  /** 关联用户列表 */
  users?: User[];
}

/**
 * 菜单实体接口
 */
export interface Menu extends BaseEntity {
  /** 菜单编码 */
  code?: string;
  /** 菜单名称 */
  name?: string;
  /** 组件地址 */
  component?: string;
  /** 路由地址 */
  path?: string;
  /** 图标 */
  icon?: string;
  /** 类型 */
  type?: string;
  /** 权限 */
  permission?: string;
  /** 树形结构 */
  treePath?: string;
  /** 菜单状态 0 禁用 1 正常 */
  status?: number;
  /** 排序 */
  sort?: number;
  /** 父菜单 */
  parent?: Menu | null;
  /** 子菜单列表 */
  children?: Menu[];
  /** 关联角色列表 */
  roles?: Role[];
}
export interface MenuRef extends Menu {
    /** 子菜单列表 */
  children?: Menu[];
  /** 关联角色列表 */
  roles?: Role[];
}
/**
 * 字典类型实体接口
 */
export interface DictType extends BaseEntity {
  /** 字典类型编码 */
  code?: string;
  /** 字典类型名称 */
  name?: string;
 
  /** 状态 0 禁用 1 正常 */
  status?: number;
  /** 排序 */
  sort?: number;
}
export interface DictTypeRef extends DictType {
  /** 字典数据列表 */
  dictData?: DictData[];
}
/**
 * 字典数据实体接口
 */
export interface DictData extends BaseEntity {

  /** 字典值 */
  value?: string;
  /** 字典标签 */
  label?: string;
  /** 排序 */
  sort?: string;
  /** 状态 0 禁用 1 正常 */
  status?: number;
}
export interface DictDataRef extends DictData {
   /** 关联字典类型 */
  dictType?: DictType;
}


/**
 * 用户角色关联接口
 */
export interface UserRole {
  /** 用户ID */
  userId: string;
  /** 角色ID */
  roleId: string;
}

/**
 * 角色菜单关联接口
 */
export interface RoleMenu {
  /** 角色ID */
  roleId: string;
  /** 菜单ID */
  menuId: string;
}


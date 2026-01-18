

/**
 * 基础实体类
 * 包含所有实体共有的字段
 */
export interface BaseEntity {
  id?: string,
  /**
   * 创建时间
   * @format yyyy-MM-dd HH:mm:ss
   * @timezone GMT+8
   */
  createdTime?: string;
  
  /**
   * 更新时间
   * @format yyyy-MM-dd HH:mm:ss
   * @timezone GMT+8
   */
  updatedTime?: string;
  
  /**
   * 创建人名称
   */
  createdBy?: string;
  
  /**
   * 创建人ID
   */
  createdById: string;
  
  /**
   * 更新人名称
   */
  updatedBy?: string;
  
  /**
   * 更新人ID
   */
  updatedById: string;
}
/**
 * 租户实体接口
 */
export interface TenantEntity {
  /** 租户ID */
  tenantId: string;
}

export interface Page<T>{
  query: T;
  /** 分页参数 */
  page: number;
  pageSize: number;
}
export interface PageResp<T>{
  totalRowCount: number;
  totalPageCount: number;
  rows: T[];
}
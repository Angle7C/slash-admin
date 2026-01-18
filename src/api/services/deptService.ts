import apiClient from "../apiClient";
import { Page, PageResp } from "../model/base";
import { Dept, DeptRef } from "../model/system";

enum DeptApi {
    Page="/system/dept/page",
    Delete="/system/dept/delete",
    Save="/system/dept/save",
    Detail="/system/dept/detail",
    Update="/system/dept/update",
    Children="/system/dept/children",
}
export type DeptReq={
  code?:string;
  name?:string;
  status?:number;
}
export type DeptInput={
  code?:string;
  name?:string;
  parentId?:string;
  status?:number;
}
const page=(data:Page<DeptReq>)=>apiClient.post<PageResp<Dept>>({ url: DeptApi.Page, data });
const detail=(id:string)=>apiClient.get<DeptRef>({ url: DeptApi.Detail, params: { id } });
const update=(data:DeptInput,id:string)=>apiClient.post<void>({ url: DeptApi.Update, params: { id }, data });
const save=(data:DeptInput)=>apiClient.post<void>({ url: DeptApi.Save, data });
const deleteDept=(ids:string[])=>apiClient.post<void>({ url: DeptApi.Delete, data: ids  });
const getChildren=(id?:string)=>apiClient.get<Dept[]>({ url: DeptApi.Children, params: { id } });
export { page, detail, update, save, deleteDept, getChildren };

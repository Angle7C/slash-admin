import type { UserToken } from "#/entity";
import apiClient from "../apiClient";
import { Page, PageResp } from "../model/base";
import { UserRef } from "../model/system";

export interface SignInReq {
	code: string;
	password: string;
}

export interface SignUpReq extends SignInReq {
	email: string;
}
export type PageReq={
	name?:string;
	code?:string;
	status?:number;
}
export type UserInput={
	id:string,
	name?:string;
	code?:string;
	status?:number;
	password?:string;
	deptId?:string;
}
export type DispatcherRole=UserRef;
export enum UserApi {
	Login = "/system/auth/login",
	// SignUp = "/system/auth/logout",
	Logout = "/system/auth/logout",
	Refresh = "/auth/refresh",
	Save = "/system/user",
	Update = "/system/user/update",
	Page="/system/user/page",
	Delete="/system/user/delete",
	DispatcherRole="/system/user/dispatchRole",
	Detail="/system/user/detail",
}


const login = (data: SignInReq) => apiClient.post<UserToken>({ url: UserApi.Login, data });
const logout = () => apiClient.get({ url: UserApi.Logout });
const findById = (id: string) => apiClient.get<UserRef>({ url: `${UserApi.Detail}`, params: { id } });
const page = (data: Page<PageReq>) => apiClient.post<PageResp<UserRef>>({ url: UserApi.Page, data });
const save=(data:UserInput)=>apiClient.post<void>({ url: UserApi.Save, data });
const update=(data:UserInput)=>apiClient.post<void>({ url: `${UserApi.Update}`, params: { id: data.id }, data: data });
const deleteById=(data:string[])=>apiClient.post<void>({ url: UserApi.Delete,data });
const dispatchRole=(data:UserRef)=>apiClient.post<void>({ url: UserApi.DispatcherRole, data });
export default {
	login,
	// signup,
	findById,
	logout,
	page,
	save,
	update,
	deleteById,
	dispatchRole,
};

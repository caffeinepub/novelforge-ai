import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Novel {
    id: NovelId;
    title: string;
    content: string;
    author: Principal;
    summary: string;
}
export type NovelId = bigint;
export interface UserProfile {
    name: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    deleteNovel(novelId: NovelId): Promise<void>;
    getAllNovels(): Promise<Array<Novel>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getMyNovels(): Promise<Array<Novel>>;
    getNovel(novelId: NovelId): Promise<Novel | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    saveNovel(title: string, content: string, summary: string): Promise<NovelId>;
}

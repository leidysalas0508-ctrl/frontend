import { http } from "./http";
export type Departaments = {
    id: number;
    name: string;
};
export type CreateDepartamentDto = {
    id: number;
    name: string;
    
};
export type UpdateDepartamentDto = Partial<CreateDepartamentDto>;
export const departamentsApi = {
    list: () => http<Departaments[]>("/departaments"),
    create: (dto: CreateDepartamentDto) =>
        http<Departaments>("/departaments", { method: "POST", body: JSON.stringify(dto) }),
    update: (id: number, dto: UpdateDepartamentDto) =>
        http<Departaments>(`/departaments/${id}`, {
            method: "PATCH", body: JSON.stringify(dto)
        }),
    remove: (id: number) => http<void>(`/departaments/${id}`, { method: "DELETE" }),
};
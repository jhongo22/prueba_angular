import { Entidad } from "../../entidades/interfaces/entidad";

export interface Contacto {
    id?: number;
    nombre: string;
    email: string;
    identificacion: string;
    telefono?: string;
    direccion?: string;
    notas?: string;
    entidad_id: number;
    fecha_nacimiento?: string;
    entidad?: Entidad;
}

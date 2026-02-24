import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { StateEntidad } from '../interfaces/state-entidad';
import { Entidad } from '../interfaces/entidad';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class EntidadesService {
  private http = inject(HttpClient)
  url: string = environment.apiUrl;
  
  #state = signal<StateEntidad>({
    loading: true,
    entidades: []
  })

  entidades = computed(() => this.#state().entidades);
  loading = computed(() => this.#state().loading);

  constructor() {
    this.refresh();
  }

  /** Método para refrescar los datos */
  refresh(): void {
    this.#state.set({ loading: true, entidades: [] })
    this.http.get<Entidad[]>(`${this.url}entidades`).subscribe({
      next: (res) => {
        this.#state.set({
          loading: false,
          entidades: res,
        });
      },
      error: (error) => {
        console.error('Error al cargar entidades:', error);
        this.#state.update(s => ({ ...s, loading: false }));
      }
    });
  }

  save(entidad: Entidad): any {
    if (entidad.id) {
      return this.http.put<Entidad>(`${this.url}entidades/${entidad.id}`, entidad);
    } else {
      return this.http.post<Entidad>(`${this.url}entidades`, entidad);
    }
  }

  delete(id: number): any {
    return this.http.delete(`${this.url}entidades/${id}`);
  }
}

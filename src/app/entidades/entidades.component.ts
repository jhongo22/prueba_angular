import { CommonModule } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { EntidadDialogComponent } from './components/entidad-dialog.component';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { EntidadesService } from './services/entidades.service';
import { Entidad } from './interfaces/entidad';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-entidades',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    TableModule,
    ToastModule,
    ToolbarModule,
    EntidadDialogComponent,
    ConfirmDialogModule,
    RouterModule],
  templateUrl: './entidades.component.html',
  styleUrl: './entidades.component.css',
  providers: [MessageService, ConfirmationService]
})
export default class EntidadesComponent {
  public entidadesService = inject(EntidadesService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);
  
  total = computed(() => this.entidadesService.entidades().length);
  selectedEntidades: Entidad[]=[];
  
  entidad: Entidad | null = null;
  entidadDialog: boolean = false;
  
  openNew() {
    this.entidad = null;
    this.entidadDialog = true;
  }

  editEntidad(entidad: Entidad) {
    this.entidad = { ...entidad };
    this.entidadDialog = true;
  }

  deleteEntidad(entidad: Entidad) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar ' + entidad.nombre + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.entidadesService.delete(entidad.id!).subscribe(() => {
          this.entidadesService.refresh();
          this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Entidad Eliminada', life: 3000 });
        });
      }
    });
  }

  deleteSelectedEntidades() {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar las entidades seleccionadas?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.selectedEntidades.forEach(entidad => {
          this.entidadesService.delete(entidad.id!).subscribe();
        });
        setTimeout(() => {
          this.entidadesService.refresh();
          this.selectedEntidades = [];
          this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Entidades Eliminadas', life: 3000 });
        }, 500);
      }
    });
  }

  saveEntidad(entidad: Entidad) {
    this.entidadesService.save(entidad).subscribe({
      next: () => {
        this.entidadesService.refresh();
        this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Entidad Guardada', life: 3000 });
        this.entidadDialog = false;
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar la entidad', life: 3000 });
      }
    });
  }
}

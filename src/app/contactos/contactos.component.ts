import { CommonModule } from '@angular/common';
import { Component, OnInit, computed, inject } from '@angular/core';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { ToolbarModule } from 'primeng/toolbar';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ConfirmationService, MessageService } from 'primeng/api';
import { ContactoDialogComponent } from './components/contacto-dialog.component';
import { ContactosService } from './services/contactos.service';
import { EntidadesService } from '../entidades/services/entidades.service';
import { Contacto } from './interfaces/contacto';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-contactos',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    ButtonModule,
    TableModule,
    ToastModule,
    ToolbarModule,
    ContactoDialogComponent,
    ConfirmDialogModule,
    RouterModule],
  templateUrl: './contactos.component.html',
  styleUrl: './contactos.component.css',
  providers: [MessageService, ConfirmationService]
})
export default class ContactosComponent {
  public contactosService = inject(ContactosService);
  public entidadesService = inject(EntidadesService);
  private messageService = inject(MessageService);
  private confirmationService = inject(ConfirmationService);

  ngOnInit() {
    this.entidadesService.refresh();
  }
  
  total = computed(() => this.contactosService.contactos().length);
  selectedContactos: Contacto[]=[];
  
  contacto: Contacto | null = null;
  contactoDialog: boolean = false;
  
  openNew() {
    this.contacto = null;
    this.contactoDialog = true;
  }

  editContacto(contacto: Contacto) {
    this.contacto = { ...contacto };
    this.contactoDialog = true;
  }

  deleteContacto(contacto: Contacto) {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar a ' + contacto.nombre + '?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.contactosService.delete(contacto.id!).subscribe(() => {
          this.contactosService.refresh();
          this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Contacto Eliminado', life: 3000 });
        });
      }
    });
  }

  deleteSelectedContactos() {
    this.confirmationService.confirm({
      message: '¿Estás seguro de que quieres eliminar los contactos seleccionados?',
      header: 'Confirmar',
      icon: 'pi pi-exclamation-triangle',
      accept: () => {
        this.selectedContactos.forEach(contacto => {
          this.contactosService.delete(contacto.id!).subscribe();
        });
        setTimeout(() => {
          this.contactosService.refresh();
          this.selectedContactos = [];
          this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Contactos Eliminados', life: 3000 });
        }, 500);
      }
    });
  }

  saveContacto(contacto: Contacto) {
    this.contactosService.save(contacto).subscribe({
      next: () => {
        this.contactosService.refresh();
        this.messageService.add({ severity: 'success', summary: 'Exitosa', detail: 'Contacto Guardado', life: 3000 });
        this.contactoDialog = false;
      },
      error: (err: any) => {
        this.messageService.add({ severity: 'error', summary: 'Error', detail: 'No se pudo guardar el contacto', life: 3000 });
      }
    });
  }
}

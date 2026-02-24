import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { Contacto } from '../interfaces/contacto';
import { EntidadesService } from '../../entidades/services/entidades.service';

@Component({
  selector: 'app-contacto-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DialogModule, InputTextModule, ButtonModule, DropdownModule, InputTextareaModule],
  template: `
    <p-dialog [(visible)]="visible" [style]="{width: '450px'}" header="Detalles de Contacto" [modal]="true" styleClass="p-fluid" (onHide)="hideDialog()" appendTo="body">
        <ng-template pTemplate="content">
            <form [formGroup]="form">
                <div class="field">
                    <label for="nombre">Nombre</label>
                    <input type="text" pInputText id="nombre" formControlName="nombre" autofocus />
                    <small class="p-error" *ngIf="submitted && form.get('nombre')?.invalid">Nombre es obligatorio.</small>
                </div>
                <div class="field">
                    <label for="identificacion">Identificación</label>
                    <input type="text" pInputText id="identificacion" formControlName="identificacion" />
                    <small class="p-error" *ngIf="submitted && form.get('identificacion')?.invalid">Identificación es obligatoria.</small>
                </div>
                <div class="field">
                    <label for="email">Email</label>
                    <input type="text" pInputText id="email" formControlName="email" />
                    <small class="p-error" *ngIf="submitted && form.get('email')?.invalid">Email es obligatorio y debe ser válido.</small>
                </div>
                <div class="field">
                    <label for="entidad_id">Entidad</label>
                    <p-dropdown [options]="entidadesService.entidades()" formControlName="entidad_id" optionLabel="nombre" optionValue="id" placeholder="Seleccione una Entidad"></p-dropdown>
                    <small class="p-error" *ngIf="submitted && form.get('entidad_id')?.invalid">Debe seleccionar una entidad.</small>
                </div>
                <div class="field">
                    <label for="telefono">Teléfono</label>
                    <input type="text" pInputText id="telefono" formControlName="telefono" />
                </div>
                <div class="field">
                    <label for="direccion">Dirección</label>
                    <input type="text" pInputText id="direccion" formControlName="direccion" />
                </div>
                <div class="field">
                    <label for="fecha_nacimiento">Fecha de Nacimiento</label>
                    <input type="date" pInputText id="fecha_nacimiento" formControlName="fecha_nacimiento" />
                </div>
                <div class="field">
                    <label for="notas">Notas</label>
                    <textarea id="notas" pInputTextarea formControlName="notas" rows="3" cols="20" class="w-full"></textarea>
                </div>
            </form>
        </ng-template>

        <ng-template pTemplate="footer">
            <button pButton pRipple label="Cancelar" icon="pi pi-times" class="p-button-text" (click)="hideDialog()"></button>
            <button pButton pRipple label="Guardar" icon="pi pi-check" class="p-button-text" (click)="save()"></button>
        </ng-template>
    </p-dialog>
  `,
  styles: [`
    .field { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
  `]
})
export class ContactoDialogComponent implements OnInit {
  @Input() visible: boolean = false;
  @Input() contacto: Contacto | null = null;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() onSave = new EventEmitter<Contacto>();

  private fb = inject(FormBuilder);
  public entidadesService = inject(EntidadesService);
  form!: FormGroup;
  submitted: boolean = false;

  ngOnInit() {
    this.createForm();
  }

  createForm() {
    this.form = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      identificacion: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      entidad_id: [null, Validators.required],
      telefono: [''],
      direccion: [''],
      notas: [''],
      fecha_nacimiento: [null]
    });
  }

  ngOnChanges() {
    if (this.form) {
      if (this.contacto) {
        this.form.patchValue(this.contacto);
      } else {
        this.form.reset();
      }
    }
  }

  hideDialog() {
    this.visible = false;
    this.visibleChange.emit(this.visible);
    this.submitted = false;
  }

  save() {
    this.submitted = true;
    if (this.form.valid) {
      this.onSave.emit(this.form.value);
      this.hideDialog();
    }
  }
}

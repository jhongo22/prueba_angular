import { Component, Input, Output, EventEmitter, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { DialogModule } from 'primeng/dialog';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { Entidad } from '../interfaces/entidad';

@Component({
  selector: 'app-entidad-dialog',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, DialogModule, InputTextModule, ButtonModule],
  template: `
    <p-dialog [(visible)]="visible" [style]="{width: '450px'}" header="Detalles de Entidad" [modal]="true" styleClass="p-fluid" (onHide)="hideDialog()" appendTo="body">
        <ng-template pTemplate="content">
            <form [formGroup]="form">
                <div class="field">
                    <label for="nombre">Nombre</label>
                    <input type="text" pInputText id="nombre" formControlName="nombre" autofocus />
                    <small class="p-error" *ngIf="submitted && form.get('nombre')?.invalid">Nombre es obligatorio.</small>
                </div>
                <div class="field">
                    <label for="nit">NIT</label>
                    <input type="text" pInputText id="nit" formControlName="nit" />
                    <small class="p-error" *ngIf="submitted && form.get('nit')?.invalid">NIT es obligatorio.</small>
                </div>
                <div class="field">
                    <label for="email">Email</label>
                    <input type="text" pInputText id="email" formControlName="email" />
                    <small class="p-error" *ngIf="submitted && form.get('email')?.invalid">Email no es válido.</small>
                </div>
                <div class="field">
                    <label for="telefono">Teléfono</label>
                    <input type="text" pInputText id="telefono" formControlName="telefono" />
                </div>
                <div class="field">
                    <label for="direccion">Dirección</label>
                    <input type="text" pInputText id="direccion" formControlName="direccion" />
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
export class EntidadDialogComponent implements OnInit {
  @Input() visible: boolean = false;
  @Input() entidad: Entidad | null = null;
  @Output() visibleChange = new EventEmitter<boolean>();
  @Output() onSave = new EventEmitter<Entidad>();

  private fb = inject(FormBuilder);
  form!: FormGroup;
  submitted: boolean = false;

  ngOnInit() {
    this.createForm();
  }

  createForm() {
    this.form = this.fb.group({
      id: [null],
      nombre: ['', Validators.required],
      nit: ['', Validators.required],
      email: ['', [Validators.email]],
      telefono: [''],
      direccion: ['']
    });
  }

  ngOnChanges() {
    if (this.form) {
      if (this.entidad) {
        this.form.patchValue(this.entidad);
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

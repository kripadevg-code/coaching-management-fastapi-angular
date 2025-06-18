import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './material.module';

import { DialogComponent } from './dialog.component';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    DialogComponent
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    MaterialModule,
    DialogComponent
  ]
})
export class SharedModule { } 
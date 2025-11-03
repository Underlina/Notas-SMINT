import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonButtons, IonButton, IonTitle,
  IonContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
  IonFooter
} from '@ionic/angular/standalone';
import { modalController } from '@ionic/angular';

@Component({
  standalone: true,
  selector: 'app-modal-add-nota',
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonButtons, IonButton, IonTitle,
    IonContent, IonItem, IonLabel, IonInput, IonSelect, IonSelectOption,
    IonFooter
  ],
  template: `
<ion-header>
  <ion-toolbar>
    <ion-buttons slot="start">
      <ion-button (click)="fechar()">Fechar</ion-button>
    </ion-buttons>
    <ion-title>Nova nota</ion-title>
    <ion-buttons slot="end">
      <ion-button color="danger" (click)="apagar()">Apagar</ion-button>
    </ion-buttons>
  </ion-toolbar>
</ion-header>

<ion-content class="ion-padding">
  <ion-item>
    <ion-input placeholder="Levar o carro à inspeção" [(ngModel)]="texto"></ion-input>
  </ion-item>

  <ion-item>
    <ion-label>Estado</ion-label>
    <ion-select [(ngModel)]="estado">
      <ion-select-option value="TODO">TODO</ion-select-option>
      <ion-select-option value="DONE">DONE</ion-select-option>
    </ion-select>
  </ion-item>

  <ion-item>
    <ion-label>Prioridade</ion-label>
    <ion-select [(ngModel)]="prioridade">
      <ion-select-option value="BAIXA">BAIXA</ion-select-option>
      <ion-select-option value="NORMAL">NORMAL</ion-select-option>
      <ion-select-option value="CRITICA">CRITICA</ion-select-option>
    </ion-select>
  </ion-item>
</ion-content>

<ion-footer>
  <ion-toolbar>
    <ion-button expand="block" (click)="gravar()">Gravar</ion-button>
  </ion-toolbar>
</ion-footer>
  `
})
export class ModalAddNotaComponent {
  texto = signal('');
  estado = signal<'TODO' | 'DONE'>('TODO');
  prioridade = signal<'BAIXA' | 'NORMAL' | 'CRITICA'>('NORMAL');

  fechar() {
    modalController.dismiss(null, 'cancel');
  }

  apagar() {
    this.texto.set('');
    this.estado.set('TODO');
    this.prioridade.set('NORMAL');
  }

  gravar() {
    if (!this.texto()) return;
    modalController.dismiss(
      {
        texto: this.texto(),
        estado: this.estado(),
        prioridade: this.prioridade()
      },
      'confirm'
    );
  }
}

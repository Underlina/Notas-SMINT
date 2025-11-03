import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
  IonSegment, IonSegmentButton, IonFab, IonFabButton, IonIcon, IonNote
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { add } from 'ionicons/icons';
import { modalController } from '@ionic/angular';
import { ModalAddNotaComponent } from '../../components/modal-add-nota.component';

interface Nota {
  id: number;
  texto: string;
  estado: 'TODO' | 'DONE';
  prioridade: 'BAIXA' | 'NORMAL' | 'CRITICA';
}

@Component({
  standalone: true,
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  imports: [
    CommonModule,
    IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonLabel,
    IonSegment, IonSegmentButton, IonFab, IonFabButton, IonIcon, IonNote
  ]
})
export class HomePage {
  segmento = signal<'TODO' | 'DONE'>('TODO');

  notas = signal<Nota[]>([
    { id: 1, texto: 'Levar o carro à inspeção', estado: 'TODO', prioridade: 'NORMAL' },
    { id: 2, texto: 'Pagar o Moche', estado: 'TODO', prioridade: 'BAIXA' },
    { id: 3, texto: 'Estudar para a UC de Mobile', estado: 'DONE', prioridade: 'CRITICA' }
  ]);

  notasFiltradas = computed(() => this.notas().filter(n => n.estado === this.segmento()));

  constructor() {
    addIcons({ add });
  }

  async abrirModal() {
    const modal = await modalController.create({
      component: ModalAddNotaComponent
    });
    await modal.present();

    const { data, role } = await modal.onWillDismiss();
    if (role === 'confirm' && data) {
      this.notas.update(lista => [
        ...lista,
        {
          id: Date.now(),
          texto: data.texto,
          estado: data.estado,
          prioridade: data.prioridade
        }
      ]);
    }
  }
}

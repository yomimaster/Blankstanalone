import { Component } from '@angular/core';
import { IonButtons,IonMenuToggle ,IonApp, IonRouterOutlet,IonMenu,IonHeader,IonToolbar,IonTitle,IonList,IonContent,IonLabel,IonItem } from '@ionic/angular/standalone';
import { RouterLink } from '@angular/router';
@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  imports: [IonButtons,IonMenuToggle,IonMenu,IonHeader,IonToolbar,IonTitle,IonList,IonContent,IonLabel,IonItem,IonApp, IonRouterOutlet,RouterLink],
})
export class AppComponent {
  constructor() {}
}

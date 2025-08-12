import { Component, computed, signal } from '@angular/core';
import { DialogProviderComponent } from '../dialog-provider-component/dialog-provider-component';
import { DialogDynamicComponent } from '../dialog-dynamic-component/dialog-dynamic-component';

@Component({
  selector: 'app-dialog-manager-component',
  imports: [DialogProviderComponent, DialogDynamicComponent],
  templateUrl: './dialog-manager-component.html',
  styleUrl: './dialog-manager-component.css',
})
export class DialogManagerComponent {
  isOpen = signal(false);
  buttonContent = computed(() => (this.isOpen() ? 'Close' : 'Open'));

  handleClick() {
    this.isOpen.update((previous) => !previous);
  }
}

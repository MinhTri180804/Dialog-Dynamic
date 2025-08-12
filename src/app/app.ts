import { Component, signal } from '@angular/core';
import { DialogManagerComponent } from "./components/dialog-manager-component/dialog-manager-component";

@Component({
  selector: 'app-root',
  imports: [DialogManagerComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('dialog-dynamic-project');
}

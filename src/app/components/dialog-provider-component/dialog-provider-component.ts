import {
  AfterContentChecked,
  AfterViewChecked,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  ElementRef,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { DialogDynamicComponent } from '../dialog-dynamic-component/dialog-dynamic-component';

@Component({
  selector: 'app-dialog-provider-component',
  imports: [],
  templateUrl: './dialog-provider-component.html',
  styleUrl: './dialog-provider-component.css',
  host: {
    '(click)': 'handleClick()',
  },
})
export class DialogProviderComponent implements AfterContentChecked {
  isOpen = model<boolean>(false);

  dialogChild = contentChild(DialogDynamicComponent, {
    read: ElementRef,
  });

  containerChild = viewChild<ElementRef<HTMLDivElement>>('container');

  ngAfterContentChecked(): void {
    if (this.isOpen()) {
      const dialogElement = (
        this.dialogChild()?.nativeElement as HTMLDListElement
      ).firstElementChild;
      dialogElement && dialogElement.classList.add('open');
    }
  }

  handleClick() {
    const dialogElement = (
      this.dialogChild()?.nativeElement as HTMLDListElement
    ).firstElementChild;

    dialogElement && dialogElement.classList.remove('open');

    this.isOpen.set(false);
  }
}

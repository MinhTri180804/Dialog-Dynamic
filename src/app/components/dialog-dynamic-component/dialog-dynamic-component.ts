import {
  AfterContentChecked,
  AfterContentInit,
  AfterViewChecked,
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  contentChild,
  ElementRef,
  TemplateRef,
  viewChild,
} from '@angular/core';

@Component({
  selector: 'app-dialog-dynamic-component',
  imports: [],
  templateUrl: './dialog-dynamic-component.html',
  styleUrl: './dialog-dynamic-component.css',
})
export class DialogDynamicComponent
  implements
    AfterContentInit,
    AfterContentChecked,
    AfterViewInit,
    AfterViewChecked
{
  header = contentChild('headerTitle', { read: ElementRef });
  containerDialog = viewChild('container');

  handleClick(event: MouseEvent) {
    event.stopPropagation();
  }

  ngAfterViewInit(): void {
    console.log('[View Init] Dialog dynamic component view init');
    console.log(this.containerDialog());
  }

  ngAfterViewChecked(): void {
    console.log('[View Checked] Dialog dynamic component view checked');
  }

  ngAfterContentInit(): void {
    console.log('[Content Init] Dialog dynamic component content init');
    const textTitle = (this.header()?.nativeElement as HTMLTitleElement)
      .innerText;
    console.log('[Content Init] Title text children element ', textTitle);
  }

  ngAfterContentChecked(): void {
    console.log('[Content Checked] Dialog dynamic component content checked');
  }
}

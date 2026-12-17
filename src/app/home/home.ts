import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { IgxCellTemplateDirective, IgxColumnComponent } from '@infragistics/igniteui-angular/grids/core';
import { IgxGridComponent } from '@infragistics/igniteui-angular/grids/grid';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, IgxGridComponent, IgxColumnComponent, IgxCellTemplateDirective],
})
export class Home {
  // データ
  protected readonly data = signal([
    { Id: 1, Name: '果汁100% オレンジ', Price: 2000, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
    { Id: 2, Name: '果汁100% グレープ', Price: 1900, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
    { Id: 3, Name: '果汁100% レモン', Price: 1000, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
  ]);
}

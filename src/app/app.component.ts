import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'igx-grid-column-styling';
  data: any[];

  ngOnInit() {
    // データ
    this.data = [
      { Id: 1, Name: '果汁100% オレンジ', Price: 2000, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
      { Id: 2, Name: '果汁100% グレープ', Price: 1900, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
      { Id: 3, Name: '果汁100% レモン', Price: 1000, RegisteredDate: new Date(2019, 5, 10), IsActive: true },
    ];
  }
}

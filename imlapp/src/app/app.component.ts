import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'imlapp';
  sidebarExpanded = true;

  ngOnInit() {
    const vLibrasScript = document.createElement('script');
    vLibrasScript.src = 'https://vlibras.gov.br/app/vlibras-plugin.js';
    vLibrasScript.async = true;
    vLibrasScript.onload = () => {
      const vLibrasWidget = (window as any).VLibras.Widget;
      if (vLibrasWidget) {
        new vLibrasWidget('https://vlibras.gov.br/app');
      }
    };
    document.body.appendChild(vLibrasScript);
  }
}  
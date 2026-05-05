import { Component, OnInit, ViewEncapsulation, Renderer2, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-sidebar-police-area',
  templateUrl: './sidebar-police-area.component.html',
  styleUrls: ['./sidebar-police-area.component.css'],
  encapsulation: ViewEncapsulation.None
})
export class SidebarPoliceAreaComponent implements OnInit {
  isMenuOpen: boolean = false;

  constructor(private renderer: Renderer2, private el: ElementRef, private router: Router, private toastr: ToastrService) {}

  ngOnInit() {
    const showNavbar = () => {
      const toggle = this.el.nativeElement.querySelector('#header-toggle');
      const nav = this.el.nativeElement.querySelector('#nav-bar');
      const bodypd = this.el.nativeElement.querySelector('#body-pd');
      const headerpd = this.el.nativeElement.querySelector('#header');

      if (toggle && nav && bodypd && headerpd) {
        toggle.addEventListener('click', () => {
          // show navbar
          nav.classList.toggle('show');
          // change icon
          toggle.classList.toggle('bx-x');
          // add padding to body
          bodypd.classList.toggle('body-pd');
          // add padding to header
          headerpd.classList.toggle('body-pd');
        });
      }
    };

    const linkColor = this.el.nativeElement.querySelectorAll('.nav_link');

    function colorLink(this: HTMLElement) { // Tipagem do "this"
      if (linkColor) {
        linkColor.forEach((l: HTMLElement) => l.classList.remove('active')); // Tipagem de "l"
        this.classList.add('active');
      }
    }

    linkColor.forEach((l: HTMLElement) => l.addEventListener('click', colorLink)); // Tipagem de "l"

    // Initialize the navbar functionality
    showNavbar();
  }

  toggleNavbar() {
    const nav = this.el.nativeElement.querySelector('#nav-bar');
    const icon = this.el.nativeElement.querySelector('#header-toggle');

    if (nav && icon) {
      this.renderer.addClass(nav, 'show');
      this.isMenuOpen = !this.isMenuOpen;

      if (this.isMenuOpen) {
        this.renderer.removeClass(icon, 'bx-menu');
        this.renderer.addClass(icon, 'bx-x');
      } else {
        this.renderer.removeClass(icon, 'bx-x');
        this.renderer.addClass(icon, 'bx-menu');
      }
    }
  }

  closeNavbar() {
    const nav = this.el.nativeElement.querySelector('#nav-bar');

    if (nav && nav.classList.contains('show')) {
      this.renderer.removeClass(nav, 'show');
      this.isMenuOpen = false;
    }
  }

  logout() {
    localStorage.removeItem('token');
    this.router.navigate(['/admin/login']);
    this.toastr.success('Logout realizado com sucesso!');
  }
}

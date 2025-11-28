import { Component, OnInit, ViewChild } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';

import { RadSideDrawerComponent } from 'nativescript-ui-sidedrawer/angular';
import { SlideInOnTopTransition } from 'nativescript-ui-sidedrawer';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {

  @ViewChild('drawer', { static: false })
  drawerComponent: RadSideDrawerComponent;

  private _activatedUrl: string = '/home';

  sideDrawerTransition = new SlideInOnTopTransition();

  constructor(
    private router: Router,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.router.events
      .pipe(filter((event: any) => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this._activatedUrl = event.urlAfterRedirects;
      });
  }

  isComponentSelected(url: string): boolean {
    return this._activatedUrl === url;
  }

  onNavItemTap(route: string): void {
    this.routerExtensions.navigate([route], {
      transition: { name: 'fade' },
    });

    this.drawerComponent.sideDrawer.closeDrawer();
  }
}

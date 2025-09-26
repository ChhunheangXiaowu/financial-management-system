import { ChangeDetectionStrategy, Component, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
})
export class AppComponent {
  private router = inject(Router);

  isSidebarOpen = signal(false);
  currentPageTitle = signal('Dashboard');

  navItems = [
    { path: '/dashboard', icon: 'home', label: 'Dashboard' },
    { path: '/transactions', icon: 'arrows-right-left', label: 'Transactions' },
    { path: '/budget', icon: 'chart-pie', label: 'Budgeting' },
    { path: '/goals', icon: 'flag', label: 'Savings & Goals' },
    { path: '/assets', icon: 'banknotes', label: 'Debts & Investments' },
    { path: '/reports', icon: 'chart-bar', label: 'Reports' },
    { path: '/settings', icon: 'cog-6-tooth', label: 'Settings' },
  ];

  constructor() {
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
        const route = this.router.routerState.snapshot.root.firstChild;
        if(route?.data['title']) {
            this.currentPageTitle.set(route.data['title']);
        }
        this.isSidebarOpen.set(false); // Close sidebar on navigation
        // FIX: Removed call to this.cdr.markForCheck() as it's not needed with signals and was causing a type error.
    });
  }

  toggleSidebar() {
    this.isSidebarOpen.update(value => !value);
  }
}

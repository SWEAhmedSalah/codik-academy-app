import {
  Component,
  DestroyRef,
  inject,
  signal,
  ViewEncapsulation,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink, RouterOutlet, Router } from '@angular/router';
import { SupabaseService } from '../core/services/supabase';
import { StudentStateService } from '../core/services/student-state';
import { UserRole } from '../core/constants/app.constants';
import { Copy, Icon, subjects, sections } from './ui';

@Component({
  selector: 'ck-shell',
  imports: [Icon, RouterLink, RouterOutlet, NgTemplateOutlet],
  templateUrl: './shell.html',
  styleUrls: ['./tokens.css', './shell.css', './footer.css'],
  encapsulation: ViewEncapsulation.None,
})
export class Shell extends Copy {
  readonly api = inject(SupabaseService);
  readonly state = inject(StudentStateService);
  readonly router = inject(Router);
  readonly light = signal(localStorage.getItem('codik-theme') === 'light');
  readonly role = signal<UserRole | null>(null);
  readonly admin = UserRole.ADMIN;
  readonly sections = sections;
  readonly destinations = ['paths', 'practice', 'programs'];
  async jump(id: string, box?: HTMLDialogElement) {
    box?.close();
    if (!document.getElementById(id)) await this.router.navigateByUrl('/');
    requestAnimationFrame(() => {
      const target = document.getElementById(id);
      if (target instanceof HTMLDetailsElement) target.open = true;
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    });
  }
  readonly topics = subjects;
  panel = '';
  fromDrawer = false;
  query = '';
  section = 0;
  failed = false;
  constructor() {
    super();
    // Discard stale role lookups after sign-out or a change of account.
    let version = 0;
    const { data } = this.api
      .getClient()
      .auth.onAuthStateChange((event, session) => {
        const current = ++version;
        if (!session?.user.email) {
          this.role.set(null);
          if (event === 'SIGNED_OUT') {
            this.state.selectedSession.set(null);
            this.state.navigateTo('dashboard');
          }
          return;
        }
        const email = session.user.email;
        setTimeout(async () => {
          if (current !== version) return;
          const role = await this.api.getUserRole(email);
          if (current === version) this.role.set(role);
        }, 0);
      });
    inject(DestroyRef).onDestroy(() => {
      version++;
      data.subscription.unsubscribe();
    });
  }
  theme() {
    this.light.update((v) => !v);
    localStorage.setItem('codik-theme', this.light() ? 'light' : 'dark');
  }
  open(dialog: HTMLDialogElement, panel: string, index = 0) {
    this.query = '';
    this.failed = false;
    this.fromDrawer =
      dialog.open && this.panel === 'drawer' && panel !== 'drawer';
    this.panel = panel;
    this.section = index;
    if (!dialog.open) dialog.showModal();
    setTimeout(() => {
      if (!dialog.open) return;
      dialog.scrollTop = 0;
      dialog
        .querySelector<HTMLElement>(panel === 'search' ? 'input' : 'h2')
        ?.focus();
    });
  }
  get matches() {
    return this.topics.filter((t) =>
      t
        .slice(1)
        .join(' ')
        .toLowerCase()
        .includes(this.query.trim().toLowerCase()),
    );
  }
  async logout(dialog: HTMLDialogElement) {
    try {
      await this.api.signOut();
      dialog.close();
      await this.router.navigateByUrl('/login');
    } catch {
      this.failed = true;
    }
  }
}

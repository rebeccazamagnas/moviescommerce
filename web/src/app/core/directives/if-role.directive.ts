import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Directive({ selector: '[ifRole]', standalone: true })
export class IfRoleDirective {
  private tpl = inject(TemplateRef<any>);
  private vcr = inject(ViewContainerRef);
  private auth = inject(AuthService);

  @Input() set ifRole(role: 'admin'|'user') {
    this.vcr.clear();
    if ((role === 'admin' && this.auth.isAdmin()) || (role === 'user' && this.auth.isLoggedIn())) {
      this.vcr.createEmbeddedView(this.tpl);
    }
  }
}

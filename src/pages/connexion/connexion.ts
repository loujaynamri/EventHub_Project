import { Session } from '../../services/session';
import { Component,inject, input,signal } from '@angular/core';
import { ReactiveFormsModule , NonNullableFormBuilder, Validators} from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-connexion',
  styleUrl: './connexion.css',
  templateUrl: './connexion.html',
  standalone:true
})
export class Connexion {
  readonly retour = input<string>();
  private readonly session = inject(Session);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly erreur = signal(false);

  protected readonly form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    motDePasse: ['', Validators.required],
  });

   protected soumettre(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
  const { email, motDePasse } = this.form.getRawValue();
    if (!this.session.connecter(email, motDePasse)) {
      this.erreur.set(true);
      return;
    }
    this.erreur.set(false);
    this.router.navigateByUrl(this.destination());
  }
    private destination(): string {
    const retour = this.retour();
    return retour && retour.startsWith('/') && !retour.startsWith('//') ? retour : '/evenements';
  }
}

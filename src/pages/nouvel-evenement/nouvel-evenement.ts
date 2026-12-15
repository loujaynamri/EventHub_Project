import { Component,inject } from '@angular/core';
import{Router} from '@angular/router';
import { NonNullableFormBuilder, Validators,ReactiveFormsModule } from '@angular/forms';
import {Evenements}from "../../services/evenements";
import {CATEGORIES,Categorie}from "../../models/evenement";
import{dateFuture}from "../../validateurs/date-future";

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-nouvel-evenement',
  styleUrl: './nouvel-evenement.css',
  templateUrl: './nouvel-evenement.html',
})
export class NouvelEvenement {
   private readonly evenements = inject(Evenements);
  private readonly router = inject(Router);
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly categories = CATEGORIES;
   protected readonly form = this.fb.group({
    titre: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(60)]],
    description: ['', [Validators.required, Validators.minLength(20)]],
    categorie: ['atelier' as Categorie, Validators.required],
    club: ['', Validators.required],
    lieu: ['', Validators.required],
    date: ['', [Validators.required, dateFuture]],
    capacite: [20, [Validators.required, Validators.min(5), Validators.pattern(/^\d+$/)]],
    gratuit: [true],
  });
    protected publier(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const v = this.form.getRawValue();
    const cree = this.evenements.ajouter({
      titre: v.titre.trim(),
      description: v.description.trim(),
      categorie: v.categorie,
      club: v.club.trim(),
      lieu: v.lieu.trim(),
      date: new Date(v.date),
      capacite: Number(v.capacite),
      gratuit: v.gratuit,
    });
    this.router.navigate(['/evenements', cree.id]);
}
}

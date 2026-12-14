import { Evenement} from '../models/evenement';

function dans(jours: number, heure: number): Date {
  const d = new Date();
  d.setDate(d.getDate() + jours);
  d.setHours(heure, 0, 0, 0);
  return d;
}
export const evenements: Evenement[] = [
  {
    id: 1,
    titre: 'Conférence sur l’intelligence artificielle',
    description: 'Découvrir les applications de l’intelligence artificielle.',
    categorie: 'conference',
    club: 'Club Informatique',
    date: dans(5, 14),
    lieu: 'Amphithéâtre A',
    capacite: 100,
    placesReservees: 45,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Hackathon 2026',
    description: 'Un concours de programmation en équipe.',
    categorie: 'competition',
    club: 'Club IT',
    date: dans(10, 10),
    lieu: 'Salle informatique',
    capacite: 60,
    placesReservees: 52,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Tournoi de football',
    description: 'Un tournoi sportif entre étudiants.',
    categorie: 'competition',
    club: 'Club Sportif',
    date: dans(14, 9),
    lieu: 'Terrain universitaire',
    capacite: 80,
    placesReservees: 30,
    gratuit: false
  },
  {
    id: 4,
    titre: 'Atelier de photographie',
    description: 'Apprendre les bases de la photographie.',
    categorie: 'atelier',
    club: 'Club Culturel',
    date: dans(20, 8),
    lieu: 'Salle polyvalente',
    capacite: 25,
    placesReservees: 20,
    gratuit: true
  },
   {
    id: 5,
    titre: 'Journée de l’entrepreneuriat',
    description: 'Découvrir le monde des startups.',
    categorie:'sortie',
    club: 'Club Entrepreneur',
    date: dans(30, 9),
    lieu: 'Salle de conférence',
    capacite: 120,
    placesReservees: 75,
    gratuit: false
  },
  {
    id: 6,
    titre: 'Workshop Angular',
    description: 'Introduction au développement avec Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: dans(3, 15),
    lieu: 'Laboratoire 2',
    capacite: 40,
    placesReservees: 35,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Soirée musicale',
    description: 'Une soirée dédiée à la musique.',
    categorie: 'sortie',
    club: 'Club Musique',
    date: dans(25, 7),
    lieu: 'Maison de culture',
    capacite: 150,
    placesReservees: 100,
    gratuit: false
  },
  {
    id: 8,
    titre: 'Compétition de basketball',
    description: 'Compétition sportive entre équipes.',
    categorie: 'competition',
    club: 'Club Sportif',
    date: dans(2,8),
    lieu: 'Gymnase universitaire',
    capacite: 70,
    placesReservees: 40,
    gratuit: true
  },
  {
    id: 9,
    titre: 'Formation en cybersécurité',
    description: 'Découverte des principes de sécurité informatique.',
    categorie: 'atelier',
    club: 'Club Cyber',
    date: dans(7,5),
    lieu: 'Salle informatique 3',
    capacite: 50,
    placesReservees: 48,
    gratuit: false
  },
  {
    id: 10,
    titre: 'Exposition artistique',
    description: 'Exposition des créations des étudiants.',
    categorie: 'sortie',
    club: 'Club Culturel',
    date: dans(12,13),
    lieu: 'Galerie universitaire',
    capacite: 100,
    placesReservees: 25,
    gratuit: true
  },
  {
    id: 11,
    titre: 'Conférence sur le marketing digital',
    description: 'Les nouvelles tendances du marketing numérique.',
    categorie: 'conference',
    club: 'Club Business',
    date: dans(14,8),
    lieu: 'Amphithéâtre B',
    capacite: 90,
    placesReservees: 60,
    gratuit: false
  },
  {
    id: 12,
    titre: 'Tournoi de jeux vidéo',
    description: 'Un tournoi de jeux vidéo entre étudiants.',
    categorie: 'competition',
    club: 'Club Gaming',
    date: dans(2,4),
    lieu: 'Salle multimédia',
    capacite: 45,
    placesReservees: 40,
    gratuit: true
  },
  {
    id: 13,
    titre: 'Journée environnement',
    description: 'Sensibilisation à la protection de l’environnement.',
    categorie: 'sortie',
    club: 'Club Vert',
    date: dans(12,12),
    lieu: 'Jardin universitaire',
    capacite: 80,
    placesReservees: 20,
    gratuit: true
  },
  {
    id: 14,
    titre: 'Atelier de design graphique',
    description: 'Initiation aux outils de création graphique.',
    categorie: 'atelier',
    club: 'Club Design',
    date: dans(15,0),
    lieu: 'Laboratoire 1',
    capacite: 30,
    placesReservees: 15,
    gratuit: false
  },
  {
    id: 15,
    titre: 'Marathon universitaire',
    description: 'Une activité sportive ouverte aux étudiants.',
    categorie: 'competition',
    club: 'Club Sportif',
    date: dans(20,0),
    lieu: 'Campus universitaire',
    capacite: 200,
    placesReservees: 120,
    gratuit: true
  }
];

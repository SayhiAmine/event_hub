import { Evenement } from '../modeles/evenement';

export const EVENEMENTS: Evenement[] = [
  {
    id: 1,
    titre: 'Atelier Intelligence Artificielle',
    description: 'Introduction au Machine Learning et à Python.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date(2027, 0, 12, 14, 0),
    lieu: 'Salle A12',
    capacite: 30,
    placesReservees: 10,
    gratuit: true
  },
  {
    id: 2,
    titre: 'Conférence Entrepreneuriat',
    description: 'Découvrir les étapes de création d’une startup.',
    categorie: 'conference',
    club: 'Club Enactus',
    date: new Date(2027, 0, 14, 10, 0),
    lieu: 'Amphithéâtre',
    capacite: 100,
    placesReservees: 45,
    gratuit: true
  },
  {
    id: 3,
    titre: 'Compétition Robotique',
    description: 'Compétition de robots autonomes.',
    categorie: 'competition',
    club: 'Club Robotique',
    date: new Date(2027, 0, 16, 9, 0),
    lieu: 'Laboratoire Robotique',
    capacite: 40,
    placesReservees: 40,
    gratuit: false
  },
  {
    id: 4,
    titre: 'Sortie culturelle à Carthage',
    description: 'Visite des sites historiques de Carthage.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date(2027, 0, 18, 8, 0),
    lieu: 'Carthage',
    capacite: 25,
    placesReservees: 24,
    gratuit: false
  },
  {
    id: 5,
    titre: 'Atelier Développement Web',
    description: 'Création d’une application web avec Angular.',
    categorie: 'atelier',
    club: 'Club Informatique',
    date: new Date(2027, 0, 20, 14, 0),
    lieu: 'Salle B15',
    capacite: 35,
    placesReservees: 12,
    gratuit: true
  },
  {
    id: 6,
    titre: 'Conférence Cybersécurité',
    description: 'Découvrir les menaces et la sécurité informatique.',
    categorie: 'conference',
    club: 'Club Cybersecurity',
    date: new Date(2027, 0, 22, 11, 0),
    lieu: 'Amphithéâtre',
    capacite: 80,
    placesReservees: 30,
    gratuit: true
  },
  {
    id: 7,
    titre: 'Tournoi de Football',
    description: 'Tournoi sportif entre les clubs étudiants.',
    categorie: 'competition',
    club: 'Club Sport',
    date: new Date(2027, 0, 24, 10, 0),
    lieu: 'Terrain universitaire',
    capacite: 60,
    placesReservees: 20,
    gratuit: false
  },
  {
    id: 8,
    titre: 'Sortie à Bizerte',
    description: 'Journée de découverte de la ville de Bizerte.',
    categorie: 'sortie',
    club: 'Club Culture',
    date: new Date(2026, 10, 15, 8, 0),
    lieu: 'Bizerte',
    capacite: 40,
    placesReservees: 35,
    gratuit: false
  }
];
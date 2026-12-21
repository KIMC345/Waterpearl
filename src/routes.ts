// Liste de toutes les pages du site.
// Elle sert au menu (Nav.tsx), aux routes (App.tsx) et au script de build
// (scripts/postbuild.mjs), qui crée un fichier par page pour GitHub Pages.
// Pour ajouter une page : ajoutez-la ici, puis son composant dans App.tsx.
export const ROUTES = [
  { path: '/', title: 'Accueil' },
  { path: '/harpe-therapie', title: 'Harpe thérapie' },
  { path: '/prestations', title: 'Prestations' },
  { path: '/projets', title: 'Projets' },
  // Suite d'un projet, ouverte depuis la page Projets ; menu: false la cache du menu.
  { path: '/projets/harpe-therapie-mise-en-image', title: 'La harpe thérapie mise en image', menu: false },
  { path: '/harp-sheets', title: 'Partitions' },
  // Page retirée pour l'instant (fichier gardé : src/pages/AudioVideos.tsx).
  // Pour la remettre : décommenter cette ligne et les deux lignes dans App.tsx.
  // { path: '/audio-videos', title: 'Audio et vidéos' },
  { path: '/bio', title: 'Bio' },
  { path: '/contact', title: 'Contact' },
] as const

export type RoutePath = (typeof ROUTES)[number]['path']

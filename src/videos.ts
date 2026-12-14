// Vidéos de la page « Audio et vidéos », dans l'ordre d'affichage.
//
// Pour chaque vidéo, remplissez UN des deux champs :
// - youtube : lien de la vidéo YouTube (ex. 'https://youtu.be/xxxxxxxxxxx'),
//             conseillé pour les vidéos longues (concerts, séances)
// - fichier : MP4 court et léger (moins de ~20 Mo) placé dans public/video/
// Si les deux sont vides, un emplacement vide « à venir » s'affiche.

export type Video = {
  titre: string
  youtube: string
  fichier: string
}

// Identifiant d'une vidéo YouTube à partir de son lien
// (youtu.be/…, youtube.com/watch?v=…, /embed/…, /shorts/…).
export function idYoutube(lien: string) {
  return lien.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)?.[1]
}

export const VIDEOS: Video[] = [
  { titre: '', youtube: '', fichier: '' },
  { titre: '', youtube: '', fichier: '' },
  { titre: '', youtube: '', fichier: '' },
  { titre: '', youtube: '', fichier: '' },
]

import { Link } from 'react-router-dom'
import Album, { type Media } from '../components/Album.tsx'

// Les 6 prestations, affichées en 2 rangées de 3 dans cet ordre.
// "details" : paragraphes sous la photo (étiquette en gras + texte).
// "medias"  : photos et vidéos de l'album, dans l'ordre d'affichage.
//
// Pour ajouter une photo ou une vidéo, ajouter une ligne dans "medias" :
//   { image: 'ma-photo.jpg', alt: 'Description de la photo' },    (public/images/)
//   { youtube: 'https://youtu.be/xxxxxxxxxxx', titre: 'Titre de la vidéo' },
//   { fichier: 'ma-video.mp4', titre: 'Titre de la vidéo' },      (public/video/, moins de ~20 Mo)
// Pour une vidéo, on peut ajouter affiche: 'ma-photo.jpg' : l'image montrée
// avant la lecture.
type Prestation = {
  titre: string
  details: { etiquette: string; texte: string }[]
  medias: Media[]
}

const PRESTATIONS: Prestation[] = [
  {
    titre: '1. Encourager l’apprentissage créatif',
    medias: [
      {
        image: 'ht-atelier-harpe.jpg',
        alt: 'Harpiste guidant une personne qui touche les cordes d’une petite harpe posée à plat',
      },
    ],
    details: [
      {
        etiquette: 'Objectif',
        texte:
          'Stimuler la créativité, la confiance en soi et l’expression personnelle par le jeu intuitif, sans aucun prérequis musical.',
      },
      {
        etiquette: 'Prestation',
        texte:
          'Séance d’exploration sonore active où la personne touche les cordes, improvise et découvre ses propres ressources créatives à travers la musique.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Enfants, adultes, personnes en situation de handicap ou en rééducation.',
      },
      {
        etiquette: 'Lieux',
        texte:
          'En cabinet, à domicile ou en institution spécialisée.',
      },
    ],
  },
  {
    titre: '2. Se ressourcer et relâcher la pression',
    medias: [
      {
        image: 'yoga.jpg',
        alt: 'Salle de yoga avec tapis et coussins, une harpe et un handpan installés au fond',
      },
    ],
    details: [
      {
        etiquette: 'Objectif',
        texte:
          'Apaiser le système nerveux, diminuer le stress, améliorer le sommeil et retrouver un équilibre intérieur.',
      },
      {
        etiquette: 'Prestation',
        texte:
          'Bain sonore thérapeutique individuel. Les vibrations douces de la harpe enveloppent le corps et favorisent un lâcher-prise profond.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Particuliers surmenés, anxieux ou en quête de bien-être.',
      },
      {
        etiquette: 'Lieux',
        texte:
          'En cabinet ou à domicile.',
      },
    ],
  },
  {
    titre: '3. Garder et nourrir le lien affectif',
    medias: [
      {
        image: 'creche.jpg',
        alt: 'Harpiste jouant de la harpe à côté de bébés',
      },
      {
        image: 'ehpad2.jpg',
        alt: 'Harpiste jouant pour une résidente en fauteuil roulant, qui touche les cordes d’une petite harpe, dans sa chambre',
      },
    ],
    details: [
      {
        etiquette: 'Objectif',
        texte:
          'Créer une bulle de complicité et de communication non verbale lors des étapes importantes de la vie.',
      },
      {
        etiquette: 'Prestation',
        texte:
          'Séance partagée autour de la harpe (chant, écoute, jeu à quatre mains) pour renforcer l’attachement, apaiser les émotions et vivre un moment privilégié ensemble.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Futures mamans, parents-bébés, couples ou familles accompagnant un proche âgé.',
      },
      {
        etiquette: 'Lieux',
        texte:
          'À domicile, en cabinet ou en EMS.',
      },
    ],
  },
  {
    titre: '4. Favoriser les échanges (Projets collectifs)',
    medias: [
      {
        image: 'harpe-therapie-groupe.jpg',
        alt: 'Séance de groupe en maison de retraite : résidents en cercle avec des clochettes autour d’une harpiste',
      },
    ],
    details: [
      {
        etiquette: 'Objectif',
        texte:
          'Stimuler la cohésion, l’écoute mutuelle et la dynamique de groupe par une expérience musicale partagée.',
      },
      {
        etiquette: 'Prestation',
        texte:
          'Ateliers collectifs sur mesure alliant relaxation sonore en groupe et création musicale collaborative pour fédérer les participants.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Entreprises, associations, écoles, crèches ou groupes de résidents.',
      },
      {
        etiquette: 'Lieux',
        texte:
          'Sur site (institutions, locaux associatifs, entreprises).',
      },
    ],
  },
  {
    titre: '5. Créer un espace tranquillisant en milieu de soins',
    medias: [
      {
        image: 'hopital.jpg',
        alt: 'Harpiste jouant dans une chambre de néonatologie pendant qu’une soignante s’occupe d’un bébé en couveuse',
      },
      {
        image: 'palliatif.jpg',
        alt: 'Mains posées les unes sur les autres, tenant une fleur rose',
      },
    ],
    details: [
      {
        etiquette: 'Objectif',
        texte:
          'Apaiser l’anxiété, accompagner la douleur et humaniser l’environnement médicalisé.',
      },
      {
        etiquette: 'Prestation',
        texte:
          'Interventions au chevet du patient ou dans les espaces communs, en coordination avec les équipes soignantes, pour instaurer une atmosphère sereine et réconfortante.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Patients, résidents, personnel soignant et proches.',
      },
      {
        etiquette: 'Lieux',
        texte:
          'Hôpitaux, cliniques, EMS, centres de soins palliatifs.',
      },
    ],
  },
  {
    titre: '6. Apaiser le stress et retrouver le calme mental',
    medias: [
      {
        image: 'harpe-voiles.jpg',
        alt: 'Petite harpe blanche entourée de voiles colorés roses, orange et jaunes',
      },
    ],
    details: [
      {
        etiquette: 'Séance de relaxation profonde',
        texte:
          'Un bain sonore sur mesure aux vibrations de la harpe pour relâcher les tensions nerveuses et ralentir le rythme cardiaque.',
      },
      {
        etiquette: 'Accompagnement au lâcher-prise',
        texte:
          'Une séance ciblée pour calmer le mental agité et favoriser l’ancrage dans l’instant présent.',
      },
      {
        etiquette: 'Public cible',
        texte:
          'Personnes surmenées, anxieuses ou en période de transition difficile.',
      },
    ],
  },
]

// Une carte : titre, album de photos et vidéos, puis les textes.
function Carte({ p }: { p: Prestation }) {
  return (
    <article className="domaine">
      <h2 className="domaine-titre">
        <span>{p.titre}</span>
      </h2>
      <Album medias={p.medias} />
      {p.details.map((d) => (
        <p key={d.etiquette} className="domaine-texte">
          <strong>{d.etiquette} :</strong> {d.texte}
        </p>
      ))}
    </article>
  )
}

export default function HarpeTherapie() {
  return (
    <>
      <section className="prestations-intro">
        <div className="texte-page">
          <h1 className="titre-page">Prestations</h1>
          <p>
            Praticienne en Harpe Thérapie, j’ai à cœur de faire de cet instrument un véritable
            vecteur pour créer le lien, favoriser l’expression et la créativité, apporter bien-être
            et harmonie.
          </p>
          <p>
            Mon accompagnement s’adresse aussi bien aux particuliers en séance individuelle qu’aux
            groupes lors d’ateliers collectifs.
          </p>
          <p>
            En parallèle, j’offre mes services pour vos cérémonies et autres moments précieux afin
            de créer une atmosphère intime, délicate et enveloppante.
          </p>
          <p>Mon offre s’adapte à vos besoins et se déploie à différents niveaux :</p>
        </div>
      </section>

      <section className="domaines">
        {PRESTATIONS.map((p) => (
          <Carte key={p.titre} p={p} />
        ))}
      </section>

      <section className="prestations-rdv">
        <Link to="/contact" className="lien-majuscules">Prendre rendez-vous</Link>
      </section>
    </>
  )
}

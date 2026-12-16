import { Link } from 'react-router-dom'
import Album, { type Media } from '../components/Album.tsx'

// Les 7 prestations, affichées en rangées de 3 dans cet ordre.
// "details" : paragraphes sous la photo (étiquette en gras + texte).
// "medias"  : photos et vidéos de l'album, dans l'ordre d'affichage.
//
// Pour ajouter une photo ou une vidéo, ajouter une ligne dans "medias" :
//   { image: 'ma-photo.jpg', alt: 'Description de la photo' },    (public/images/)
//   { youtube: 'https://youtu.be/xxxxxxxxxxx', titre: 'Titre de la vidéo' },
//   { fichier: 'ma-video.mp4', titre: 'Titre de la vidéo' },      (public/video/, moins de ~20 Mo)
// Pour une vidéo, on peut ajouter affiche: 'ma-photo.jpg' : l'image montrée
// avant la lecture.
// Pour une photo en hauteur ou petite, ajouter entiere: true : elle est montrée
// en entier (sans recadrage) sur un fond flou, au lieu d'être agrandie.
type Prestation = {
  titre: string
  details: { etiquette: string; texte: string }[]
  medias: Media[]
}

// Les trois paragraphes de chaque carte, dans l'ordre affiché.
function details(objectif: string, publicLieux: string, prestation: string) {
  return [
    { etiquette: 'Objectif', texte: objectif },
    { etiquette: 'Public & lieux', texte: publicLieux },
    { etiquette: 'Prestation', texte: prestation },
  ]
}

const PRESTATIONS: Prestation[] = [
  {
    titre: '1. Encourager l’apprentissage créatif',
    medias: [
      {
        image: 'ht-atelier-harpe.jpg',
        alt: 'Harpiste guidant une personne qui touche les cordes d’une petite harpe posée à plat',
      },
      {
        image: 'enfant-harpe.jpg',
        alt: 'Jeune garçon debout devant une grande harpe, une main sur la colonne, l’autre levée vers le mécanisme, avec des cœurs et un oiseau dessinés',
      },
      {
        image: 'harpes-a-domicile.jpg',
        alt: 'Dans un salon, une personne assise joue d’une petite harpe blanche posée sur ses genoux, face à une harpiste agenouillée derrière sa harpe',
      },
    ],
    details: details(
      'Stimuler la créativité, la confiance en soi et l’expression personnelle par le jeu intuitif, sans aucun prérequis musical.',
      'Enfants, adultes, personnes en situation de handicap ou en rééducation — en institutions, écoles, crèches ou à domicile.',
      'Séance d’exploration sonore active où la personne touche les cordes, improvise et découvre ses propres ressources créatives à travers la musique.',
    ),
  },
  {
    titre: '2. Se ressourcer et relâcher la pression',
    medias: [
      {
        image: 'yoga.jpg',
        alt: 'Salle de yoga avec tapis et coussins, une harpe et un handpan installés au fond',
      },
      {
        image: 'harpe-ponton-fleurs.jpg',
        entiere: true,
        alt: 'Fleurs violettes au premier plan, et une harpe posée sur un ponton en bois au bord de l’eau, sous les arbres',
      },
      {
        image: 'harpe-jaune-arbre.jpg',
        entiere: true,
        alt: 'Petite harpe jaune posée au pied d’un grand arbre, avec un tournesol devant elle',
      },
    ],
    details: details(
      'Apaiser le système nerveux, diminuer le stress, améliorer le sommeil et retrouver un équilibre intérieur.',
      'Particuliers en quête de bien-être — dans les centres de bien-être, en entreprise.',
      'Un bain sonore sur mesure aux vibrations de la harpe pour relâcher les tensions nerveuses et retrouver le calme mental.',
    ),
  },
  {
    titre: '3. Garder et nourrir le lien affectif',
    medias: [
      {
        image: 'ehpad2.jpg',
        alt: 'Harpiste jouant pour une résidente en fauteuil roulant, qui touche les cordes d’une petite harpe, dans sa chambre',
      },
      {
        image: 'creche.jpg',
        alt: 'Harpiste jouant de la harpe à côté de bébés',
      },
      {
        image: 'bebe-harpe.png',
        entiere: true,
        alt: 'Bébé sur les genoux d’un adulte, la main tendue vers les cordes d’une harpe, sous le regard souriant d’une harpiste',
      },
    ],
    details: details(
      'Créer une bulle de complicité et de communication non verbale lors des étapes importantes de la vie.',
      'Futures mamans, parents-bébés, couples ou familles accompagnant un proche âgé — en EMS, à domicile.',
      'Séance partagée autour de la harpe (chant, écoute, jeu à quatre mains) pour renforcer l’attachement, apaiser les émotions et vivre un moment privilégié ensemble.',
    ),
  },
  {
    titre: '4. Favoriser les échanges (Projets collectifs)',
    medias: [
      {
        image: 'harpe-therapie-groupe.jpg',
        alt: 'Séance de groupe en maison de retraite : résidents en cercle avec des clochettes autour d’une harpiste',
      },
      {
        image: 'harpes-clochettes.jpg',
        alt: 'Deux harpes et une rangée de clochettes colorées posées sur le parquet, au milieu d’un cercle de participants assis, certains en fauteuil roulant',
      },
    ],
    details: details(
      'Stimuler la cohésion, l’écoute mutuelle et la dynamique de groupe par une expérience musicale partagée.',
      'Entreprises, associations, écoles, crèches ou groupes de résidents — sur site (institutions, locaux associatifs, entreprises).',
      'Ateliers collectifs sur mesure alliant relaxation sonore en groupe et création musicale collaborative pour fédérer les participants.',
    ),
  },
  {
    titre: '5. Créer un espace tranquillisant en milieu de soins',
    medias: [
      {
        image: 'hopital.jpg',
        alt: 'Harpiste jouant dans une chambre de néonatologie pendant qu’une soignante s’occupe d’un bébé en couveuse',
      },
      {
        image: 'hopital-harpe-rouge.jpg',
        entiere: true,
        alt: 'Harpiste jouant d’une harpe rouge dans une chambre d’hôpital, face à une maman en blouse qui tient son nouveau-né contre elle',
      },
      {
        image: 'hopital-couloir.jpg',
        entiere: true,
        alt: 'Harpiste masquée assise à sa harpe dans un couloir d’hôpital, souriant à une soignante qui porte un nouveau-né',
      },
    ],
    details: details(
      'Apaiser l’anxiété, accompagner la douleur et humaniser l’environnement médicalisé.',
      'Patients, résidents, personnel soignant et proches — hôpitaux, cliniques, EMS, centres de soins palliatifs.',
      'Interventions au chevet du patient ou dans les espaces communs, en coordination avec les équipes soignantes, pour instaurer une atmosphère sereine et réconfortante.',
    ),
  },
  {
    titre: '6. Encourager la mobilité et reprendre confiance en ses capacités',
    medias: [
      {
        image: 'harpe-voiles.jpg',
        alt: 'Petite harpe blanche entourée de voiles colorés roses, orange et jaunes',
      },
    ],
    details: details(
      'Stimuler le mouvement en douceur (motricité fine, coordination, amplitude) et valoriser ce que le corps peut accomplir même lorsqu’il est limité par la maladie, le handicap ou le vieillissement.',
      'Personnes en rééducation, en perte d’autonomie ou vivant avec un handicap — en institutions spécialisées, en EMS, à domicile.',
      'Séance individuelle adaptée à la posture et aux possibilités physiques de chacun (harpe légèrement posée) où le geste musical devient source de plaisir et de fierté, sans notion de performance.',
    ),
  },
  {
    titre: '7. Créer une ambiance douce et enveloppante pour vos cérémonies',
    medias: [
      {
        image: 'harpe-bougies.jpg',
        entiere: true,
        alt: 'Petite harpe et pupitre installés dans une salle tamisée, entourés de bougies posées au sol',
      },
      {
        image: 'harpe-parasol.jpg',
        alt: 'Grande harpe et deux pupitres installés en plein air sous un parasol à rayures jaunes et blanches, devant des arbres',
      },
      {
        image: 'mariage-foret.jpg',
        alt: 'Cérémonie de mariage en forêt : les invités assis de dos regardent les mariés debout sous une arche de voiles blancs et de roses rouges',
      },
    ],
    details: details(
      'Illuminer les moments de joie ou soutenir et apaiser les instants de recueillement (funérailles, hommages, rituels de passage) par une présence musicale sensible et sur mesure.',
      'Couples, familles, proches ou officiants — mariages, baptêmes, cérémonies laïques, funérailles, hommages.',
      'Accompagnement musical sur mesure pour ponctuer les temps forts : morceaux choisis ou improvisations douces et apaisantes.',
    ),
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

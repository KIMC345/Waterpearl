import { useState } from 'react'
import { Link } from 'react-router-dom'
import { img } from '../image.ts'

// Photos de la série « La harpe thérapie mise en image », dans l'ordre d'affichage.
// Chaque photo se retourne quand on clique dessus : le texte est au verso.
// "image" : fichier dans public/images/ ; "alt" : description de la photo.
type Photo = {
  titre: string
  texte: string
  image: string
  alt: string
}

// Photo qui se retourne au clic pour montrer le texte au dos.
function PhotoRetournable({ photo }: { photo: Photo }) {
  const [retournee, setRetournee] = useState(false)
  return (
    <>
      <button
        type="button"
        className={`carte-flip${retournee ? ' retournee' : ''}`}
        aria-pressed={retournee}
        onClick={() => setRetournee(!retournee)}
      >
        <span className="carte-flip-interieur">
          <img className="carte-face" src={img(photo.image)} alt={photo.alt} />
          <span className="carte-face carte-dos">
            <span>{photo.texte}</span>
          </span>
        </span>
      </button>
      <p className="carte-flip-aide">
        {retournee ? 'Cliquez pour revoir la photo' : 'Cliquez sur la photo pour lire le texte'}
      </p>
    </>
  )
}

const PHOTOS: Photo[] = [
  {
    titre: 'La rencontre',
    image: 'projet-rencontre.jpg',
    alt: "Harpiste en robe jaune assise sous l'eau à côté d'une harpe, un long voile coloré flottant derrière elle",
    texte:
      "Sous ses cordes élégantes et son timbre envoûtant, elle murmure aux cœurs et ne laisse que rarement indifférent. Rencontrer la harpe, c'est plonger dans un univers où la beauté se fait musique, et où chaque vibration révèle un peu plus la profondeur de nos émotions.",
  },
  {
    titre: 'Retrouver énergie et équilibre',
    image: 'projet-energie.jpg',
    alt: "Harpiste en robe rouge flottant sous l'eau en tenant une harpe, son reflet visible à la surface",
    texte:
      "Enveloppées d'un cocon de douceur, les vibrations de la harpe peuvent soudain s'animer, devenant dynamiques et porteuses d'énergie, quand elles s'accordent à un rythme plus vif. Elles insufflent alors force et courage.",
  },
  {
    titre: 'Miroir sonore de notre intériorité',
    image: 'projet-miroir.jpg',
    alt: "Harpiste allongée sous l'eau, jouant de la harpe près de la surface où se reflète son image, un voile violet flottant autour d'elle",
    texte:
      "Le son de la harpe, tel un effet miroir, reflète notre intériorité et ouvre la voie à l'introspection. Il révèle parfois des évidences enfouies dans notre subconscient, et fait émerger parfois des souvenirs, des compréhensions ou de nouvelles idées créatives.",
  },
  {
    titre: 'Rappeler la joie des moments simples',
    image: 'projet-joie.jpg',
    alt: "Harpiste souriante en robe jaune assise sous l'eau, un bouquet à la main, à côté d'une harpe et de voiles colorés",
    texte:
      "Quand les mains effleurent les cordes, une joie sincère naît ; dans la simplicité d'un son, peut alors surgir une grande émotion, parfois même le retour spontané du rire.",
  },
]

// Page « La harpe thérapie mise en image » : la suite du projet de la page
// Projets (photos qui se retournent). Elle n'apparaît pas dans le menu : on y
// arrive par le lien « Découvrir le projet » de la page Projets.
export default function ProjetMiseEnImage() {
  return (
    <div className="page projets">
      <h1 className="titre-page">La harpe thérapie mise en image</h1>

      <section className="projet">
        {PHOTOS.map((photo) => (
          <figure key={photo.titre} className="projet-etape">
            <h3>{photo.titre}</h3>
            <PhotoRetournable photo={photo} />
          </figure>
        ))}
      </section>

      <section className="prestations-rdv projet-lien">
        <Link to="/projets" className="lien-majuscules">Retour aux projets</Link>
      </section>
    </div>
  )
}

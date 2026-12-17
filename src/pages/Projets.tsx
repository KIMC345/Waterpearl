import { useState } from 'react'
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
      "Sous ses cordes élégantes et son timbre envoûtant, la harpe murmure aux cœurs et ne laisse que rarement indifférent. Dès les premières notes, une magie subtile s'installe, comme une caresse sonore qui éveille les souvenirs et fait vibrer l'âme. Sa silhouette gracile captive le regard, tandis que ses sons cristallins tissent un lien intime entre la musique et le silence. C'est un instrument qui parle sans paroles, qui chante les secrets du vent, de l'eau et des étoiles. Rencontrer la harpe, c'est plonger dans un univers où la beauté se fait musique, et où chaque vibration révèle un peu plus la profondeur de nos émotions.",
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

export default function Projets() {
  return (
    <div className="page projets">
      <h1 className="titre-page">La harpe, source de création et tisseuse de liens</h1>

      {/* Photo décorative dans un cercle, comme sur la page Harpe thérapie :
          mains sous l'eau dans un voile rose perlé, recadrées sur les mains.
          alt vide, les lecteurs d'écran la passent. */}
      <div className="ht-ovale">
        <img src={img('projets-mains.jpg')} alt="" />
      </div>

      <section className="projets-intro">
        <p>
          Avec ma compagne la harpe, je suis allée à la rencontre de personnes exceptionnelles,
          rencontres qui ont abouti à de magnifiques collaborations que j'ai la joie de partager
          avec vous.
        </p>
        <p className="domaine-etoiles" aria-hidden="true">***</p>
      </section>

      <section className="projet">
        <h2>La harpe thérapie mise en image</h2>
        <p className="projet-date">
          <strong>Printemps 2024</strong>, avec <em>Djemila Besuchet</em>
        </p>
        <img
          className="projet-photo"
          src={img('projet-harpe-rouge.jpg')}
          alt="Harpiste en robe rouge agenouillée au fond d'une piscine, jouant d'une harpe sous l'eau"
        />
        <p>
          Mon souhait était de réaliser une série de photographies sous l'eau intégrant une harpe,
          afin d'illustrer visuellement la dimension sensible et immersive de la harpe thérapie.
        </p>
        <p>
          Touchée par l'univers artistique de Djemila Besuchet, la qualité de son écoute et la
          douceur qui se dégage de son travail, j'ai tout de suite su qu'elle serait la personne
          idéale pour porter ce projet. L'expérience de la prise de vue sous l'eau s'est révélée
          aussi enrichissante qu'inspirante. Les images obtenues sont d'une grande justesse et
          traduisent avec finesse les émotions et la profondeur que je souhaitais transmettre.
        </p>

        {PHOTOS.map((photo) => (
          <figure key={photo.titre} className="projet-etape">
            <h3>{photo.titre}</h3>
            <PhotoRetournable photo={photo} />
          </figure>
        ))}
      </section>
    </div>
  )
}

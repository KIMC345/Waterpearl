import { Link } from 'react-router-dom'
import { img } from '../image.ts'

// Page Projets : un résumé par projet. Les photos de « La harpe thérapie mise
// en image » sont sur leur propre page (ProjetMiseEnImage.tsx), reliée par le
// lien « Découvrir le projet ».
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

        <div className="prestations-rdv projet-lien">
          <Link to="/projets/harpe-therapie-mise-en-image" className="lien-majuscules">
            Découvrir le projet
          </Link>
        </div>
      </section>
    </div>
  )
}

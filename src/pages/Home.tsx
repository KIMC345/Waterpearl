import { Link } from 'react-router-dom'
import { img } from '../image.ts'

export default function Home() {
  return (
    <>
      {/* Premier écran : titre, photo et phrase d’accueil. Sur téléphone, il
          remplit l’écran et le reste du texte n’apparaît qu’en faisant défiler. */}
      <div className="accueil-ecran">
        <section className="accueil">
          <img
            className="accueil-rond"
            src={img('harpiste-sous-eau.jpg')}
            alt="Harpiste jouant d'une petite harpe blanche sous l'eau, entourée de bulles"
          />
          <h1 className="accueil-titre">
            Waterpearl
            <br />
            Harp
          </h1>
          <img
            className="accueil-portrait"
            src={img('harpe-voiles.jpg')}
            alt="Petite harpe blanche entourée de voiles colorés roses, orange et jaunes"
          />
        </section>

        <p className="accueil-texte accueil-bienvenue">Bienvenue sur mon site dédié à la harpe.</p>
      </div>

      <section className="accueil-texte">
        <p>
          Vous y découvrirez les différentes applications de la harpe thérapie, ainsi que les
          nombreux bienfaits qu’elle peut offrir, tant sur le plan émotionnel que physique.
        </p>
        <p>
          Découvrez ma sélection de partitions de harpe, incluant des compositions spécialement
          conçues pour les petites harpes celtiques ou popharpes. Inspirées par des instants de
          vie, ces compositions invitent à l’introspection, soutiennent la relaxation et
          participent au bien-être global des participants ou auditeurs.
        </p>
        <p>
          Que vous soyez harpiste débutant·e ou expérimenté·e, ou simplement en quête de
          bien-être à travers la musique et les vibrations, j’espère que ce site éveillera en
          vous une résonance intérieure et vous offrira les ressources nécessaires pour faire
          rayonner autour de vous les bienfaits profonds et transformateurs de la harpe.
        </p>
      </section>

      <section className="accueil-actions">
        <Link to="/harpe-therapie" className="lien-majuscules">Découvrir la harpe thérapie</Link>
        <Link to="/prestations" className="lien-majuscules">Voir les prestations</Link>
        <Link to="/harp-sheets" className="lien-majuscules">Vers les partitions</Link>
      </section>
    </>
  )
}

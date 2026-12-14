import { img } from '../image.ts'

// Page « Harpe thérapie » : présentation de la pratique.
// En haut : le titre, puis une photo décorative dans un cercle.
// Pour changer la photo : mettre un autre fichier de public/images/ ici.
const PHOTO_DECO = 'harpe-voiles-fond.jpg'

export default function LaHarpeTherapie() {
  return (
    <div className="page harpe-therapie-intro">
      <h1 className="titre-page">La harpe au service du soin et du bien-être</h1>

      {/* Photo décorative (petite harpe blanche dans des voiles colorés) :
          alt vide, les lecteurs d'écran la passent. */}
      <div className="ht-ovale">
        <img src={img(PHOTO_DECO)} alt="" />
      </div>

      <div className="ht-texte">
        <p>
          La harpe thérapie est une approche de musique thérapeutique qui utilise la harpe,
          notamment pour favoriser la relaxation, réduire le stress et l’anxiété ressentis,
          soutenir l’expression émotionnelle ou encore améliorer le vécu d’une situation de soin
          ou d’accompagnement.
        </p>
        <p>
          Le/la praticien(ne) développe une écoute et un sens de l’observation fine de la
          personne et de son environnement et va adapter son jeu de harpe (choix des notes, du
          rythme, du répertoire ou de l’improvisation modale) afin de favoriser un dialogue
          musical sur le moment. La harpe ainsi mise au cœur des échanges devient cet
          intermédiaire qui tisse par sa présence et sa musique des liens entre le praticien et
          la personne bénéficiaire. Elle peut également créer cet espace qui invite les personnes
          à se reconnecter à soi et aux autres.
        </p>
        <p>
          La harpe-thérapie contemporaine s’inscrit dans la continuité d’usages ancestraux de la
          musique à des fins de réconfort et de soin. Elle puise ses racines dans diverses
          civilisations anciennes. La pratique sous sa nouvelle forme a vu le jour dans les
          années 1990 en Californie sous l’impulsion de Christina Tourin, harpiste,
          musicothérapeute et fondatrice de l’International Harp Therapy Program et continue à se
          faire connaître sur plusieurs continents et dans de nombreux pays tels que la Suisse.
        </p>
        <p>
          Une application plus spécialisée est la VibroAcoustic Harp Therapy, où les vibrations
          de la harpe sont transmises au corps, par exemple au moyen d’une chaise ou d’un
          dispositif adapté. Elle est explorée pour la détente, la perception corporelle, la
          douleur et la rééducation.
        </p>
      </div>

      {/* Liens externes : même cadre et même style que les liens de l'accueil */}
      <h2 className="ht-liens-titre">En savoir plus</h2>
      <section className="accueil-actions">
        <a
          className="lien-majuscules"
          href="https://harptherapyinternational.com/"
          target="_blank"
          rel="noopener"
        >
          International Harp Therapy Program
        </a>
        <a
          className="lien-majuscules"
          href="https://www.bing.com/videos/riverview/relatedvideo?q=reportage+harpeth%c3%a9rapie&mid=97DA0D9515FBD978E86197DA0D9515FBD978E861"
          target="_blank"
          rel="noopener"
        >
          Reportage sur la harpe thérapie
        </a>
      </section>
    </div>
  )
}

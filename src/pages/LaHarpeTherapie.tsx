import { img } from '../image.ts'

// Page « Harpe thérapie » : présentation de la pratique.
// Photos : une grande en haut, trois plus petites en dessous.
// "image" : fichier dans public/images/ ; "alt" : description de la photo.
const PHOTO_PRINCIPALE = {
  image: 'ht-atelier-harpe.jpg',
  alt: "Kimberlyne se penche vers une femme âgée et l'aide à poser les mains sur une harpe couchée sur ses genoux",
}

const PHOTOS = [
  {
    image: 'ht-bebe.png',
    alt: 'Kimberlyne près d’une harpe, souriant à un bébé qui tend la main vers les cordes',
  },
  {
    image: 'ht-duo-harpes.jpg',
    alt: 'Dans un salon, une personne joue d’une petite harpe blanche face à Kimberlyne à sa harpe',
  },
  {
    image: 'ht-chambre.jpg',
    alt: 'Kimberlyne joue de la harpe au chevet d’une dame âgée allongée dans son lit',
  },
]

export default function LaHarpeTherapie() {
  return (
    <div className="page harpe-therapie-intro">
      <h1 className="titre-page">La harpe au service du soin et du bien-être</h1>

      <div className="ht-photos">
        <img className="ht-photo-principale" src={img(PHOTO_PRINCIPALE.image)} alt={PHOTO_PRINCIPALE.alt} />
        <div className="ht-photos-rangee">
          {PHOTOS.map((photo) => (
            <img key={photo.image} src={img(photo.image)} alt={photo.alt} />
          ))}
        </div>
      </div>

      <div className="ht-texte">
        <p>
          La harpe thérapie est une approche de musique thérapeutique qui utilise la harpe,
          notamment pour réduire le stress et l’anxiété ressentis, favoriser la relaxation,
          soutenir l’expression émotionnelle ou encore améliorer le vécu d’une situation de soin
          ou d’accompagnement.
        </p>
        <p>
          Le/la praticien(ne) développe une écoute et un sens de l’observation fine de la
          personne et de son environnement afin d’adapter son jeu de harpe (choix des notes, du
          rythme, du répertoire ou de l’improvisation modale) afin de favoriser un dialogue
          musical sur le moment. La harpe ainsi mise au cœur des échanges devient cet
          intermédiaire qui tisse par sa présence et sa musique des liens entre le praticien et
          la personne bénéficiaire. Elle peut également créer cet espace qui invite les personnes
          à se reconnecter à soi et aux autres.
        </p>
        <p>
          La harpe-thérapie contemporaine s’inscrit dans la continuité d’usages ancestraux de la
          musique à des fins de réconfort et de soin. Elle puise ses racines dans divers
          civilisations anciennes. La pratique sous sa nouvelle forme a vu le jour dans les
          années 1990 en Californie sous l’impulsion de Christina Tourin, harpiste,
          musicothérapeute et fondatrice de l’International Harp Therapy Program et continue à se
          faire connaître sur plusieurs continents et dans nombreux pays tel que la Suisse.
        </p>
        <p>
          Une application plus spécialisée est la VibroAcoustic Harp Therapy, où les vibrations
          de la harpe sont transmises au corps, par exemple au moyen d’une chaise ou d’un
          dispositif adapté. Elle est explorée pour la détente, la perception corporelle, la
          douleur et la rééducation.
        </p>
        {/* À FAIRE : ajouter l'adresse du site (lien dans le PDF) dans href. */}
        <p className="ht-lien">
          <a href="#">International Harp Therapy Program - Harp Therapy International</a>
        </p>
      </div>
    </div>
  )
}

import { img } from '../image.ts'

export default function Bio() {
  return (
    <div className="bio">
      <h1 className="titre-page">Bio</h1>

      <section className="bio-haut">
        <img className="bio-photo" src={img('bio-portrait.png')} alt="Portrait de Kimberlyne" />

        <div className="bio-bonjour">
          <p>
            Bienvenue sur mon site ! En tant que praticienne en harpe thérapie, je suis
            profondément passionnée par toutes les formes d’art qui favorisent des échanges
            authentiques et non verbaux. Je crois que ces pratiques nous offrent un espace
            privilégié pour nous révéler pleinement, loin des attentes sociétales, et permettent
            de nous reconnecter à la vie qui nous anime.
            <br />
            Comme vous le découvrirez sur ce site, la harpe thérapie propose une multitude
            d’applications. Si vous souhaitez explorer cette pratique, je serai ravie de discuter
            de vos besoins et de votre projet.
          </p>
        </div>
      </section>

      <section className="bio-histoire">
        <h2>Mon histoire</h2>
        <p>
          Après plus de vingt ans passés dans le secteur bancaire, où j’ai acquis rigueur et
          expertise, j’ai toujours ressenti le besoin profond d’explorer un autre chemin, plus
          intime et créatif. D’abord tournée vers ma famille, ma curiosité et mon temps libre se
          sont ensuite portés vers la musique, passion qui a pris tout son sens avec la
          découverte de la harpe.
        </p>
        <p>
          Les rencontres avec des personnes sensibles à mes valeurs et à mes créations musicales
          ont été une révélation. Elles m’ont permis de réaliser à quel point la musique est un
          langage essentiel dans ma vie. Pourtant, je cherchais encore à donner plus de
          profondeur à cette expression.
        </p>
        <p>
          C’est alors que j’ai découvert la harpe thérapie, une voie qui permet d’ouvrir un
          dialogue au-delà des mots, offrant un moyen unique d’explorer et exprimer les
          émotions. L’expérience fut si riche que le désir de partager cette pratique
          s’est imposé à moi. Aujourd’hui, je souhaite mettre cette pratique au service de ceux
          qui, comme moi, ressentent le besoin de se connecter différemment, à travers la
          vibration profonde qu’apportent la musique et le son.
        </p>
      </section>

      <section className="bio-histoire bio-formation">
        <h2>Diplômes</h2>
        <ul>
          <li>
            Diplômée en harpe thérapie (2024) et certifiée par le{' '}
            <a href="https://www.nsbtm.org/find-a-therapeutic-musician" target="_blank" rel="noopener">
              National Standards Board for Therapeutic Musicians
            </a>{' '}
            – IHTP Practitioners – World
          </li>
          <li>
            Attestation en soin restructurant (2025)
            <p className="bio-formation-note">
              Les soins restructurants sont une approche relationnelle et tactile douce visant à
              réorganiser l’équilibre psychocorporel d’une personne en situation de
              vulnérabilité, afin de restaurer bien-être, calme et qualité de vie.
            </p>
          </li>
        </ul>

        <h3>Formations continues</h3>
        <ul>
          <li>
            Harpe et chant lyrique au Conservatoire populaire de Genève (Attestation de
            formation artistique acquise)
          </li>
          <li>Vibroacoustic Harp Therapy (en formation)</li>
        </ul>

        <h3>Développement personnel</h3>
        <ul>
          <li>Reiki niveau 1 (2024) et 2 (2026)</li>
          <li>PNL – Programmation neuro-linguistique (novembre 2026)</li>
        </ul>
      </section>
    </div>
  )
}

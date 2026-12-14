import { img, partition } from '../image.ts'

// Page « Partitions » : une carte par partition.
// Pour en ajouter une : mettre le PDF dans public/partitions/ et l'image de
// couverture (la première page du PDF, titre compris) dans public/images/,
// puis ajouter une entrée ci-dessous.
// Pour remplacer un PDF existant : garder le même nom de fichier et ajouter ou
// augmenter le numéro ici ('heaven.pdf?v=2', puis '?v=3'...). Sans cela, les
// navigateurs peuvent continuer à montrer l'ancienne version gardée en mémoire.
// "description" est facultative : laissez-la vide ('') pour ne rien afficher.
type Partition = {
  titre: string
  compositrice: string
  instrument: string
  pdf: string
  couverture: string
  description: string
}

const PARTITIONS: Partition[] = [
  {
    titre: 'Heaven',
    compositrice: 'Ngoc-Thuy Tu Cousinard',
    instrument: 'Harpe',
    pdf: 'heaven.pdf?v=2',
    couverture: 'partition-heaven.jpg',
    description: '[Description de la partition à écrire]',
  },
  {
    titre: 'Healing Souls',
    compositrice: 'Ngoc-Thuy Tu Cousinard',
    instrument: 'Harpe',
    pdf: 'healing-souls.pdf',
    couverture: 'partition-healing-souls.jpg',
    description: '[Description de la partition à écrire]',
  },
  {
    titre: 'Trust in My Love',
    compositrice: 'Ngoc-Thuy Tu Cousinard',
    instrument: 'Soprano et harpe',
    pdf: 'trust-in-my-love.pdf',
    couverture: 'partition-trust-in-my-love.jpg',
    description: '[Description de la partition à écrire]',
  },
  {
    titre: 'Un Corazón Valiente',
    compositrice: 'Ngoc-Thuy Tu Cousinard',
    instrument: 'Harpe',
    pdf: 'un-corazon-valiente.pdf',
    couverture: 'partition-un-corazon-valiente.jpg',
    description: '[Description de la partition à écrire]',
  },
  {
    titre: 'Voyage intérieur',
    compositrice: 'Ngoc-Thuy Tu Cousinard',
    instrument: 'Harpe',
    pdf: 'voyage-interieur.pdf',
    couverture: 'partition-voyage-interieur.jpg',
    description: '[Description de la partition à écrire]',
  },
]

export default function HarpSheets() {
  return (
    <div className="page partitions">
      <h1 className="titre-page">Partitions</h1>

      {PARTITIONS.map((p) => (
        <article key={p.pdf} className="partition">
          {/* La couverture (avec son titre) ouvre aussi le PDF */}
          <a
            className="partition-couverture"
            href={partition(p.pdf)}
            target="_blank"
            rel="noopener"
            aria-label={`Ouvrir la partition ${p.titre}`}
          >
            <img src={img(p.couverture)} alt="" />
          </a>

          <div className="partition-infos">
            <h2 className="partition-titre">{p.titre}</h2>
            <p className="partition-details">
              {p.instrument} · {p.compositrice}
            </p>
            {p.description && <p className="partition-description">{p.description}</p>}

            <div className="partition-boutons">
              <a className="partition-bouton" href={partition(p.pdf)} target="_blank" rel="noopener">
                Voir la partition
              </a>
              <a className="partition-bouton secondaire" href={partition(p.pdf)} download>
                Télécharger (PDF)
              </a>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

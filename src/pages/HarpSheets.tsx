import { img, partition } from '../image.ts'

// Page « Partitions » : une carte par partition.
// Pour en ajouter une : mettre le PDF dans public/partitions/ et l'image de
// couverture dans public/images/, puis ajouter une entrée ci-dessous.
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
    pdf: 'heaven.pdf',
    couverture: 'partition-heaven.jpg',
    description: '[Description de la partition à écrire]',
  },
]

export default function HarpSheets() {
  return (
    <div className="page partitions">
      <h1 className="titre-page">Partitions</h1>

      {PARTITIONS.map((p) => (
        <article key={p.pdf} className="partition">
          {/* La couverture ouvre aussi le PDF */}
          <a
            className="partition-couverture"
            href={partition(p.pdf)}
            target="_blank"
            rel="noopener"
            aria-label={`Ouvrir la partition ${p.titre}`}
          >
            <img src={img(p.couverture)} alt="" />
            <span className="partition-couverture-titre">{p.titre}</span>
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

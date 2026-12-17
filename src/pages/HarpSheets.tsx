import { img, partition } from '../image.ts'

// Page « Partitions » : une carte par partition.
// Pour en ajouter une : mettre le PDF dans public/partitions/ et l'image de
// couverture (la première page du PDF, titre compris) dans public/images/,
// puis ajouter une entrée ci-dessous.
// Pour remplacer un PDF existant : garder le même nom de fichier et ajouter ou
// augmenter le numéro ici ('heaven.pdf?v=2', puis '?v=3'...). Sans cela, les
// navigateurs peuvent continuer à montrer l'ancienne version gardée en mémoire.
// "instrument", "compositrice" et "description" sont facultatifs : laissez-les
// vides ('') pour ne rien afficher.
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
    compositrice: '',
    instrument: '',
    pdf: 'heaven.pdf?v=2',
    couverture: 'partition-heaven.jpg',
    description: '',
  },
  {
    titre: 'Healing Souls',
    compositrice: '',
    instrument: '',
    pdf: 'healing-souls.pdf',
    couverture: 'partition-healing-souls.jpg',
    description: '',
  },
  {
    titre: 'Trust in My Love',
    compositrice: '',
    instrument: '',
    pdf: 'trust-in-my-love.pdf',
    couverture: 'partition-trust-in-my-love.jpg',
    description: '',
  },
  {
    titre: 'Un Corazón Valiente',
    compositrice: '',
    instrument: '',
    pdf: 'un-corazon-valiente.pdf',
    couverture: 'partition-un-corazon-valiente.jpg',
    description: '',
  },
  {
    titre: 'Voyage intérieur',
    compositrice: '',
    instrument: '',
    pdf: 'voyage-interieur.pdf',
    couverture: 'partition-voyage-interieur.jpg',
    description: '',
  },
  {
    titre: 'Habanera Rose',
    compositrice: '',
    instrument: '',
    pdf: 'habanera-rose.pdf',
    couverture: 'partition-habanera-rose.jpg',
    description: '',
  },
  {
    titre: 'Dancing Angels',
    compositrice: '',
    instrument: '',
    pdf: 'dancing-angels.pdf',
    couverture: 'partition-dancing-angels.jpg',
    description: '',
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
            {(p.instrument || p.compositrice) && (
              <p className="partition-details">
                {[p.instrument, p.compositrice].filter(Boolean).join(' · ')}
              </p>
            )}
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

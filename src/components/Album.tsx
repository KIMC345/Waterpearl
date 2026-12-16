import { useRef, useState } from 'react'
import { img, video } from '../image.ts'
import { idYoutube } from '../videos.ts'

// Un élément de l'album : une photo, une vidéo YouTube ou un court MP4.
// "affiche" (facultatif) : image de public/images/ montrée avant la lecture.
// "entiere: true" (facultatif) : la photo est montrée en entier, sans être
// recadrée, sur un fond flou fait de la même photo. Utile pour une photo en
// hauteur ou de petite taille.
export type Media =
  | { image: string; alt: string; entiere?: boolean }
  | { youtube: string; titre: string; affiche?: string }
  | { fichier: string; titre: string; affiche?: string }

function Lecteur({ m }: { m: Exclude<Media, { image: string }> }) {
  if ('fichier' in m) {
    return <video className="album-media" src={video(m.fichier)} title={m.titre} controls autoPlay />
  }
  // youtube-nocookie : pas de cookies publicitaires avant la lecture
  return (
    <iframe
      className="album-media"
      src={`https://www.youtube-nocookie.com/embed/${idYoutube(m.youtube)}?autoplay=1`}
      title={m.titre}
      allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  )
}

// Photos et vidéos à faire défiler (flèches, points, ou glisser du doigt).
// Avec un seul élément, les flèches et les points ne s'affichent pas.
export default function Album({ medias }: { medias: Media[] }) {
  const piste = useRef<HTMLDivElement>(null)
  const [actif, setActif] = useState(0)
  const [enLecture, setEnLecture] = useState<number | null>(null)

  const aller = (i: number) => {
    const el = piste.current
    if (el) el.scrollTo({ left: i * el.clientWidth })
  }

  // Suit le défilement ; une vidéo en cours s'arrête quand on la quitte.
  const suivre = () => {
    const el = piste.current
    if (!el || !el.clientWidth) return
    const i = Math.round(el.scrollLeft / el.clientWidth)
    if (i !== actif) {
      setActif(i)
      setEnLecture(null)
    }
  }

  return (
    <div className="album">
      <div className="album-piste" ref={piste} onScroll={suivre}>
        {medias.map((m, i) => (
          <div key={i} className="album-element" inert={i !== actif}>
            {'image' in m && m.entiere ? (
              <div className="album-entiere">
                <img className="album-fond" src={img(m.image)} alt="" />
                <img className="album-media" src={img(m.image)} alt={m.alt} />
              </div>
            ) : 'image' in m ? (
              <img className="album-media" src={img(m.image)} alt={m.alt} />
            ) : enLecture === i ? (
              <Lecteur m={m} />
            ) : (
              <button
                type="button"
                className="album-bouton"
                aria-label={`Lire la vidéo : ${m.titre}`}
                onClick={() => setEnLecture(i)}
              >
                {m.affiche ? (
                  <img className="album-media" src={img(m.affiche)} alt="" />
                ) : (
                  <span className="album-media image-vide" />
                )}
                <span className="album-lire">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 4v16l13-8z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
        ))}
      </div>

      {medias.length > 1 && (
        <>
          {actif > 0 && (
            <button
              type="button"
              className="album-fleche precedent"
              aria-label="Photo ou vidéo précédente"
              onClick={() => aller(actif - 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg>
            </button>
          )}
          {actif < medias.length - 1 && (
            <button
              type="button"
              className="album-fleche suivant"
              aria-label="Photo ou vidéo suivante"
              onClick={() => aller(actif + 1)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg>
            </button>
          )}
          {enLecture === null && (
            <div className="album-points" aria-hidden="true">
              {medias.map((_, i) => (
                <span key={i} className={i === actif ? 'actif' : undefined} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

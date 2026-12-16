import { useLayoutEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router-dom'

// Après un clic sur un lien du site, la page visée s'ouvre tout en haut
// (même si on clique sur un lien vers la page où l'on est déjà).
// Avec les boutons Précédent / Suivant du navigateur, on ne remonte pas :
// le navigateur reprend là où on en était.
export default function RetourEnHaut() {
  const { key } = useLocation()
  const type = useNavigationType()

  useLayoutEffect(() => {
    if (type !== 'POP') window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [key, type])

  return null
}

// Page Contact.
// À FAIRE : remplacer les textes entre crochets par les vraies coordonnées.
export default function Contact() {
  return (
    <div className="page contact">
      <h1 className="titre-page">Contact</h1>

      <div className="contact-texte">
        <p>[Texte d'introduction à écrire]</p>

        <ul className="contact-liste">
          <li>
            <span className="contact-etiquette">E-mail</span>
            [adresse e-mail]
          </li>
          <li>
            <span className="contact-etiquette">Téléphone</span>
            [numéro de téléphone]
          </li>
        </ul>

        <h2 className="contact-etiquette">Mes lieux d’intervention</h2>
        <ul className="contact-lieux">
          <li>EMS Fort-Barreau – 2024-2025</li>
          <li>EMS des Tilleuls – 2024 à aujourd’hui</li>
          <li>
            Yoga Samadhi (Espace Renaissance) / Yoga Flamme (Genève) / Espace Moonflow – 2023 à
            aujourd’hui
          </li>
          <li>Musée d’Ariana (Arts pour tous)</li>
          <li>Maison de Tara (à venir)</li>
          <li>CHUV (à venir)</li>
          <li>Ecole Steiner ou Montessori (à venir)</li>
        </ul>
      </div>
    </div>
  )
}

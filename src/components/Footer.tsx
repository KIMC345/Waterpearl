export default function Footer() {
  return (
    <footer>
      {/* Même logo que dans le bandeau du haut (public/logo.png) */}
      <img className="pied-logo" src={`${import.meta.env.BASE_URL}logo.png`} alt="" />
      <p>
        © {new Date().getFullYear()} — Waterpearl Harp
      </p>
    </footer>
  )
}

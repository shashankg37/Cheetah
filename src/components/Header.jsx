import './Header.css'

export default function Header() {
  return (
    <header className="site-header" aria-label="Decorative sunflower collage header">
      <img
        className="site-header-img"
        src="/header_sunflowers.png"
        alt="Blooming sunflowers and botanical collage"
        draggable={false}
      />
    </header>
  )
}


function Header() {
  return (
    <header className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <a href="#inicio" className="text-2xl font-bold text-slate-900">
          JNA<span className="text-amber-600">INMOBILIARIA</span>
        </a>

        {/* MENU */}
        <nav className="hidden md:flex items-center gap-8 text-sm text-slate-700">
          <a href="#inicio" className="hover:text-amber-600">Inicio</a>
          <a href="#servicios" className="hover:text-amber-600">Servicios</a>
          <a href="#proyectos" className="hover:text-amber-600">Proyectos</a>
          <a href="#proyectos" className="hover:text-amber-600">Cotizador</a>
          <a href="#nosotros" className="hover:text-amber-600">Nosotros</a>
        </nav>

        {/* CONTACTO */}
        <a
          href="#contacto"
          className="bg-amber-600 text-white px-5 py-3 rounded-md text-sm hover:bg-amber-700 transition"
        >
          Contáctanos
        </a>

      </div>
    </header>
  )
}

export default Header

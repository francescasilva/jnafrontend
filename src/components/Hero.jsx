
function Hero() {
  return (
    <section
      id="inicio"
      className="bg-slate-950 text-white py-20 px-6"
    >
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* INFORMACIÓN */}
        <div>
          <span className="text-amber-400 uppercase text-sm tracking-widest">
            Estudio de arquitectura
          </span>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-5">
            Diseñamos espacios
            <span className="text-amber-400"> para vivir mejor.</span>
          </h1>

          <p className="text-slate-300 mt-6 leading-relaxed max-w-lg">
            Creamos propuestas arquitectónicas y diseños de interiores
            que combinan funcionalidad, estética y personalidad.
          </p>

          <div className="flex flex-wrap gap-4 mt-8">
            <a
              href="#contacto"
              className="bg-amber-500 text-slate-950 px-6 py-3 rounded-md font-semibold hover:bg-amber-400 transition"
            >
              Solicitar asesoría
            </a>

            <a
              href="#proyectos"
              className="border border-white/40 px-6 py-3 rounded-md hover:bg-white hover:text-slate-950 transition"
            >
              Ver proyectos
            </a>
          </div>
        </div>

        {/* FORMULARIO */}
        <div className="bg-white text-slate-900 rounded-xl p-7 shadow-xl">
          <h2 className="text-2xl font-bold">
           Recibe tu cotización gratis
          </h2> 

          <p className="text-slate-500 text-sm mt-2">
            Solicita una primera asesoría con nuestro equipo.
          </p>

          <form className="mt-6 space-y-4">
            <input
              type="text"
              placeholder="Nombre completo"
              className="w-full border border-slate-200 rounded-md p-3 outline-none focus:border-amber-500"
            />

            <input
              type="tel"
              placeholder="Número de celular"
              className="w-full border border-slate-200 rounded-md p-3 outline-none focus:border-amber-500"
            />

            <select
              defaultValue=""
              className="w-full border border-slate-200 rounded-md p-3 outline-none focus:border-amber-500"
            >
              <option value="" disabled>
                ¿Qué servicio necesitas?
              </option>
              <option>Diseño arquitectónico</option>
              <option>Diseño de interiores</option>
              <option>Ambos servicios</option>
            </select>

            <textarea
              placeholder="Cuéntanos brevemente sobre tu proyecto"
              rows="3"
              className="w-full border border-slate-200 rounded-md p-3 outline-none focus:border-amber-500 resize-none"
            />

            <button
              type="button"
              className="w-full bg-amber-500 text-slate-950 font-semibold py-3 rounded-md hover:bg-amber-400 transition"
            >
              Solicitar cotización
            </button>
          </form>
        </div>

      </div>
    </section>
  )
}

export default Hero

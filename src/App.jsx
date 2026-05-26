// EASTER MOON OFFICIAL WEBSITE
// LISTO PARA SUBIR A VERCEL / NETLIFY
//
// INSTRUCCIONES RAPIDAS:
// 1. Crear proyecto en Next.js o Vite
// 2. Pegar este archivo como page.jsx o App.jsx
// 3. Ejecutar npm install
// 4. Ejecutar npm run dev
// 5. Subir a Vercel y conectar dominio
//
// DOMINIOS RECOMENDADOS:
// eastermoonmusic.com
// eastermoon.mx
// eastermoonband.com
//
// COSAS EDITABLES:
// - Integrantes
// - Fechas de shows
// - Spotify
// - Fotos
// - Redes sociales
// - Colores
// - Textos
//
// STACK:
// React + TailwindCSS
// Compatible con Vercel
// Responsive
// SEO Ready
//
export default function EasterMoonWebsite() {
  const members = [
    { name: 'Miguel Reynoso', role: 'Bajo' },
    { name: 'Carlos Ramírez', role: 'Guitarra Rítmica' },
    { name: 'Juan Pablo Reyes', role: 'Batería' },
    { name: 'Hazel Ballesteros', role: 'Guitarra Líder' },
  ];

  const songs = [
    'Mandala',
    'Turkish Soul',
    'Levitating',
    'GREAT SMOKY',
  ];

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 text-center bg-gradient-to-b from-black via-purple-950 to-black">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.6),transparent_60%)]" />

        <div className="relative z-10 max-w-5xl">
          <p className="uppercase tracking-[0.4em] text-purple-300 text-sm mb-4">
            Funk Psicodélico • Cosmic Groove • México
          </p>

          <h1 className="text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
            Easter Moon
          </h1>

          <p className="text-lg md:text-2xl text-zinc-300 max-w-3xl mx-auto leading-relaxed mb-8">
            Sonidos cósmicos, grooves hipnóticos y atmósferas psicodélicas.
            Easter Moon mezcla funk, jazz y energía espacial en una experiencia
            inmersiva para escenarios y festivales.
          </p>

          <div className="flex flex-wrap gap-4 justify-center">
            <a
              href="#music"
              className="px-8 py-4 rounded-2xl bg-purple-600 hover:bg-purple-500 transition text-lg font-semibold shadow-2xl"
            >
              Escuchar Ahora
            </a>

            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl border border-purple-400 hover:bg-purple-400/10 transition text-lg"
            >
              Contrataciones
            </a>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-6">La Experiencia</h2>

          <p className="text-zinc-300 text-lg leading-relaxed mb-6">
            Easter Moon nace de la exploración musical entre el funk
            psicodélico, el jazz y la improvisación atmosférica. La banda crea
            paisajes sonoros que mezclan ritmos hipnóticos, guitarras espaciales
            y energía en vivo.
          </p>

          <p className="text-zinc-400 leading-relaxed">
            Inspirados por sonidos vintage y modernos, cada presentación busca
            transportar al público a un viaje cósmico lleno de groove.
          </p>
        </div>

        <div className="relative">
          <div className="aspect-square rounded-[2rem] bg-gradient-to-br from-purple-700 via-fuchsia-500 to-cyan-400 blur-2xl opacity-30 absolute inset-0" />

          <div className="relative rounded-[2rem] border border-white/10 bg-zinc-900/60 backdrop-blur-xl p-8 shadow-2xl">
            <h3 className="text-2xl font-bold mb-6">Integrantes</h3>

            <div className="space-y-4">
              {members.map((member) => (
                <div
                  key={member.name}
                  className="flex items-center justify-between border-b border-white/10 pb-3"
                >
                  <span className="font-semibold text-lg">{member.name}</span>
                  <span className="text-purple-300">{member.role}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* MUSIC */}
      <section
        id="music"
        className="py-24 px-6 bg-gradient-to-b from-black to-purple-950/40"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Triple Cosmic Sounds</h2>
            <p className="text-zinc-400 text-lg">
              Explora el universo sonoro de Easter Moon.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-[2rem] border border-white/10 bg-zinc-900/60 p-8 backdrop-blur-xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Canciones Destacadas</h3>

              <div className="space-y-4">
                {songs.map((song, index) => (
                  <div
                    key={song}
                    className="flex items-center justify-between rounded-xl bg-white/5 px-5 py-4 hover:bg-white/10 transition"
                  >
                    <span className="text-zinc-400">0{index + 1}</span>
                    <span className="font-medium">{song}</span>
                    <span className="text-purple-300">▶</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] border border-white/10 bg-zinc-900/60 p-8 backdrop-blur-xl shadow-2xl">
              <h3 className="text-2xl font-bold mb-6">Spotify</h3>

              <div className="aspect-video rounded-2xl overflow-hidden border border-white/10">
                <iframe
                  style={{ borderRadius: '12px' }}
                  src="https://open.spotify.com/embed/album/4lFnlSg6xWEm4rOaU6eC1U?utm_source=generator"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen=""
                  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                  loading="lazy"
                  title="Spotify Player"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Galería Cósmica</h2>
          <p className="text-zinc-400 text-lg">
            Agrega aquí fotos profesionales, backstage y shows en vivo.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div
              key={item}
              className="aspect-square rounded-[2rem] bg-gradient-to-br from-purple-800/40 via-fuchsia-600/20 to-cyan-400/20 border border-white/10 flex items-center justify-center text-zinc-500 text-lg hover:scale-[1.02] transition duration-300"
            >
              Foto / Visual {item}
            </div>
          ))}
        </div>
      </section>

      {/* SHOWS */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6">Próximos Shows</h2>

          <div className="space-y-6 mt-12">
            {[
              ['Foro Indie Rocks', 'CDMX', '12 Junio 2026'],
              ['Festival Cósmico', 'Guadalajara', '29 Junio 2026'],
              ['Luna Sessions', 'Toluca', '18 Julio 2026'],
            ].map(([venue, city, date]) => (
              <div
                key={venue}
                className="flex flex-col md:flex-row items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
              >
                <div>
                  <h3 className="text-2xl font-bold">{venue}</h3>
                  <p className="text-zinc-400">{city}</p>
                </div>

                <div className="text-purple-300 text-lg font-semibold mt-4 md:mt-0">
                  {date}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto rounded-[2rem] border border-white/10 bg-gradient-to-br from-purple-950/70 to-black p-10 text-center shadow-2xl">
          <h2 className="text-5xl font-bold mb-6">Contacto</h2>

          <p className="text-zinc-300 text-lg mb-10 max-w-2xl mx-auto">
            Disponible para festivales, venues, eventos privados y colaboraciones.
          </p>

          <div className="grid md:grid-cols-3 gap-6 text-left">
            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <h3 className="font-bold text-xl mb-2">Instagram</h3>
              <p className="text-zinc-400">@eastermoonmusic</p>
            </div>

            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <h3 className="font-bold text-xl mb-2">Email</h3>
              <p className="text-zinc-400">booking@eastermoon.mx</p>
            </div>

            <div className="rounded-2xl bg-white/5 p-6 border border-white/10">
              <h3 className="font-bold text-xl mb-2">Spotify</h3>
              <p className="text-zinc-400">Easter Moon</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 px-6 text-center text-zinc-500">
        © 2026 Easter Moon — Cosmic Sounds From Mexico
      </footer>
    </div>
  );
}

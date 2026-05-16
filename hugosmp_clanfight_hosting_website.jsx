export default function HugoSMPWebsite() {
  const fights = [
    {
      clan1: 'ShadowClan',
      clan2: 'DragonForce',
      time: '18:00 Uhr',
      date: '16. Mai 2026',
      map: 'Arena Nether'
    },
    {
      clan1: 'NightRaid',
      clan2: 'PixelWarriors',
      time: '20:30 Uhr',
      date: '17. Mai 2026',
      map: 'Ice Valley'
    }
  ]

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-sans">
      <header className="border-b border-zinc-800 bg-zinc-900/70 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/mnt/data/1f5b4bebbfe612413f9afd73046f37897c52b4cc (1).png"
              alt="HugoSMP Logo"
              className="w-20 h-20 object-contain drop-shadow-2xl"
            />

            <h1 className="text-3xl font-black text-red-500 tracking-wide">
              HugoSMP
            </h1>
          </div>

          <nav className="flex gap-6 text-sm md:text-base">
            <a href="#home" className="hover:text-green-400 transition">Home</a>
            <a href="#fights" className="hover:text-green-400 transition">Clan Fights</a>
            <a href="#host" className="hover:text-green-400 transition">Fight hosten</a>
            <a href="#rules" className="hover:text-green-400 transition">Regeln</a>
          </nav>
        </div>
      </header>

      <section
        id="home"
        className="relative overflow-hidden py-28 px-6 text-center"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-green-500/10 to-transparent" />

        <div className="relative max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            HugoSMP Clan Fight Hosting
          </h2>

          <div className="space-y-4 mb-10">
            <p className="text-zinc-300 text-lg md:text-xl">
              Erstelle Clan Battles, fordere andere Teams heraus und kämpfe um den Sieg.
            </p>

            
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-green-500 hover:bg-green-400 transition px-8 py-4 rounded-2xl font-bold text-black text-lg shadow-lg shadow-green-500/20">
              Fight erstellen
            </button>

            <button className="border border-zinc-700 hover:border-green-400 hover:text-green-400 transition px-8 py-4 rounded-2xl font-bold text-lg">
              Discord beitreten
            </button>
          </div>
        </div>
      </section>

      <section id="fights" className="max-w-7xl mx-auto px-6 py-20">
        <div className="flex items-center justify-between mb-10">
          <h3 className="text-4xl font-black">Aktive Clan Fights</h3>

          <span className="bg-green-500/20 text-green-400 px-4 py-2 rounded-xl text-sm font-bold">
            LIVE MATCHES
          </span>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {fights.map((fight, index) => (
            <div
              key={index}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8 hover:border-green-500 transition shadow-xl"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="bg-red-500/20 text-red-400 px-3 py-1 rounded-lg text-sm font-bold">
                  PVP
                </span>

                <span className="text-zinc-400 text-sm">
                  {fight.date}
                </span>
              </div>

              <div className="text-center mb-8">
                <h4 className="text-3xl font-black text-green-400 mb-2">
                  {fight.clan1}
                </h4>

                <p className="text-zinc-500 text-xl font-bold mb-2">VS</p>

                <h4 className="text-3xl font-black text-blue-400">
                  {fight.clan2}
                </h4>
              </div>

              <div className="space-y-2 text-zinc-300 mb-8">
                <p>
                  <span className="font-bold text-white">Zeit:</span> {fight.time}
                </p>

                <p>
                  <span className="font-bold text-white">Map:</span> {fight.map}
                </p>
              </div>

              <button className="w-full bg-green-500 hover:bg-green-400 transition text-black font-black py-4 rounded-2xl">
                Fight ansehen
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="host" className="bg-zinc-900 border-y border-zinc-800 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h3 className="text-4xl font-black text-center mb-12">
            Clan Fight hosten
          </h3>

          <div className="bg-zinc-950 border border-zinc-800 rounded-3xl p-8 space-y-6 shadow-2xl">
            <div>
              <label className="block mb-2 font-bold text-zinc-300">
                Clan Name
              </label>
              <input
                type="text"
                placeholder="z.B ShadowClan"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-green-500"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold text-zinc-300">
                Gegnerischer Clan
              </label>
              <input
                type="text"
                placeholder="z.B DragonForce"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-green-500"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block mb-2 font-bold text-zinc-300">
                  Datum
                </label>
                <input
                  type="date"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-green-500"
                />
              </div>

              <div>
                <label className="block mb-2 font-bold text-zinc-300">
                  Uhrzeit
                </label>
                <input
                  type="time"
                  className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-green-500"
                />
              </div>
            </div>

            <div>
              <label className="block mb-2 font-bold text-zinc-300">
                Arena / Map
              </label>
              <input
                type="text"
                placeholder="z.B Nether Arena"
                className="w-full bg-zinc-900 border border-zinc-700 rounded-2xl px-4 py-4 focus:outline-none focus:border-green-500"
              />
            </div>

            <button className="w-full bg-green-500 hover:bg-green-400 transition text-black font-black py-4 rounded-2xl text-lg shadow-lg shadow-green-500/20">
              Clan Fight veröffentlichen
            </button>
          </div>
        </div>
      </section>

      <section id="rules" className="max-w-5xl mx-auto px-6 py-20">
        <h3 className="text-4xl font-black mb-10 text-center">
          HugoSMP Regeln
        </h3>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-2xl font-black text-green-400 mb-4">
              Fair Play
            </h4>

            <p className="text-zinc-300">
              Keine Hacks oder unerlaubten Mods während Clan Fights.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-2xl font-black text-green-400 mb-4">
              Respekt
            </h4>

            <p className="text-zinc-300">
              Kein Toxic Verhalten gegenüber anderen Spielern.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6">
            <h4 className="text-2xl font-black text-green-400 mb-4">
              Streaming
            </h4>

            <p className="text-zinc-300">
              Clan Fights dürfen live gestreamt und aufgenommen werden.
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-zinc-800 py-10 text-center text-zinc-500">
        © 2026 HugoSMP • Clan Fight System
      </footer>
    </div>
  )
}

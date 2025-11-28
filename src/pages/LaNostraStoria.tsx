import { Leaf, Sparkles, Heart, Sprout } from 'lucide-react';

export default function LaNostraStoria() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pt-20">
      <section className="relative h-[360px] sm:h-[420px] overflow-hidden">
        <img
          src="/le%20nostre%20colline.jpg"
          alt="Le nostre colline"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        <div className="relative max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">La nostra storia</h1>
            <div className="h-1 w-24 bg-white mb-6"></div>
            <p className="text-lg sm:text-xl text-gray-200 max-w-2xl">
              Nata tra le dolci colline fiorentine, BiOrtino Officinalis affonda le sue radici in un luogo dove la natura è ancora autentica e generosa. 
              Qui, la passione per la terra si trasmette da generazioni, dando vita a un progetto che unisce tradizione e innovazione: 
              coltivare erbe officinali e ulivi con metodi biologici e rigenerativi, nel pieno rispetto della biodiversità.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10 shadow-lg">
            <h2 className="text-3xl font-bold mb-4">Radici e visione</h2>
            <div className="h-1 w-20 bg-white mb-6"></div>
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              Ogni scelta nasce dal rispetto per i cicli naturali. Coltiviamo con cura, 
              raccogliamo a mano e frangiamo entro poche ore per preservare aromi e qualità.
            </p>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="bg-black/40 rounded-xl p-6 border border-white/10">
                <Leaf className="w-8 h-8 text-white mb-2" />
                <h3 className="text-white font-semibold mb-1">Agricoltura rigenerativa</h3>
                <p className="text-gray-300 text-sm">Pratiche che nutrono il suolo e la biodiversità.</p>
              </div>
              <div className="bg-black/40 rounded-xl p-6 border border-white/10">
                <Sparkles className="w-8 h-8 text-white mb-2" />
                <h3 className="text-white font-semibold mb-1">Qualità artigianale</h3>
                <p className="text-gray-300 text-sm">Filiera corta e attenzione ad ogni dettaglio.</p>
              </div>
              <div className="bg-black/40 rounded-xl p-6 border border-white/10">
                <Heart className="w-8 h-8 text-white mb-2" />
                <h3 className="text-white font-semibold mb-1">Passione e cura</h3>
                <p className="text-gray-300 text-sm">Produzioni limitate, pensate per chi ama l’eccellenza.</p>
              </div>
              <div className="bg-black/40 rounded-xl p-6 border border-white/10">
                <Sprout className="w-8 h-8 text-white mb-2" />
                <h3 className="text-white font-semibold mb-1">Futuro sostenibile</h3>
                <p className="text-gray-300 text-sm">Impegno continuo per un territorio vivo e sano.</p>
              </div>
            </div>
          </div>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10">
            <img src="/IMG_2952.jpg" alt="Paesaggio" className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-white mb-8">Dal campo al frantoio</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
              <p className="text-4xl font-bold mb-2">1</p>
              <p className="text-gray-300">Cura degli ulivi</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
              <p className="text-4xl font-bold mb-2">2</p>
              <p className="text-gray-300">Raccolta manuale</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
              <p className="text-4xl font-bold mb-2">3</p>
              <p className="text-gray-300">Trasporto immediato</p>
            </div>
            <div className="bg-white/5 p-6 rounded-xl border border-white/10 text-center">
              <p className="text-4xl font-bold mb-2">4</p>
              <p className="text-gray-300">Frangitura entro 8 ore</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

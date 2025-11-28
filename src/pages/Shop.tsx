import ProductSlider from '../components/ProductSlider';
import Footer from '../components/Footer';

export default function Shop() {
  const bundles = [
    { title: 'Degustazione', size: '250 ml', price: '€8', note: 'Perfetto per regali' },
    { title: 'Classico', size: '500 ml', price: '€14', note: "Uso quotidiano in cucina" },
    { title: 'Famiglia', size: '3 litri', price: '€60', note: 'Convenienza e scorta' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pt-20">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Shop</h1>
          <div className="h-1 w-24 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300">Scegli il formato ideale e contattaci per ordinare.</p>
        </div>
      </section>

      <ProductSlider />

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold mb-8">Proposte</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            {bundles.map((b, i) => (
              <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/10 shadow-lg text-center">
                <h3 className="text-white text-xl font-semibold mb-2">{b.title}</h3>
                <p className="text-gray-300 mb-4">{b.size}</p>
                <p className="text-2xl font-bold text-white mb-2">{b.price}</p>
                <p className="text-gray-400 text-sm mb-6">{b.note}</p>
                <a
                  href="https://www.instagram.com/biortino/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white hover:bg-gray-100 text-gray-900 px-5 py-2 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Contattaci su Instagram
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-6">
          <div className="bg-black/40 rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-2">Raccolta e frangitura</h3>
            <p className="text-gray-300 text-sm">Olive raccolte a mano e frante entro 8 ore per preservare aromi e qualità.</p>
          </div>
          <div className="bg-black/40 rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-2">Conservazione</h3>
            <p className="text-gray-300 text-sm">Imbottigliamento accurato e stoccaggio controllato per garantire freschezza.</p>
          </div>
          <div className="bg-black/40 rounded-2xl p-8 border border-white/10">
            <h3 className="text-xl font-semibold text-white mb-2">Spedizioni</h3>
            <p className="text-gray-300 text-sm">Confezioni protette e spedizioni rapide. Contattaci per costi e tempistiche.</p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

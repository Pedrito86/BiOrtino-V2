import { Leaf, Sprout, Wind, Heart } from 'lucide-react';

export default function OrganicFarming() {
  const features = [
    {
      icon: Sprout,
      title: 'Composti Naturali',
      description: 'Utilizziamo solo composti organici per nutrire il terreno'
    },
    {
      icon: Leaf,
      title: 'Biodiversità',
      description: 'Promuoviamo la diversità naturale dell\'ecosistema'
    },
    {
      icon: Wind,
      title: 'Recupero dei Suoli',
      description: 'Rigenerazione attiva del terreno attraverso pratiche sostenibili'
    },
    {
      icon: Heart,
      title: 'Rispetto dei Cicli Naturali',
      description: 'Seguiamo i ritmi della natura senza forzature'
    }
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Agricoltura che nutre la terra
          </h2>
          <div className="h-1 w-24 bg-white mx-auto mb-8"></div>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
            L'azienda BiOrtino Officinalis coltiva erbe officinali e ulivi seguendo esclusivamente metodi organici e rigenerativi.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white/5 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-white/10"
              >
                <div className="bg-white w-16 h-16 rounded-full flex items-center justify-center mb-4 border border-white/20 shadow-sm">
                  <Icon className="w-8 h-8 text-gray-900" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-black/40 text-white rounded-2xl p-8 sm:p-12 shadow-2xl border border-white/10">
          <h3 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
            Il nostro impegno per la sostenibilità
          </h3>
          <div className="grid sm:grid-cols-3 gap-6 text-center">
            <div className="border-r border-white/10 last:border-r-0 px-4">
              <p className="text-4xl font-bold mb-2">0</p>
              <p className="text-gray-300">Pesticidi Chimici</p>
            </div>
            <div className="border-r border-white/10 last:border-r-0 px-4">
              <p className="text-4xl font-bold mb-2">100%</p>
              <p className="text-gray-300">Metodi Organici</p>
            </div>
            <div className="px-4">
              <p className="text-4xl font-bold mb-2">∞</p>
              <p className="text-gray-300">Rispetto per la Natura</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

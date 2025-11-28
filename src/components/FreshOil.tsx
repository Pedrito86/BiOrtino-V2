import { Clock, Droplet, Award, Sparkles } from 'lucide-react';

export default function FreshOil() {
  const benefits = [
    {
      icon: Clock,
      title: 'Franto entro 8 ore',
      description: 'Dalla raccolta alla frangitura in tempi record'
    },
    {
      icon: Droplet,
      title: 'Ricco di Polifenoli',
      description: 'Proprietà nutrizionali preservate al massimo'
    },
    {
      icon: Award,
      title: 'Qualità Premium',
      description: 'Olio extravergine di eccellenza'
    },
    {
      icon: Sparkles,
      title: 'Aromi Intensi',
      description: 'Profumo e sapore inconfondibili'
    }
  ];

  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Olio Extravergine franto entro 8 ore dalla raccolta
            </h2>
            <div className="h-1 w-24 bg-white mb-8"></div>

            <p className="text-xl sm:text-2xl text-gray-300 mb-6 leading-relaxed">
              Il punto di forza dell'olio BiOrtino Officinalis è la <span className="font-semibold text-white">freschezza assoluta</span>:
            </p>

            <ul className="space-y-4 mb-8">
              <li className="flex items-start">
                <span className="flex-shrink-0 w-7 h-7 bg-white rounded-full flex items-center justify-center mr-3 mt-1 border border-white/30">
                  <span className="text-gray-900 text-base">✓</span>
                </span>
                <span className="text-gray-300 text-lg sm:text-xl">Le olive vengono raccolte <strong>manualmente</strong></span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-7 h-7 bg-white rounded-full flex items-center justify-center mr-3 mt-1 border border-white/30">
                  <span className="text-gray-900 text-base">✓</span>
                </span>
                <span className="text-gray-300 text-lg sm:text-xl">Trasportate <strong>immediatamente</strong> al frantoio</span>
              </li>
              <li className="flex items-start">
                <span className="flex-shrink-0 w-7 h-7 bg-white rounded-full flex items-center justify-center mr-3 mt-1 border border-white/30">
                  <span className="text-gray-900 text-base">✓</span>
                </span>
                <span className="text-gray-300 text-lg sm:text-xl">Frante <strong>entro 8 ore</strong> per preservare aromi, polifenoli e qualità nutrizionali</span>
              </li>
            </ul>

            <div className="bg-white/10 border-l-4 border-white/30 p-7 rounded-r-xl shadow-md">
              <p className="text-white italic font-semibold text-xl sm:text-2xl leading-relaxed">
                Questa pratica garantisce un olio <strong>intenso</strong>, <strong>profumato</strong>, <strong>ricco</strong> e perfettamente <strong>integro</strong>.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/olio-extravergine.jpg"
                alt="Olio extravergine d'oliva"
                className="w-full h-auto"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;
                return (
                  <div key={index} className="bg-white/5 p-4 rounded-lg border border-white/10 shadow-md">
                    <Icon className="w-8 h-8 text-white mb-2" />
                    <h4 className="font-semibold text-white text-sm mb-1">{benefit.title}</h4>
                    <p className="text-xs text-gray-300">{benefit.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

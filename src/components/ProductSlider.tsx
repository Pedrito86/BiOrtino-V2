import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface Product {
  size: string;
  description: string;
  image: string;
  color: string;
}

export default function ProductSlider() {
  const products: Product[] = [
    {
      size: '100 ml',
      description: 'Formato degustazione perfetto per bomboniere e regali speciali',
      image: '/100ml.jpg',
      color: 'from-gray-50 to-gray-100'
    },
    {
      size: '250 ml',
      description: 'Ideale per regali o per chi vuole scoprire la qualità del nostro olio',
      image: '/250ml.jpg',
      color: 'from-gray-50 to-gray-100'
    },
    {
      size: '500 ml',
      description: "Il formato classico perfetto per l'uso quotidiano in cucina" ,
      image: '/500ml.jpg',
      color: 'from-gray-50 to-gray-100'
    },
    {
      size: '750 ml',
      description: 'Formato generoso ideale per chi consuma regolarmente olio di qualità',
      image: '/750ml.jpg',
      color: 'from-gray-50 to-gray-100'
    },
    {
      size: '3 litri',
      description: 'Soluzione conveniente per famiglie e consumatori abituali',
      image: '/3lt.jpg',
      color: 'from-gray-50 to-gray-100'
    },
    {
      size: '5 litri',
      description: "Scorta ideale per tutto l'anno con il miglior rapporto qualità-prezzo",
      image: '/5lt.jpg',
      color: 'from-gray-50 to-gray-100'
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % products.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + products.length) % products.length);
  };

  return (
    <section id="prodotti" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            I Nostri Formati
          </h2>
          <div className="h-1 w-24 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300">
            Scegli il formato perfetto per le tue esigenze
          </p>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <div className="overflow-hidden rounded-2xl shadow-2xl">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {products.map((product, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  <div className={`bg-gradient-to-br from-gray-900 to-gray-800 p-8 sm:p-12 min-h-[600px] flex flex-col items-center justify-center`}>
                    <div className="bg-white/5 rounded-xl shadow-lg p-6 max-w-lg w-full border border-white/10 overflow-hidden">
                      <div className="mb-6 flex justify-center group">
                        <img
                          src={product.image}
                          alt={`Bottiglia ${product.size}`}
                          className="h-80 sm:h-96 w-auto object-contain rounded-xl shadow-xl transform-gpu transition-transform duration-500 ease-out hover:scale-[2] group-hover:scale-[2] hover:shadow-2xl"
                        />
                      </div>
                      <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3 text-center">
                        {product.size}
                      </h3>
                      <p className="text-gray-300 text-center leading-relaxed text-sm sm:text-base">
                        {product.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Prodotto precedente"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-gray-100 text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110"
            aria-label="Prodotto successivo"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          <div className="flex justify-center gap-2 mt-8">
            {products.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? 'bg-white w-8'
                    : 'bg-white/40 w-3 hover:bg-white/60'
                }`}
                aria-label={`Vai al prodotto ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

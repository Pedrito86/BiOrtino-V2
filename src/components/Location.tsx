import { MapPin, Phone, Clock, Instagram } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-20 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Vieni a trovarci
          </h2>
          <div className="h-1 w-24 bg-white mx-auto mb-6"></div>
          <p className="text-xl text-gray-300">
            Nelle colline fiorentine ti aspettiamo
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-stretch">
          <div className="flex flex-col gap-6 lg:h-[600px] justify-between">
            <div className="bg-white/5 p-5 rounded-2xl shadow-lg border border-white/10">
              <div className="flex items-start space-x-4 mb-3">
                <div className="bg-white p-2 rounded-full border border-white/20 shadow-sm">
                  <MapPin className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-1">Dove Siamo</h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    Le Corti, Firenze<br />
                    Colline Fiorentine
                  </p>
                  <div className="mt-3">
                    <a
                      href="https://www.google.com/maps/search/Le+Corti+Firenze"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white hover:bg-gray-100 text-gray-900 border-2 border-gray-900 px-4 py-2 rounded-lg text-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      Apri su Maps
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-5 rounded-2xl shadow-lg border border-white/10">
              <div className="flex items-start space-x-4 mb-3">
                <div className="bg-white p-2 rounded-full border border-white/20 shadow-sm">
                  <Clock className="w-6 h-6 text-gray-900" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2">Orari di Apertura</h3>
                  <p className="text-gray-300 text-base leading-relaxed">
                    <span className="font-semibold">Lunedì - Venerdì</span><br />
                    7:00 - 20:00
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white/5 p-5 rounded-2xl shadow-lg border border-white/10">
              <div className="flex items-start space-x-4 mb-3">
                <div className="bg-white p-2 rounded-full border border-white/20 shadow-sm">
                  <Phone className="w-6 h-6 text-gray-900" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-white mb-2">Contatti</h3>
                  <a
                    href="tel:+39 3357629767"
                    className="text-gray-300 text-lg hover:text-white transition-colors mb-3 block"
                  >
                    +39 335 7629767
                  </a>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <a
                      href="tel:+39 335 7629767"
                      className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg text-center font-medium transition-all duration-300 shadow-md hover:shadow-lg"
                    >
                      Chiama Ora
                    </a>
                    <a
                      href="https://www.instagram.com/biortino/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-white hover:bg-gray-100 text-gray-900 border-2 border-gray-900 px-4 py-2 rounded-lg text-center font-medium transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2"
                      aria-label="Profilo Instagram BiOrtino"
                    >
                      <Instagram className="w-5 h-5" />
                      Instagram
                    </a>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>

          <div className="relative h-[600px] lg:min-h-[600px] rounded-2xl overflow-hidden shadow-2xl">
            <img
              src="/le%20nostre%20colline.jpg"
              alt="Colline fiorentine"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-8">
              <div className="text-white">
                <h3 className="text-3xl font-bold mb-2">Le nostre colline</h3>
                <p className="text-lg text-gray-200">
                  Un paradiso di biodiversità e tradizione agricola
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

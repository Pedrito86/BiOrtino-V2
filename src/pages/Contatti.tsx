import Location from '../components/Location';
import Footer from '../components/Footer';

export default function Contatti() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nome = encodeURIComponent(String(data.get('nome') || ''));
    const email = encodeURIComponent(String(data.get('email') || ''));
    const messaggio = encodeURIComponent(String(data.get('messaggio') || ''));
    const subject = `Richiesta informazioni da ${nome}`;
    const body = `Email: ${email}%0A%0AMessaggio:%0A${messaggio}`;
    window.location.href = `mailto:info@biortinoofficinalis.it?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white pt-20">
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-start">
          <div className="bg-white/5 rounded-2xl p-8 border border-white/10 shadow-lg">
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">Contatti</h1>
            <div className="h-1 w-24 bg-white mb-6"></div>
            <p className="text-gray-300 mb-6">Scrivici per ordini, informazioni o visite in azienda.</p>
            <div className="space-y-4">
              <a href="tel:+393357629767" className="block text-lg text-white">+39 335 7629767</a>
              <a href="https://www.instagram.com/biortino/" target="_blank" rel="noopener noreferrer" className="block text-lg text-white">Instagram @biortino</a>
            </div>
            <div className="flex gap-3 mt-6">
              <a href="tel:+393357629767" className="bg-gray-900 hover:bg-gray-800 text-white px-4 py-2 rounded-lg font-medium">Chiama ora</a>
              <a href="https://www.instagram.com/biortino/" target="_blank" rel="noopener noreferrer" className="bg-white hover:bg-gray-100 text-gray-900 px-4 py-2 rounded-lg font-medium">Scrivici su Instagram</a>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-black/40 rounded-2xl p-8 border border-white/10 shadow-lg">
            <h2 className="text-2xl font-bold text-white mb-4">Invia un messaggio</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <input name="nome" type="text" required placeholder="Nome" className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-300" />
              <input name="email" type="email" required placeholder="Email" className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-300" />
            </div>
            <textarea name="messaggio" required placeholder="Messaggio" className="mt-4 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-300 w-full h-32" />
            <button type="submit" className="mt-4 bg-white hover:bg-gray-100 text-gray-900 px-5 py-3 rounded-lg font-semibold">Invia</button>
          </form>
        </div>
      </section>

      <Location />
      <Footer />
    </div>
  );
}

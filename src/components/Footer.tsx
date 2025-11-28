export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">BiOrtino Officinalis</h3>
          <p className="text-gray-400 mb-6">
            Erbe officinali & Olio Extravergine d'Oliva biologico
          </p>
          <div className="border-t border-gray-800 pt-8">
            <p className="text-gray-500">
              © {new Date().getFullYear()} BiOrtino Officinalis. Colline Fiorentine - Le Corti, Firenze
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

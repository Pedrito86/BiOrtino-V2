import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import Home from './pages/Home';
import LaNostraStoria from './pages/LaNostraStoria';
import Shop from './pages/Shop';
import Contatti from './pages/Contatti';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white">
      <NavBar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/storia" element={<LaNostraStoria />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contatti" element={<Contatti />} />
      </Routes>
    </div>
  );
}

export default App;

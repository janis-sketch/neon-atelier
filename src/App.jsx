import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import Configurator from './pages/Configurator.jsx';
import ConfiguratorImmersive from './pages/ConfiguratorImmersive.jsx';
import ConfiguratorWizard from './pages/ConfiguratorWizard.jsx';
import Gallery from './pages/Gallery.jsx';
import Checkout from './pages/Checkout.jsx';
import About from './pages/About.jsx';
import HowItWorks from './pages/HowItWorks.jsx';
import Shipping from './pages/Shipping.jsx';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/configurator" element={<Configurator />} />
      <Route path="/configurator/immersive" element={<ConfiguratorImmersive />} />
      <Route path="/configurator/wizard" element={<ConfiguratorWizard />} />
      <Route path="/galerij" element={<Gallery />} />
      <Route path="/afrekenen" element={<Checkout />} />
      <Route path="/over-ons" element={<About />} />
      <Route path="/hoe-het-werkt" element={<HowItWorks />} />
      <Route path="/verzending" element={<Shipping />} />
    </Routes>
  );
}

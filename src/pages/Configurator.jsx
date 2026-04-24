import { useState } from 'react';
import PreviewStage from '../components/PreviewStage.jsx';
import OptionsPanel from '../components/OptionsPanel.jsx';
import Tweaks from '../components/Tweaks.jsx';

export default function Configurator() {
  const [text, setText]     = useState('Your text');
  const [font, setFont]     = useState('dancing');
  const [color, setColor]   = useState('soft-white');
  const [size, setSize]     = useState('s');
  const [shape, setShape]   = useState('cut');
  const [power, setPower]   = useState('eu');
  const [scene, setScene]   = useState('living-dark');
  const [neonOn, setNeonOn] = useState(true);
  const [showMeasure, setShowMeasure] = useState(true);
  const [align, setAlign]   = useState('center');

  const state = { text, font, color, size, shape, power, scene, neonOn, showMeasure, align };

  const onReset = () => {
    setText('Your text'); setFont('dancing'); setColor('soft-white');
    setSize('s'); setShape('cut'); setPower('eu'); setScene('living-dark');
    setNeonOn(true); setShowMeasure(true); setAlign('center');
  };

  const setters = { setText, setFont, setColor, setSize, setShape, setPower, setScene, setNeonOn, setShowMeasure, setAlign, onReset };

  return (
    <div style={{ height: '100vh', display: 'flex', overflow: 'hidden', background: '#0a0a0b' }}>
      <PreviewStage state={state} setters={setters} />
      <OptionsPanel state={state} setters={setters} />
      <Tweaks />
    </div>
  );
}

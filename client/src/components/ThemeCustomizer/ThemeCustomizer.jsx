import React, { useState, useEffect } from 'react';
import { Settings, X, Sparkles, Activity, Palette } from 'lucide-react';
import './ThemeCustomizer.css';

const presets = [
  { name: 'Fire Orange', hex: '#ff4e00', rgb: '255, 78, 0' },
  { name: 'Toxic Green', hex: '#39ff14', rgb: '57, 255, 20' },
  { name: 'Cyber Blue', hex: '#00e5ff', rgb: '0, 229, 255' },
  { name: 'Rage Pink', hex: '#ec4899', rgb: '236, 72, 153' },
  { name: 'Lava Gold', hex: '#ffd700', rgb: '255, 215, 0' }
];

const hexToRgb = (hex) => {
  const shorthandRegex = /^#?([a-f\d])([a-f\d])([a-f\d])$/i;
  const fullHex = hex.replace(shorthandRegex, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(fullHex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
};

const adjustColorBrightness = (hex, percent) => {
  let num = parseInt(hex.replace("#", ""), 16),
      amt = Math.round(2.55 * percent),
      R = (num >> 16) + amt,
      G = (num >> 8 & 0x00FF) + amt,
      B = (num & 0x0000FF) + amt;
  return "#" + (0x1000000 + (R < 255 ? R < 0 ? 0 : R : 255) * 0x10000 + (G < 255 ? G < 0 ? 0 : G : 255) * 0x100 + (B < 255 ? B < 0 ? 0 : B : 255)).toString(16).slice(1);
};

const ThemeCustomizer = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [accentColor, setAccentColor] = useState(localStorage.getItem('gymAccentColor') || '#ff4e00');
  const [animateBg, setAnimateBg] = useState(localStorage.getItem('gymAnimateBg') === 'true');
  const [animateGlow, setAnimateGlow] = useState(localStorage.getItem('gymAnimateGlow') === 'true');
  const [textShift, setTextShift] = useState(localStorage.getItem('gymTextShift') === 'true');

  useEffect(() => {
    // Apply accent color variables
    const rgb = hexToRgb(accentColor);
    if (rgb) {
      document.documentElement.style.setProperty('--accent-primary', accentColor);
      document.documentElement.style.setProperty('--accent-primary-rgb', `${rgb.r}, ${rgb.g}, ${rgb.b}`);
      document.documentElement.style.setProperty('--accent-primary-hover', adjustColorBrightness(accentColor, -15));
    }
    localStorage.setItem('gymAccentColor', accentColor);
  }, [accentColor]);

  useEffect(() => {
    document.documentElement.setAttribute('data-animated-bg', animateBg.toString());
    localStorage.setItem('gymAnimateBg', animateBg.toString());
  }, [animateBg]);

  useEffect(() => {
    document.documentElement.setAttribute('data-animated-glow', animateGlow.toString());
    localStorage.setItem('gymAnimateGlow', animateGlow.toString());
  }, [animateGlow]);

  useEffect(() => {
    document.documentElement.setAttribute('data-text-shift', textShift.toString());
    localStorage.setItem('gymTextShift', textShift.toString());
  }, [textShift]);

  const selectPreset = (hex) => {
    setAccentColor(hex);
  };

  const handleCustomColorChange = (e) => {
    setAccentColor(e.target.value);
  };

  return (
    <div className={`theme-customizer-container ${isOpen ? 'active' : ''}`}>
      {/* Floating Settings Button */}
      <button className="customizer-toggle-btn" onClick={() => setIsOpen(!isOpen)} title="Customize UI Theme">
        {isOpen ? <X size={22} /> : <Settings className="gear-icon" size={22} />}
      </button>

      {/* Settings Panel */}
      <div className="customizer-panel glass-card">
        <div className="panel-header">
          <Palette size={20} className="header-icon" />
          <h3>UI Customizer</h3>
        </div>

        <div className="panel-section">
          <h4>Accent Colors</h4>
          <div className="color-presets-grid">
            {presets.map((preset) => (
              <button
                key={preset.hex}
                className={`preset-circle ${accentColor === preset.hex ? 'active' : ''}`}
                style={{ backgroundColor: preset.hex }}
                onClick={() => selectPreset(preset.hex)}
                title={preset.name}
              />
            ))}
          </div>
        </div>

        <div className="panel-section">
          <h4>Custom Color</h4>
          <div className="custom-color-picker-wrapper">
            <input
              type="color"
              id="custom-color-picker"
              value={accentColor}
              onChange={handleCustomColorChange}
            />
            <label htmlFor="custom-color-picker" className="custom-color-label">
              <span>{accentColor.toUpperCase()}</span>
            </label>
          </div>
        </div>

        <div className="panel-section">
          <h4>Aesthetic Effects</h4>
          <div className="effect-toggles-list">
            <div className="effect-toggle-item">
              <div className="toggle-label-wrap">
                <Sparkles size={16} />
                <span>Moving Backdrop</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={animateBg}
                  onChange={(e) => setAnimateBg(e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="effect-toggle-item">
              <div className="toggle-label-wrap">
                <Activity size={16} />
                <span>Pulsing Glows</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={animateGlow}
                  onChange={(e) => setAnimateGlow(e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>

            <div className="effect-toggle-item">
              <div className="toggle-label-wrap">
                <Sparkles size={16} />
                <span>Text Rainbow Shift</span>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  checked={textShift}
                  onChange={(e) => setTextShift(e.target.checked)}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        <div className="panel-info">
          <p>These UI configurations will persist across tabs and refreshes.</p>
        </div>
      </div>
    </div>
  );
};

export default ThemeCustomizer;

@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap');
@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --noir: #0a0a0f;
  --charcoal: #1a1a24;
  --muted: #2e2e3e;
  --rose: #ff6b8a;
  --rose-dim: #cc4a68;
  --gold: #c9a96e;
  --text: #f0eee8;
  --text-muted: #8a8a9a;
}

* { box-sizing: border-box; margin: 0; padding: 0; }

body {
  background: var(--noir);
  color: var(--text);
  font-family: 'DM Sans', sans-serif;
  min-height: 100vh;
  overflow-x: hidden;
}

h1, h2, h3 { font-family: 'Playfair Display', serif; }

/* Scrollbar */
::-webkit-scrollbar { width: 4px; }
::-webkit-scrollbar-track { background: var(--charcoal); }
::-webkit-scrollbar-thumb { background: var(--rose-dim); border-radius: 2px; }

/* Glassmorphism card */
.glass {
  background: rgba(26, 26, 36, 0.7);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 107, 138, 0.12);
}

/* Rose glow button */
.btn-rose {
  background: linear-gradient(135deg, var(--rose), var(--rose-dim));
  color: white;
  border: none;
  border-radius: 50px;
  padding: 14px 32px;
  font-family: 'DM Sans', sans-serif;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 4px 24px rgba(255, 107, 138, 0.3);
}
.btn-rose:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 32px rgba(255, 107, 138, 0.5);
}
.btn-rose:disabled {
  opacity: 0.5;
  cursor: not-allowed;
  transform: none;
}

/* Input */
.input-dark {
  background: var(--muted);
  border: 1px solid rgba(255,255,255,0.08);
  color: var(--text);
  border-radius: 12px;
  padding: 14px 18px;
  font-family: 'DM Sans', sans-serif;
  font-size: 15px;
  width: 100%;
  outline: none;
  transition: border-color 0.2s;
}
.input-dark:focus {
  border-color: var(--rose);
}
.input-dark::placeholder { color: var(--text-muted); }

/* Noise texture overlay */
.noise::before {
  content: '';
  position: fixed;
  inset: 0;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
  pointer-events: none;
  z-index: 0;
  opacity: 0.4;
}

/* Gradient orb */
.orb {
  position: fixed;
  border-radius: 50%;
  filter: blur(80px);
  pointer-events: none;
  z-index: 0;
}

/* Rating bar animation */
@keyframes fillBar {
  from { width: 0; }
  to { width: var(--target-width); }
}
.rating-bar { animation: fillBar 1s ease forwards; }

/* Swipe card */
.swipe-card {
  position: absolute;
  width: 100%;
  border-radius: 24px;
  overflow: hidden;
  cursor: grab;
  user-select: none;
  touch-action: none;
}
.swipe-card:active { cursor: grabbing; }

/* Pulse animation for match */
@keyframes pulse-rose {
  0%, 100% { box-shadow: 0 0 0 0 rgba(255, 107, 138, 0.4); }
  50% { box-shadow: 0 0 0 20px rgba(255, 107, 138, 0); }
}
.pulse-rose { animation: pulse-rose 2s infinite; }

/* Fade in */
@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}
.fade-up { animation: fadeUp 0.6s ease forwards; }
.fade-up-delay { animation: fadeUp 0.6s ease 0.2s forwards; opacity: 0; }
.fade-up-delay-2 { animation: fadeUp 0.6s ease 0.4s forwards; opacity: 0; }

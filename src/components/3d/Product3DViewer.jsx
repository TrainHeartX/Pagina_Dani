import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, ContactShadows, Float, Html } from '@react-three/drei';
import { Sparkles, RotateCw, Info, ShieldCheck, Zap, HeartPulse, CheckCircle2 } from 'lucide-react';
import GanoBag3D from './GanoBag3D';
import ReishiBottle3D from './ReishiBottle3D';

const PRODUCTS_3D_DATA = [
  {
    id: 'gano-cafe-3-in-1',
    name: 'Gano Café 3-in-1 Orgánico',
    subtitle: 'Café Gourmet Enriquecido con 6 Variedades Puras de Ganoderma Lucidum',
    type: 'bag',
    category: 'bebida',
    image: './products/gano_3in1.png',
    color: '#D4AF37',
    badge: '★ Más Vendido EE. UU.',
    price: 28,
    wholesalePrice: 25,
    stock: 25,
    displayPrice: '$28.00 USD',
    pvCv: 'PV: 26 | CV: 24',
    features: [
      'Alcaliniza el PH corporal e inhibe la acidez',
      'Más de 200 Fitonutrientes y 150+ Antioxidantes',
      'Extracto 100% Hidrosoluble de Ganoderma Rojo'
    ],
    hotspots: [
      { id: 1, pos: [0, 0.4, 0.4], label: 'Polisacáridos β-D-Glucanos', desc: 'Estimulan la respuesta del sistema inmune y los macrófagos.', icon: Sparkles },
      { id: 2, pos: [0.6, -0.4, 0.2], label: 'Germanio Orgánico (1,500 PPM)', desc: 'Mejora la oxigenación celular y neutraliza el cansancio.', icon: ShieldCheck }
    ]
  },
  {
    id: 'gano-reishi-gold',
    name: 'Reishi Gold & Garcinia 3D',
    subtitle: '60 Cápsulas Concentradas de Extracto de Hongo Rojo Soluble',
    type: 'bottle',
    category: 'suplemento',
    image: './products/gano_reishi_gold.png',
    color: '#8B0000',
    badge: 'Fórmula Potenciada 100%',
    price: 65,
    wholesalePrice: 55,
    stock: 25,
    displayPrice: '$65.00 USD',
    pvCv: 'PV: 54 | CV: 50',
    features: [
      'Ácidos Ganodéricos A, B, C y D (Triterpenos)',
      'Desintoxicación celular profunda y soporte hepático',
      'Modulación del estrés, cortisol y calidad del sueño'
    ],
    hotspots: [
      { id: 1, pos: [0, 0.6, 0.45], label: 'Ácidos Ganodéricos (Triterpenos)', desc: 'Protección hepática y regulación del colesterol LDL.', icon: ShieldCheck },
      { id: 2, pos: [-0.4, -0.1, 0.45], label: 'Adenosina & Enzimas SOD', desc: 'Soporte cardiovascular y combate de radicales libres.', icon: HeartPulse }
    ]
  },
  {
    id: 'gano-cordyceps',
    name: 'Cordyceps Excellency 3D',
    subtitle: 'Oxigenación Celular & Máximo Rendimiento Físico',
    type: 'bottle',
    category: 'suplemento',
    image: './products/gano_cordyceps.png',
    color: '#FF8C00',
    badge: 'Energía ATP Celular',
    price: 72,
    wholesalePrice: 60,
    stock: 25,
    displayPrice: '$72.00 USD',
    pvCv: 'PV: 60 | CV: 56',
    features: [
      'Incrementa la producción de ATP celular',
      'Optimiza la capacidad pulmonar y respiratoria',
      'Antioxidante de alta densidad biodisponible'
    ],
    hotspots: [
      { id: 1, pos: [0, 0.2, 0.45], label: 'Cordicepina & Adenosina Bioactiva', desc: 'Aumenta el flujo de oxígeno y resistencia física.', icon: Zap }
    ]
  }
];

export default function Product3DViewer({ onAddToCart, language = 'es' }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [isAutoRotate, setIsAutoRotate] = useState(true);
  const [activeHotspot, setActiveHotspot] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const activeProduct = PRODUCTS_3D_DATA[selectedIdx];

  return (
    <section className="relative w-full py-20 px-4 md:px-8 bg-gradient-to-b from-[#130A07] via-[#1C0F0A] to-[#120805] text-white overflow-hidden rounded-3xl border border-gold-500/20 shadow-2xl my-12">
      {/* Dynamic Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 max-w-5xl mx-auto text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/30 text-gold-300 text-xs font-semibold uppercase tracking-widest mb-4">
          <Sparkles className="w-4 h-4 text-gold-400 animate-spin" />{' '}
          {language === 'es' ? 'Visor de Producto 3D Interactivo' : 'Interactive 3D Product Studio'}
        </div>
        <h2 className="text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-200 via-amber-100 to-gold-400 mb-3">
          {language === 'es' ? 'Experiencia Fotográfica 360°' : '360° Volumetric Experience'}
        </h2>
        <p className="text-zinc-400 text-sm md:text-base max-w-2xl mx-auto">
          {language === 'es'
            ? 'Gira, inspecciona en 3D e interactúa con los puntos clave de nutrición celular de nuestros productos de alta densidad.'
            : 'Rotate, inspect in 3D, and interact with cellular nutrition hotspots across our high-density products.'}
        </p>
      </div>

      {/* Main Grid: 3D Viewport + Controls */}
      <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Column: Product Selector Tabs & Info */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          {/* Tabs */}
          <div className="flex flex-col gap-2">
            {PRODUCTS_3D_DATA.map((prod, idx) => {
              const isSelected = idx === selectedIdx;
              return (
                <button
                  key={prod.id}
                  onClick={() => {
                    setSelectedIdx(idx);
                    setActiveHotspot(null);
                  }}
                  className={`relative text-left p-4 rounded-2xl transition-all duration-300 border cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-r from-gold-500/20 to-amber-900/30 border-gold-400 text-white shadow-lg shadow-gold-950/50 scale-[1.02]'
                      : 'bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:border-gold-500/40 hover:text-zinc-200'
                  }`}
                >
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-xs font-bold px-2 py-0.5 rounded bg-gold-500/20 text-gold-300">
                      {prod.badge}
                    </span>
                    <span className="text-sm font-black text-gold-300">{prod.displayPrice}</span>
                  </div>
                  <h3 className="text-lg font-bold">{prod.name}</h3>
                  <p className="text-xs text-zinc-400">{prod.subtitle}</p>
                </button>
              );
            })}
          </div>

          {/* Features List */}
          <div className="p-5 rounded-2xl bg-zinc-950/60 border border-gold-500/20 backdrop-blur-md mt-2">
            <h4 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-gold-400" />{' '}
              {language === 'es' ? 'Beneficios Destacados' : 'Key Cellular Benefits'}
            </h4>
            <ul className="space-y-2">
              {activeProduct.features.map((feat, i) => (
                <li key={i} className="flex items-center gap-2 text-xs text-zinc-300">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-400 flex-shrink-0" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-3 border-t border-zinc-800 flex items-center justify-between">
              <span className="text-xs text-zinc-500">{activeProduct.pvCv}</span>
              <button
                onClick={() => onAddToCart && onAddToCart(activeProduct)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-zinc-950 font-black text-xs uppercase tracking-wider transition-all transform hover:scale-105 shadow-md shadow-gold-500/20 cursor-pointer"
              >
                {language === 'es' ? 'Añadir al Carrito' : 'Add to Cart'}
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive 3D Canvas Viewport */}
        <div className="lg:col-span-7 relative h-[320px] sm:h-[420px] md:h-[520px] rounded-3xl bg-gradient-to-b from-zinc-950/90 to-zinc-900/90 border border-gold-500/30 overflow-hidden shadow-inner group">
          
          {/* Controls Bar Overlay */}
          <div className="absolute top-4 right-4 z-20 flex items-center gap-2 bg-zinc-900/80 backdrop-blur-md px-3 py-1.5 rounded-full border border-gold-500/30">
            <button
              onClick={() => setIsAutoRotate(!isAutoRotate)}
              className={`p-1.5 rounded-full transition-colors ${
                isAutoRotate ? 'bg-gold-500/30 text-gold-300' : 'text-zinc-500 hover:text-white'
              }`}
              title="Giro automático"
            >
              <RotateCw className={`w-4 h-4 ${isAutoRotate ? 'animate-spin' : ''}`} />
            </button>
            <span className="text-[10px] uppercase tracking-wider text-gold-400 font-bold px-1">
              360° WebGL
            </span>
          </div>

          {/* Interactive Instructions Hint */}
          <div className="absolute bottom-3 left-3 right-3 sm:right-auto z-20 pointer-events-none flex items-center gap-2 bg-zinc-950/75 backdrop-blur-md px-3 py-1.5 rounded-xl border border-zinc-800 text-[10px] sm:text-[11px] text-zinc-400">
            <Info className="w-3.5 h-3.5 text-gold-400" />
            <span>Arrastra para rotar en 3D • Scroll para zoom</span>
          </div>

          {/* 3D Canvas R3F */}
          <Canvas
            camera={{ position: [0, 0.4, 4.2], fov: 45 }}
            onPointerOver={() => setIsHovered(true)}
            onPointerOut={() => setIsHovered(false)}
            className="w-full h-full cursor-grab active:cursor-grabbing"
          >
            <ambientLight intensity={0.7} />
            <directionalLight position={[5, 8, 5]} intensity={1.5} castShadow />
            <pointLight position={[-4, -2, -2]} intensity={0.8} color="#D4AF37" />

            <Suspense fallback={null}>
              <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
                {activeProduct.type === 'bag' ? (
                  <GanoBag3D activeColor={activeProduct.color} isHovered={isHovered} />
                ) : (
                  <ReishiBottle3D isHovered={isHovered} activeIngredient={activeProduct.name} />
                )}

                {/* Render Hotspot Pins in 3D Space */}
                {activeProduct.hotspots.map((hs) => {
                  const Icon = hs.icon || Sparkles;
                  return (
                    <Html key={hs.id} position={hs.pos} center distanceFactor={6}>
                      <div className="relative group/pin">
                        <button
                          onClick={() => setActiveHotspot(activeHotspot === hs.id ? null : hs.id)}
                          className="w-6 h-6 rounded-full bg-gold-400 text-zinc-950 flex items-center justify-center font-bold text-xs shadow-lg shadow-gold-500/50 hover:scale-125 transition-transform animate-pulse"
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </button>
                        
                        {/* Hotspot Tooltip */}
                        {(activeHotspot === hs.id || isHovered) && (
                          <div className="absolute left-1/2 -translate-x-1/2 bottom-8 w-52 p-3 rounded-2xl bg-zinc-950/95 border border-gold-400 text-[11px] text-zinc-200 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl pointer-events-none text-left space-y-1">
                            <p className="font-extrabold text-gold-300 flex items-center gap-1.5">
                              <Sparkles className="w-3.5 h-3.5 text-gold-400" /> {hs.label}
                            </p>
                            {hs.desc && <p className="text-[10px] text-zinc-300 leading-snug">{hs.desc}</p>}
                          </div>
                        )}
                      </div>
                    </Html>
                  );
                })}
              </Float>

              <ContactShadows position={[0, -1.4, 0]} opacity={0.6} scale={6} blur={2} far={4} color="#000000" />
              <OrbitControls
                enableZoom={true}
                minDistance={2.5}
                maxDistance={6}
                autoRotate={isAutoRotate}
                autoRotateSpeed={2.0}
                enablePan={false}
              />
            </Suspense>
          </Canvas>
        </div>
      </div>
    </section>
  );
}

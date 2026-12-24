import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  X,
  Search,
  Sparkles,
  ArrowRight,
  Phone,
  Check,
  ChevronDown,
  Heart,
  LogIn,
  LogOut,
  User,
  PlusCircle,
  Edit2,
  Lock,
  Mail,
  ShieldAlert,
  Package,
  Crown,
  Loader2,
  MessageSquare,
  Bot,
  TrendingUp,
  Upload,
  Edit,
  Users,
  Menu,
  Scissors,
  ArrowLeft,
  Coffee
} from 'lucide-react';
import {
  getProducts,
  deleteProduct,
  addProduct,
  updateProduct,
  registerUser,
  loginUser,
  loginWithGoogleReal,
  syncUserSession,
  getAllUsers,
  updateUser,
  deleteUser,
  updateUserProfile,
  getAndersonPhone,
  fetchCurrentUserDetails
} from './services/db';
import { SELLERS } from './data/products';
import ScrollBackground from './components/ScrollBackground';
import ScrollReveal, { ScrollRevealCard } from './components/ScrollReveal';
import Hero3DShowcase from './components/Hero3DShowcase';
import CardStackingReto from './components/CardStackingReto';
import Spotlight3DCard from './components/Spotlight3DCards';
import TextMorphReveal from './components/TextMorphReveal';
import ParticlesEngine from './components/ParticlesEngine';
import ImmersiveNav from './components/ImmersiveNav';
import GuiaBienestarInteractive from './components/GuiaBienestarInteractive';
import WhatsAppFloatingPulse, { WhatsAppIcon } from './components/WhatsAppFloatingPulse';
import SearchMorphingBar from './components/SearchMorphingBar';
import AccountingAIConsultant3D from './components/AccountingAIConsultant3D';
import SmoothScroll from './components/SmoothScroll';
import MagneticCursor from './components/MagneticCursor';
import HorizontalScrollShowcase from './components/HorizontalScrollShowcase';
import HorizontalScrollFeatures from './components/HorizontalScrollFeatures';
import LiquidImageHover from './components/LiquidImageHover';
import Lightbox3DGallery from './components/Lightbox3DGallery';
import PromoBannerCountdown from './components/PromoBannerCountdown';
import SectionTransition from './components/SectionTransition';
import LiquidShaderCanvas from './components/shaders/LiquidShaderCanvas';
import FinancialROICalculator3D from './components/3d/FinancialROICalculator3D';
import VipHoloCard3D from './components/3d/VipHoloCard3D';
import Master3DScrollytellingExperience from './components/3d/Master3DScrollytellingExperience';
import Global3DBackdropCanvas from './components/3d/Global3DBackdropCanvas';
import GtaTrailerModal from './components/GtaTrailerModal';
import GtaStickyBottomBar from './components/GtaStickyBottomBar';
import KineticTitleReveal from './components/motion/KineticTitleReveal';
import KineticSectionWrapper from './components/motion/KineticSectionWrapper';
import { useActiveSection3D } from './motion/useActiveSection3D';
import { MotionProvider } from './motion/MotionProvider';
// ── GTA VI Scroll Animation Additions ──────────────────────────────────
import GtaScrollmationSection from './components/GtaScrollmationSection';
import AnimatedStatsBar from './components/AnimatedStatsBar';
import PresentacionCinematica from './components/PresentacionCinematica';
import PageTransition from './components/PageTransition';

const ENABLE_AI = true; // Cambiar a true para habilitar las funciones de Inteligencia Artificial (Chatbot, Escaneo y Asistente de Catálogo)

// Helper function to render bold **text** and italic *text* inline
const renderBold = (text) => {
  const parts = text.split(/\*\*([^*]+)\*\*/g);
  return parts.map((part, index) => {
    // Odd indexes are inside **...**
    if (index % 2 === 1) {
      return <strong key={index} className="font-bold text-gold-300">{part}</strong>;
    }
    // Handle single asterisks for italics *text*
    const subParts = part.split(/\*([^*]+)\*/g);
    return subParts.map((subPart, subIndex) => {
      if (subIndex % 2 === 1) {
        return <em key={subIndex} className="italic text-zinc-400 font-medium">{subPart}</em>;
      }
      return subPart;
    });
  });
};

const renderTable = (tableLines, key) => {
  // Parse rows and columns
  const parsedRows = tableLines.map(line => {
    // Strip leading and trailing '|'
    const cleanLine = line.replace(/^\|/, '').replace(/\|$/, '');
    // Split by '|'
    return cleanLine.split('|').map(cell => cell.trim());
  });

  // Filter out the separator line (usually starts with :--- or ---)
  const rows = parsedRows.filter(row => {
    return !row.every(cell => cell.startsWith(':') || cell.startsWith('-') || cell.includes('---') || cell === '');
  });

  if (rows.length === 0) return null;

  const headers = rows[0];
  const bodyRows = rows.slice(1);

  return (
    <div key={key} className="overflow-x-auto my-6 border border-luxury-border/30 rounded-xl bg-zinc-950/40">
      <table className="w-full text-left text-xs border-collapse">
        <thead>
          <tr className="bg-zinc-900/80 border-b border-luxury-border/40 text-[10px] uppercase tracking-wider text-gold-400 font-bold">
            {headers.map((h, i) => (
              <th key={i} className="p-3 font-bold">{renderBold(h)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {bodyRows.map((row, rowIdx) => (
            <tr key={rowIdx} className="border-b border-white/5 hover:bg-white/5 transition-colors">
              {row.map((cell, cellIdx) => (
                <td key={cellIdx} className="p-3 text-zinc-300 font-medium">
                  {renderBold(cell)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const MarkdownRenderer = ({ content }) => {
  if (!content) return null;

  const lines = content.split('\n');
  const renderedElements = [];
  let currentTableLines = [];

  const flushTable = (key) => {
    if (currentTableLines.length > 0) {
      renderedElements.push(renderTable(currentTableLines, key));
      currentTableLines = [];
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    if (trimmed.startsWith('|')) {
      currentTableLines.push(line);
    } else {
      flushTable(`tbl-${i}`);

      // Horizontal Rule
      if (trimmed === '---') {
        renderedElements.push(<hr key={i} className="border-t border-luxury-border/30 my-4" />);
      }
      // Headers
      else if (trimmed.startsWith('###')) {
        const text = trimmed.replace(/^###\s*/, '');
        renderedElements.push(<h4 key={i} className="font-serif text-sm sm:text-base font-bold text-gold-400 tracking-wide mt-6 mb-2 uppercase">{renderBold(text)}</h4>);
      }
      else if (trimmed.startsWith('##')) {
        const text = trimmed.replace(/^##\s*/, '');
        renderedElements.push(<h3 key={i} className="font-serif text-base sm:text-lg font-bold text-gold-500 tracking-wide mt-8 mb-3 border-b border-gold-500/20 pb-1 uppercase">{renderBold(text)}</h3>);
      }
      else if (trimmed.startsWith('#')) {
        const text = trimmed.replace(/^#\s*/, '');
        renderedElements.push(<h2 key={i} className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide mt-8 mb-4 border-b border-gold-500/30 pb-2 uppercase">{renderBold(text)}</h2>);
      }
      // Bullet lists
      else if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
        const text = trimmed.replace(/^[*+-]\s*/, '');
        renderedElements.push(
          <div key={i} className="flex items-start gap-2 pl-4 my-1">
            <span className="text-gold-500 text-xs mt-1 shrink-0">✦</span>
            <p className="flex-1 text-zinc-300">{renderBold(text)}</p>
          </div>
        );
      }
      // Empty line
      else if (trimmed === '') {
        renderedElements.push(<div key={i} className="h-2" />);
      }
      // Regular paragraph
      else {
        renderedElements.push(<p key={i} className="text-zinc-300">{renderBold(line)}</p>);
      }
    }
  }

  // Flush table if there's any remaining at the end
  flushTable('tbl-end');

  return (
    <div className="space-y-4 text-zinc-300 text-xs sm:text-sm leading-relaxed font-sans max-h-[60vh] overflow-y-auto pr-2">
      {renderedElements}
    </div>
  );
};

const uiTranslations = {
  es: {
    title: "Reto de bienestar en 7 días",
    subtitle: "Anderson Ballen",
    inicio: "Inicio",
    cafeyte: "Café y Té",
    oportunidad: "Oportunidad",
    presentacion: "Presentación",
    cerrarsesion: "Cerrar Sesión",
    iniciarsesion: "Iniciar Sesión",
    bienestar_title: "Guía de Bienestar Gano Excel",
    bienestar_desc: "Conoce el origen de nuestro hongo adaptógeno rey de las hierbas, sus 11 beneficios clave y las 5 verdades que optimizan tu vitalidad.",
    folleto: "Folleto Oficial",
    beneficios: "11 Beneficios",
    verdades: "5 Verdades",
    escuchar: "Escuchar Folleto por Voz",
    detener: "Detener Lectura de Voz",
    cultivo_titulo: "Cultivo y Extracto de Ganoderma Lucidum",
    cultivo_p1: "Gano Excel produce tres líneas exclusivas de increíbles productos de bienestar, todos están diseñados para equilibrar el cuerpo y el sistema inmunológico. Todos nuestros productos enriquecidos contienen Ganoderma lucidum, que se cultiva en nuestra propia granja de Gano Excel en Malasia. Más de 25 años de experiencia en el cultivo del Ganoderma han dado como resultado el mejor Ganoderma del mundo. Como resultado, obtienes un extracto de Ganoderma puro y potente que contiene más de 200 fitonutrientes para ayudar a tu cuerpo a rendir al máximo.",
    cultivo_p2: "GanoCafé, nuestras bebidas reconfortantes al por menor, son productos de bienestar que no solo lo ayudan a llevar un estilo de vida más saludable, ¡sino que también tienen un sabor excelente! Descubre lo deliciosa que puede ser una bebida saludable. Desde un robusto café negro, un té relajante hasta bebidas sedosas de primera calidad como el moca y el chocolate caliente.",
    beneficios_titulo: "Los 11 Impactos Positivos en Tu Salud",
    verdades_titulo: "Las 5 Cosas que Necesitas Saber: El Hongo Inteligente",
    ver_productos: "Ver Productos",
    unirme_equipo: "Unirme al Equipo",
    camino_bienestar: "Tu Camino hacia el Bienestar y Libertad",
    camino_desc: "Descubre cómo el Ganoderma Lucidum orgánico puede transformar tu salud diaria. Únete a la red global de distribuidores de Anderson Daniel Ballen con presencia en EE. UU., toda Latinoamérica (Colombia, México, Perú, Ecuador, Bolivia y más) y Europa, expandiendo tu negocio independiente en más de 70 países.",
    testimonios_titulo: "El Reto de los 7 Días",
    testimonios_desc: "Personas reales que se han dado la oportunidad de retarse y experimentar el bienestar físico con el Ganoderma Lucidum.",
    mi_transformacion: "Mi Transformación",
    antes: "Antes",
    despues: "Después",
    proximamente: "(Foto próximamente)",
    creador_reto: "Creador del Reto",
    testimonio_anderson: "\"Al empezar a consumir diariamente el café saludable enriquecido con Ganoderma Lucidum orgánico, el resultado fue contundente: ayudó a mi cuerpo a eliminar toxinas y depurar el organismo, mi energía mejoró radicalmente, logré regular mi digestión y experimenté una verdadera transformación de bienestar físico integral en mi día a día.\"",
    participante_reto: "Participante del Reto",
    testimonio_vitalidad: "Testimonio de Vitalidad",
    gente_reto: "Gente que se atrevió a retarse",
    testimonio_p1: "\"Decidí darme la oportunidad de probar el café orgánico por 7 días y los resultados fueron sorprendentes. La pesadez constante desapareció y recuperé una energía limpia y vitalidad para toda mi jornada.\"",
    oportunidad_reto: "¿Te das la oportunidad de retarte?",
    oportunidad_invitacion: "Únete hoy al reto de bienestar de 7 días. Comprueba por ti mismo los beneficios del Ganoderma Lucidum orgánico y cuéntanos tu propia historia de éxito.",
    iniciar_reto: "Iniciar Mi Reto",
    ver_especificaciones: "Ver Especificaciones",
    detalles_nutritivos: "Detalles Nutritivos",
    tipo_sabor: "Tipo de Sabor:",
    ingrediente_principal: "Ingrediente Principal:",
    base_cremosa: "Base Cremosa / Fondo:",
    no_especificada: "No especificada",
    nuestras_bebidas: "Nuestras Bebidas Saludables",
    oportunidad_afiliacion: "Oportunidad de Afiliación en EE. UU.",
    bebidas_finas: "Bebidas finas de café enriquecido y oportunidad de desarrollo de negocio en USA.",
    explora_bebidas: "Explora deliciosas bebidas saludables enriquecidas con extracto de Ganoderma Lucidum.",
    se_propio_jefe: "Sé tu propio jefe, construye un equipo exitoso y distribuye productos líderes.",
    buscar_placeholder: "Buscar café, té o suplemento...",
    familias: "Familias:",
    otros: "Otros",
    agregado: "Agregado",
    agregar_carrito: "Agregar al Carrito",
    comprar: "Comprar ahora",
    mi_carrito: "Mi Carrito",
    carrito_vacio: "Tu carrito está vacío",
    explora_catalogo: "Explora nuestro catálogo y agrega tus favoritos.",
    enviar_pedido: "Enviar Pedido por WhatsApp",
    redirigiendo: "¡Redirigiendo a WhatsApp...!",
    prospecto_titulo: "Formulario de Afiliación en EE. UU.",
    prospecto_desc: "Completa tus datos para recibir asesoría directa de Anderson Daniel y unirte a la red de distribuidores independientes.",
    nombre_completo: "Nombre Completo",
    correo_electronico: "Correo Electrónico",
    telefono: "Teléfono de Contacto",
    mensaje: "Mensaje / Preguntas",
    enviando: "Enviando solicitud...",
    concretar_oportunidad: "Concretar Oportunidad / Agendar Cita",
    de_regreso: "De regreso a",
    distribuidor: "Distribuidor Independiente Autorizado",
    bienvenido_reto: "Bienvenido al Reto de bienestar en 7 días",
    descubre_experiencia: "Descubre una experiencia de bienestar única. Ofrecemos productos premium de café y té enriquecidos con Ganoderma Lucidum y una oportunidad comprobada de negocio en EE. UU.",
    extracto_potente: "Extracto Potente",
    ganoderma_organico: "Ganoderma Orgánico",
    gano_desc: "Extracto puro soluble de las 6 variedades más potentes del hongo Ganoderma Lucidum para bienestar diario.",
    negocio_escalable: "Negocio Escalable",
    libertad_financiera: "Libertad Financiera",
    libertad_desc: "Un modelo de negocio comprobado y escalable en Estados Unidos con altas comisiones y regalías residuales.",
    mentoria_directa: "Mentoría Directa",
    liderazgo_red: "Liderazgo & Red",
    liderazgo_desc: "Soporte directo y mentoría de Anderson Daniel Ballen para capacitarte y expandir tu red de distribución.",
    cafe_te_saludable: "Café y Té Saludable",
    cafe_te_desc: "El café y té tradicionales que te encantan, enriquecidos con las propiedades del Ganoderma Lucidum para potenciar tu energía y salud.",
    oportunidad_negocio: "Oportunidad de Negocio",
    oportunidad_negocio_desc: "Construye tu propio negocio independiente con alcance en más de 70 países de América (incluyendo EE. UU. y Latinoamérica) y Europa, forma un equipo de líderes y genera ingresos residuales.",
    explorar_productos: "Explorar Productos",
    ver_detalles_testimonios: "Ver Detalles y Testimonios",
    todas: "Todas"
  },
  en: {
    title: "7-Day Wellness Challenge",
    subtitle: "Anderson Ballen",
    inicio: "Home",
    cafeyte: "Coffee & Tea",
    oportunidad: "Opportunity",
    presentacion: "Presentation",
    cerrarsesion: "Logout",
    iniciarsesion: "Login",
    bienestar_title: "Gano Excel Wellness Guide",
    bienestar_desc: "Learn about the origin of our adaptogenic king of herbs mushroom, its 11 key benefits, and the 5 truths that optimize your vitality.",
    folleto: "Official Booklet",
    beneficios: "11 Benefits",
    verdades: "5 Truths",
    escuchar: "Listen to Booklet",
    detener: "Stop Listening",
    cultivo_titulo: "Ganoderma Lucidum Cultivation & Extract",
    cultivo_p1: "Gano Excel produces three exclusive lines of incredible wellness products, all designed to balance the body and immune system. All our enriched products contain Ganoderma lucidum, grown on our own Gano Excel farm in Malaysia. Over 25 years of experience in Ganoderma cultivation have yielded the best Ganoderma in the world. As a result, you get pure and potent Ganoderma extract containing over 200 phytonutrients to help your body perform at its best.",
    cultivo_p2: "GanoCafé, our comforting retail beverages, are wellness products that not only help you lead a healthier lifestyle, but also taste great! Discover how delicious a healthy beverage can be. From robust black coffee, soothing tea, to premium silky beverages like mocha and hot chocolate.",
    beneficios_titulo: "The 11 Positive Impacts on Your Health",
    verdades_titulo: "The 5 Things You Need to Know: The Smart Mushroom",
    ver_productos: "View Products",
    unirme_equipo: "Join the Team",
    camino_bienestar: "Your Path to Wellness and Freedom",
    camino_desc: "Discover how organic Ganoderma Lucidum can transform your daily health. Join Anderson Daniel Ballen's global distributor network with presence in the USA, all of Latin America (Colombia, Mexico, Peru, Ecuador, Bolivia, and more), and Europe, expanding your independent business in over 70 countries.",
    testimonios_titulo: "The 7-Day Challenge",
    testimonios_desc: "Real people who have given themselves the opportunity to challenge themselves and experience physical wellness with Ganoderma Lucidum.",
    mi_transformacion: "My Transformation",
    antes: "Before",
    despues: "After",
    proximamente: "(Photo coming soon)",
    creador_reto: "Creator of the Challenge",
    testimonio_anderson: "\"After starting to daily consume the healthy coffee enriched with organic Ganoderma Lucidum, the result was powerful: it helped my body flush out toxins and cleanse my system, my energy levels improved radically, my digestion regulated, and I experienced an overall physical wellness transformation in my daily life.\"",
    participante_reto: "Challenge Participant",
    testimonio_vitalidad: "Testimonial of Vitality",
    gente_reto: "People who dared to challenge themselves",
    testimonio_p1: "\"I decided to give the organic coffee a 7-day try and the results were amazing. The constant sluggishness disappeared and I recovered clean energy and vitality for my whole day.\"",
    oportunidad_reto: "Ready to challenge yourself?",
    oportunidad_invitacion: "Join the 7-day wellness challenge today. See the benefits of organic Ganoderma Lucidum for yourself and tell us your own success story.",
    iniciar_reto: "Start My Challenge",
    ver_especificaciones: "View Specifications",
    detalles_nutritivos: "Nutritional Details",
    tipo_sabor: "Flavor Type:",
    ingrediente_principal: "Main Ingredient:",
    base_cremosa: "Creamy Base / Bottom:",
    no_especificada: "Not specified",
    nuestras_bebidas: "Our Enriched Beverages",
    oportunidad_afiliacion: "USA Affiliation Opportunity",
    bebidas_finas: "Fine coffee beverages and business opportunity in USA.",
    explora_bebidas: "Explore delicious healthy beverages enriched with Ganoderma Lucidum extract.",
    se_propio_jefe: "Be your own boss, build a successful team and distribute leading products.",
    buscar_placeholder: "Search coffee, tea or supplement...",
    familias: "Families:",
    otros: "Others",
    agregado: "Added",
    agregar_carrito: "Add to Cart",
    comprar: "Buy now",
    mi_carrito: "My Cart",
    carrito_vacio: "Your cart is empty",
    explora_catalogo: "Explore our catalog and add your favorites.",
    enviar_pedido: "Send Order via WhatsApp",
    redirigiendo: "Redirecting to WhatsApp...!",
    prospecto_titulo: "USA Registration Form",
    prospecto_desc: "Fill in your details to receive direct guidance from Anderson Daniel and join the independent distributor network.",
    nombre_completo: "Full Name",
    correo_electronico: "Email Address",
    telefono: "Contact Phone",
    mensaje: "Message / Questions",
    enviando: "Sending request...",
    concretar_oportunidad: "Submit / Schedule Appointment",
    de_regreso: "Back to",
    distribuidor: "Independent Authorized Distributor",
    bienvenido_reto: "Welcome to the 7-Day Wellness Challenge",
    descubre_experiencia: "Discover a unique wellness experience. We offer premium coffee and tea products enriched with Ganoderma Lucidum and a proven business opportunity in the USA.",
    extracto_potente: "Potent Extract",
    ganoderma_organico: "Organic Ganoderma",
    gano_desc: "Pure soluble extract of the 6 most potent varieties of Ganoderma Lucidum mushroom for daily wellness.",
    negocio_escalable: "Scalable Business",
    libertad_financiera: "Financial Freedom",
    libertad_desc: "A proven and scalable business model in the United States with high commissions and residual royalties.",
    mentoria_directa: "Direct Mentorship",
    liderazgo_red: "Leadership & Network",
    liderazgo_desc: "Direct support and mentorship from Anderson Daniel Ballen to train you and expand your distribution network.",
    cafe_te_saludable: "Healthy Coffee & Tea",
    cafe_te_desc: "The traditional coffee and tea you love, enriched with Ganoderma Lucidum properties to boost your energy and health.",
    oportunidad_negocio: "Business Opportunity",
    oportunidad_negocio_desc: "Build your own independent business spanning over 70 countries in the Americas (including USA and LatAm) and Europe, form a team of leaders, and generate residual income.",
    explorar_productos: "Explore Products",
    ver_detalles_testimonios: "View Details & Testimonials",
    todas: "All"
  }
};

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isTrailerOpen, setIsTrailerOpen] = useState(false);
  const [activeTrailerIdx, setActiveTrailerIdx] = useState(0);
  const [selectedSeller, setSelectedSeller] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('presentacion');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFamily, setSelectedFamily] = useState('all');
  const [expandedProduct, setExpandedProduct] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showOrderSuccess, setShowOrderSuccess] = useState(false);

  // Authentication State
  const [currentUser, setCurrentUser] = useState(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [authForm, setAuthForm] = useState({ username: '', email: '', password: '', identifier: '', phone: '', avatar: '' });
  const [authError, setAuthError] = useState('');
  const [isAuthFocused, setIsAuthFocused] = useState(false);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [profileForm, setProfileForm] = useState({ phone: '', avatar: '' });
  const [isGoogleUsernameModalOpen, setIsGoogleUsernameModalOpen] = useState(false);
  const [googleCustomUsername, setGoogleCustomUsername] = useState('');

  // Admin Management State
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const { activeSection, globalScrollProgress } = useActiveSection3D();
  const [isInventoryModalOpen, setIsInventoryModalOpen] = useState(false);
  const [adminEditingProduct, setAdminEditingProduct] = useState(null); // null means creating new
  const [isUsersModalOpen, setIsUsersModalOpen] = useState(false);
  const [dbUsers, setDbUsers] = useState([]);
  const [adminEditingUser, setAdminEditingUser] = useState(null);
  const [userForm, setUserForm] = useState({ username: '', email: '', role: '', password: '' });
  const [isMobileAdminMenuOpen, setIsMobileAdminMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // AI Feature States
  const [aiSearchQuery, setAiSearchQuery] = useState('');
  const [aiVariants, setAiVariants] = useState([]);
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // Chatbot States
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState('');
  const [isChatSending, setIsChatSending] = useState(false);
  const [chatThreads, setChatThreads] = useState([]);
  const [activeThreadId, setActiveThreadId] = useState(null);
  const [isThreadsViewOpen, setIsThreadsViewOpen] = useState(false);

  // Promotions States
  const [promotionsList, setPromotionsList] = useState([]);
  const [isPromoBannerOpen, setIsPromoBannerOpen] = useState(false);
  const [adminForm, setAdminForm] = useState({
    name: '',
    category: 'locion',
    family: '',
    price: 100000,
    stock: '',
    image: '',
    description: '',
    notesSalida: '',
    notesCorazon: '',
    notesFondo: '',
    notesMaterial: '',
    notesCorte: '',
    notesColor: ''
  });

  // Creation mode and accounting states
  const [creationMode, setCreationMode] = useState(null); // null, 'manual', 'auto'
  const [isScanningImage, setIsScanningImage] = useState(false);
  const [isAccountingOpen, setIsAccountingOpen] = useState(false);
  const [accountingTransactions, setAccountingTransactions] = useState([]);
  const [selectedAccountingMonth, setSelectedAccountingMonth] = useState('Julio');
  const [accountingForm, setAccountingForm] = useState({
    date: new Date().toISOString().split('T')[0],
    type: 'Ingreso',
    category: 'Negocio',
    concept: '',
    budget: '',
    amount: ''
  });

  const [financialAnalysis, setFinancialAnalysis] = useState('');
  const [isAnalyzingFinances, setIsAnalyzingFinances] = useState(false);
  const [isAnalysisModalOpen, setIsAnalysisModalOpen] = useState(false);

  // Gano Excel US prospects states
  const [prospectForm, setProspectForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [isSubmittingProspect, setIsSubmittingProspect] = useState(false);
  const [prospectSuccessMsg, setProspectSuccessMsg] = useState('');
  const [prospectsList, setProspectsList] = useState([]);
  const [isProspectsModalOpen, setIsProspectsModalOpen] = useState(false);
  const [activeLightboxImage, setActiveLightboxImage] = useState(null);

  // Gano Excel US team activities states
  const [isActivitiesModalOpen, setIsActivitiesModalOpen] = useState(false);
  const [activitiesList, setActivitiesList] = useState([]);
  const [activityForm, setActivityForm] = useState({ activityType: 'Degustación', details: '' });
  const [isSubmittingActivity, setIsSubmittingActivity] = useState(false);


  const [activeGuideTab, setActiveGuideTab] = useState('folleto'); // 'folleto' | 'beneficios' | 'verdades'
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [language, setLanguage] = useState('es'); // 'es' | 'en'

  const translateProduct = (product, lang) => {
    if (!product) return product;
    if (lang === 'en') {
      return product;
    }
    const translations = {
      'gano-classic': {
        name: 'GanoCafé Classic',
        description: 'Un café negro enriquecido y con cuerpo. Café negro audaz tradicional enriquecido con Ganoderma lucidum.',
        family: 'Bebidas Saludables'
      },
      'gano-mocha': {
        name: 'GanoCafé Mocha',
        description: 'Un moca sedoso y enriquecido. Café premium suave y rico chocolate suizo infusionado con Ganoderma lucidum.',
        family: 'Bebidas Saludables'
      },
      'gano-3in1': {
        name: 'GanoCafé 3-in-1',
        description: 'Un suculento y cremoso café latte enriquecido. Café gourmet enriquecido con Ganoderma lucidum, azúcar pura de caña y crema no láctea.',
        family: 'Bebidas Saludables'
      },
      'gano-tongkat': {
        name: 'GanoCafé Tongkat Ali',
        description: 'Un café enriquecido y energizante. Potente combinación de delicioso café, Ginseng, Longifolia Jack y Ganoderma lucidum.',
        family: 'Bebidas Saludables'
      },
      'gano-schokolade': {
        name: 'Gano Schokolade',
        description: 'Un chocolate caliente suculento y enriquecido. Cacao premium, leche descremada y Ganoderma lucidum para toda la familia.',
        family: 'Bebidas Saludables'
      },
      'gano-creal': {
        name: "Gano C'Real",
        description: 'Un cereal enriquecido dulce y calentito. Granos enteros enriquecidos con Ganoderma lucidum y espirulina.',
        family: 'Bebidas Saludables'
      },
      'gano-tea': {
        name: 'GanoCafé Rooibos Tea',
        description: 'Un té rojo relajante y enriquecido. Té rojo rooibos de Sudáfrica y extracto de Ganoderma lucidum.',
        family: 'Bebidas Saludables'
      },
      'gano-latte-light': {
        name: 'GanoCafé Latte Light',
        description: 'Latte más ligero e inteligente. Solo 4g de azúcar, mezcla suave y cremosa de café con Ganoderma.',
        family: 'Bebidas Saludables'
      },
      'gano-mocha-light': {
        name: 'GanoCafé Mocha Light',
        description: 'Mocha más ligero. Cacao intenso, café premium, solo 4g de azúcar, infusionado con Ganoderma.',
        family: 'Bebidas Saludables'
      },
      'gano-reskine': {
        name: 'RESKINE! Bebida de Colágeno',
        description: 'Soporte de colágeno de belleza desde el interior. Mezcla de fresa y frambuesa con Quinua Roja, Aloe Vera y Ganoderma.',
        family: 'Cuidado Personal'
      },
      'gano-plus': {
        name: 'Gano Plus',
        description: 'Extracto de Ganoderma 10 veces más potente para una máxima protección celular y bienestar total.',
        family: 'Suplementos'
      },
      'gano-lotion': {
        name: 'Loción Reishi Touch',
        description: 'Loción lujosa infusionada con la esencia de Ganoderma, Shiitake, Chaga y manteca de karité.',
        family: 'Cuidado Personal'
      },
      'gano-soap': {
        name: 'Jabón Sense',
        description: 'Jabón de leche de cabra con Ganoderma lucidum, vitamina E y minerales para revitalizar tu piel.',
        family: 'Cuidado Personal'
      },
      'gano-toothpaste': {
        name: 'Pasta Dental Fresh',
        description: 'Crema dental natural sin flúor, con Ganoderma lucidum para encías saludables y sonrisa brillante.',
        family: 'Cuidado Personal'
      },
      'gano-capsules': {
        name: 'Cápsulas Spirit Ganoderma',
        description: 'Cápsulas de Ganoderma lucidum puro (275mg) para apoyo central del sistema inmunológico y celular.',
        family: 'Suplementos'
      },
      'gano-excellium': {
        name: 'Cápsulas Mind Excellium',
        description: 'Cápsulas de micelio de Ganoderma (425mg) para claridad mental, estado de alerta y función cerebral.',
        family: 'Suplementos'
      },
      'gano-cordyceps': {
        name: 'Cápsulas Body Cordyceps',
        description: 'Cápsulas de Cordyceps militaris (450mg) para mejorar el rendimiento físico, oxígeno y estamina.',
        family: 'Suplementos'
      },
      'esp-1': {
        name: 'Paquete de Éxito Ejecutivo 1 (ESP-1)',
        description: 'Paquete de éxito ejecutivo nivel 1. Incluye productos para la venta, materiales de marketing y un 15% de volumen comisionable de grupo (CGV) por 2 meses.',
        family: 'Paquetes'
      },
      'esp-2': {
        name: 'Paquete de Éxito Ejecutivo 2 (ESP-2)',
        description: 'Paquete de éxito ejecutivo nivel 2. Incluye productos para la venta, materiales de marketing y un 16% de volumen comisionable de grupo (CGV) por 4 meses.',
        family: 'Paquetes'
      },
      'esp-3': {
        name: 'Paquete de Éxito Ejecutivo 3 (ESP-3)',
        description: 'Paquete de éxito ejecutivo nivel 3. Incluye productos para la venta, materiales de marketing y un 17% de volumen comisionable de grupo (CGV) por 6 meses.',
        family: 'Paquetes'
      }
    };

    const trans = translations[product.id];
    if (trans) {
      return {
        ...product,
        name: trans.name,
        description: trans.description,
        family: trans.family
      };
    }
    return product;
  };

  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSpeak = (text) => {
    if ('speechSynthesis' in window) {
      if (isSpeaking) {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
      } else {
        window.speechSynthesis.cancel();
        const cleanText = text.replace(/[•✦*#-]/g, '').replace(/\s+/g, ' ').trim();
        const utterance = new SpeechSynthesisUtterance(cleanText);
        const voices = window.speechSynthesis.getVoices();
        const spanishVoice = voices.find(voice => voice.lang.startsWith('es'));
        if (spanishVoice) {
          utterance.voice = spanishVoice;
        }
        utterance.lang = 'es-MX';
        
        utterance.onend = () => {
          setIsSpeaking(false);
        };
        utterance.onerror = () => {
          setIsSpeaking(false);
        };
        
        setIsSpeaking(true);
        window.speechSynthesis.speak(utterance);
      }
    } else {
      alert('La reproducción de voz no está soportada en este navegador.');
    }
  };


  const loadChatThreads = async (userId) => {
    try {
      const res = await fetch(`/api/chats?userId=${userId}`);
      if (res.ok) {
        const data = await res.json();
        setChatThreads(data);
        if (data.length > 0) {
          return data[0].id;
        } else {
          // Create default thread if none exists
          const newThreadRes = await fetch('/api/chats', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ userId, title: 'Chat Principal' })
          });
          if (newThreadRes.ok) {
            const newThread = await newThreadRes.json();
            setChatThreads([newThread]);
            return newThread.id;
          }
        }
      }
    } catch (err) {
      console.error('Error loading chat threads:', err);
    }
    return null;
  };

  const loadThreadMessages = async (threadId) => {
    try {
      const res = await fetch(`/api/chats/${threadId}/messages`);
      if (res.ok) {
        const data = await res.json();
        setChatMessages(data);
      }
    } catch (err) {
      console.error('Error loading thread messages:', err);
    }
  };

  const handleCreateNewThread = async () => {
    const targetUserId = currentUser ? currentUser.id : 'guest-session';
    const title = prompt('Ingresa un título para la conversación:', `Chat ${new Date().toLocaleDateString('es-CO')}`);
    if (title === null) return;
    try {
      const res = await fetch('/api/chats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: targetUserId, title: title.trim() || undefined })
      });
      if (res.ok) {
        const newThread = await res.json();
        setChatThreads(prev => [newThread, ...prev]);
        setActiveThreadId(newThread.id);
        setChatMessages([]);
        setIsThreadsViewOpen(false);
      }
    } catch (err) {
      console.error('Error creating new chat:', err);
    }
  };

  const handleDeleteThread = async (threadId, e) => {
    e.stopPropagation();
    if (!window.confirm('¿Deseas eliminar esta conversación permanentemente?')) return;
    try {
      const res = await fetch(`/api/chats/${threadId}`, { method: 'DELETE' });
      if (res.ok) {
        const remaining = chatThreads.filter(t => t.id !== threadId);
        setChatThreads(remaining);
        if (activeThreadId === threadId) {
          if (remaining.length > 0) {
            setActiveThreadId(remaining[0].id);
            loadThreadMessages(remaining[0].id);
          } else {
            const defaultId = await loadChatThreads(currentUser ? currentUser.id : 'guest-session');
            if (defaultId) {
              setActiveThreadId(defaultId);
              loadThreadMessages(defaultId);
            }
          }
        }
      }
    } catch (err) {
      console.error('Error deleting thread:', err);
    }
  };

  const handleSelectThread = (threadId) => {
    setActiveThreadId(threadId);
    loadThreadMessages(threadId);
    setIsThreadsViewOpen(false);
  };

  useEffect(() => {
    const targetUserId = currentUser ? currentUser.id : 'guest-session';

    const initChat = async () => {
      const activeId = await loadChatThreads(targetUserId);
      if (activeId) {
        setActiveThreadId(activeId);
        loadThreadMessages(activeId);
      }
    };
    initChat();

    if (currentUser && currentUser.email) {
      fetch(`/api/promotions/active?email=${currentUser.email}`)
        .then(res => res.json())
        .then(data => {
          setPromotionsList(data);
          if (data.length > 0) {
            setIsPromoBannerOpen(true);
          }
        })
        .catch(err => console.error('Error fetching promotions:', err));
    } else {
      setPromotionsList([]);
      setIsPromoBannerOpen(false);
    }
  }, [currentUser]);

  const saveUserSession = (user) => {
    if (!user) {
      localStorage.removeItem('aura_current_user');
      return;
    }
    const userToSave = { ...user };
    if (userToSave.avatar && userToSave.avatar.startsWith('data:image/')) {
      delete userToSave.avatar;
    }
    localStorage.setItem('aura_current_user', JSON.stringify(userToSave));
  };

  // Load products, favorites and user session on mount
  useEffect(() => {
    // Check reset parameter
    const params = new URLSearchParams(window.location.search);
    if (params.get('reset') === 'true') {
      const PRODUCTS_KEY = 'aura_db_products';
      const USERS_KEY = 'atelierdbuser';
      const DEFAULT_ADMIN = {
        id: 'usr-admin',
        username: 'Anderson',
        email: 'anderson@ganoexcel.com',
        password: '2026',
        role: 'admin',
        createdAt: new Date().toISOString()
      };

      localStorage.removeItem(PRODUCTS_KEY);
      localStorage.setItem(USERS_KEY, JSON.stringify([DEFAULT_ADMIN]));
      localStorage.removeItem('aura_current_user');
      localStorage.removeItem('aura_cart');

      window.location.href = window.location.origin + window.location.pathname;
      return;
    }

    getProducts().then(data => setProducts(data));

    const savedUser = localStorage.getItem('aura_current_user');
    if (savedUser) {
      try {
        const u = JSON.parse(savedUser);
        setCurrentUser(u);
        setCart(u.cart || []);
        setFavorites(u.favorites || []);

        // Load fresh user data including avatar from DB to prevent quota issues
        fetchCurrentUserDetails(u.id).then(freshUser => {
          if (freshUser) {
            setCurrentUser(freshUser);
            setCart(freshUser.cart || []);
            setFavorites(freshUser.favorites || []);
          }
        });
      } catch (e) {
        console.error('Error parsing user session', e);
      }
    }
  }, []);

  const refreshProductsList = async () => {
    const data = await getProducts();
    setProducts(data);
  };

  const saveCart = (newCart) => {
    setCart(newCart);
    localStorage.setItem('aura_cart', JSON.stringify(newCart));
    if (currentUser) {
      syncUserSession(currentUser.id, newCart, favorites);
    }
  };

  const addToCart = (product) => {
    if (!currentUser) {
      setAuthMode('login');
      setIsAuthModalOpen(true);
      return;
    }
    if (product.stock <= 0) return;

    const existingIndex = cart.findIndex(item => item.id === product.id);
    if (existingIndex > -1) {
      const newCart = [...cart];
      if (newCart[existingIndex].quantity >= product.stock) {
        alert(`No puedes agregar más existencias de las disponibles (${product.stock}).`);
        return;
      }
      newCart[existingIndex].quantity += 1;
      saveCart(newCart);
    } else {
      saveCart([...cart, { ...product, quantity: 1 }]);
    }
    setIsCartOpen(true);
  };

  const updateQuantity = (productId, amount) => {
    if (!currentUser) return;
    const product = products.find(p => p.id === productId);
    const newCart = cart.map(item => {
      if (item.id === productId) {
        const nextQty = item.quantity + amount;
        if (product && nextQty > product.stock) {
          alert(`No puedes superar el límite de existencias disponibles (${product.stock}).`);
          return item;
        }
        return { ...item, quantity: nextQty < 1 ? 1 : nextQty };
      }
      return item;
    });
    saveCart(newCart);
  };

  const removeFromCart = (productId) => {
    if (!currentUser) return;
    saveCart(cart.filter(item => item.id !== productId));
  };

  const toggleFavorite = (productId) => {
    if (!currentUser) {
      setAuthMode('login');
      setIsAuthModalOpen(true);
      return;
    }
    const newFavorites = favorites.includes(productId)
      ? favorites.filter(id => id !== productId)
      : [...favorites, productId];
    setFavorites(newFavorites);
    syncUserSession(currentUser.id, cart, newFavorites);
  };

  const getTotal = () => {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  };

  const formatCOP = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(value);
  };

  const handleCheckout = async () => {
    if (cart.length === 0) return;

    let message = `¡Hola! ✨ Estoy interesado en adquirir los siguientes productos de Reto de bienestar en 7 días (Anderson Ballen):\n\n`;

    if (currentUser) {
      message += `👤 *Cliente*: ${currentUser.username} (${currentUser.email})\n\n`;
    }

    cart.forEach((item, index) => {
      const typeLabel = item.category === 'bebida' ? 'Bebida Saludable' : 'Suplemento';
      message += `🔹 *${item.name}* (${typeLabel})\n`;
      message += `   Cantidad: ${item.quantity}\n\n`;
    });

    message += `¿Están disponibles para envío inmediato?`;

    const encodedMessage = encodeURIComponent(message);
    const andersonPhone = await getAndersonPhone();
    const cleanPhone = andersonPhone.replace(/\D/g, '');
    const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodedMessage}`;

    window.open(whatsappUrl, '_blank');

    setShowOrderSuccess(true);
    setTimeout(() => {
      setShowOrderSuccess(false);
      saveCart([]);
      setIsCartOpen(false);
    }, 3000);
  };

  // Auth Operations
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    try {
      if (authMode === 'login') {
        const loggedUser = await loginUser(authForm.identifier, authForm.password);
        setCurrentUser(loggedUser);
        setCart(loggedUser.cart || []);
        setFavorites(loggedUser.favorites || []);
        saveUserSession(loggedUser);
        setIsAuthModalOpen(false);
      } else {
        if (!authForm.username || !authForm.email || !authForm.password || !authForm.phone) {
          throw new Error('Por favor completa todos los campos obligatorios.');
        }
        const registered = await registerUser(authForm.username, authForm.email, authForm.password, authForm.avatar, authForm.phone);
        setCurrentUser(registered);
        setCart(registered.cart || []);
        setFavorites(registered.favorites || []);
        saveUserSession(registered);
        setIsAuthModalOpen(false);
      }
      setAuthForm({ username: '', email: '', password: '', identifier: '', phone: '', avatar: '' });
    } catch (err) {
      setAuthError(err.message);
    }
  };

  const handleGoogleLoginReal = async (credential) => {
    setAuthError('');
    try {
      const loggedUser = await loginWithGoogleReal(credential);
      setCurrentUser(loggedUser);
      setCart(loggedUser.cart || []);
      setFavorites(loggedUser.favorites || []);
      saveUserSession(loggedUser);
      setIsAuthModalOpen(false);

      if (loggedUser.isNewUser) {
        setGoogleCustomUsername(loggedUser.username);
        setIsGoogleUsernameModalOpen(true);
      }
    } catch (err) {
      setAuthError(err.message || 'Error al iniciar sesión con Google.');
    }
  };

  const handleGoogleUsernameSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !googleCustomUsername.trim()) return;

    try {
      await updateUserProfile(currentUser.id, {
        username: googleCustomUsername.trim()
      });
      const updatedUser = {
        ...currentUser,
        username: googleCustomUsername.trim()
      };
      setCurrentUser(updatedUser);
      saveUserSession(updatedUser);
      setIsGoogleUsernameModalOpen(false);
    } catch (err) {
      console.error('Error updating customized google username:', err);
    }
  };

  useEffect(() => {
    if (isAuthModalOpen) {
      const timer = setTimeout(() => {
        const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || "22183637097-a6314h3rsgf187a59jkbrq2fitc319o9.apps.googleusercontent.com";
        if (window.google && clientId) {
          try {
            window.google.accounts.id.initialize({
              client_id: clientId,
              callback: (response) => {
                if (response.credential) {
                  handleGoogleLoginReal(response.credential);
                }
              }
            });
            window.google.accounts.id.renderButton(
              document.getElementById("google-signin-btn"),
              {
                theme: "filled_blue",
                size: "large",
                width: "350",
                text: "continue_with",
                shape: "pill"
              }
            );
          } catch (err) {
            console.error('Error rendering Google Sign-In button:', err);
          }
        }
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [isAuthModalOpen]);

  const handleUpdateProfileSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    try {
      await updateUserProfile(currentUser.id, {
        avatar: profileForm.avatar,
        phone: profileForm.phone
      });
      const updatedUser = {
        ...currentUser,
        avatar: profileForm.avatar || currentUser.avatar,
        phone: profileForm.phone
      };
      setCurrentUser(updatedUser);
      saveUserSession(updatedUser);
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  const handleOpenProfile = async () => {
    if (!currentUser) return;
    setProfileForm({
      phone: currentUser.phone || '',
      avatar: currentUser.avatar || ''
    });
    setIsProfileModalOpen(true);
    loadActivities();
    if (currentUser.role === 'admin') {
      const usersList = await getAllUsers(currentUser.username);
      setDbUsers(usersList);
      loadProspects();
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCart([]);
    setFavorites([]);
    localStorage.removeItem('aura_current_user');
    localStorage.removeItem('aura_cart');
  };

  // Admin Product Operations
  const handleOpenAdminAdd = () => {
    setAdminEditingProduct(null);
    setCreationMode(null);
    setAdminForm({
      name: '',
      category: 'locion',
      family: '',
      price: 100000,
      stock: 10,
      image: '',
      description: '',
      notesSalida: '',
      notesCorazon: '',
      notesFondo: '',
      notesMaterial: '',
      notesCorte: '',
      notesColor: ''
    });
    setIsAdminModalOpen(true);
  };

  const handleOpenAdminEdit = (product, e) => {
    e.stopPropagation();
    setAdminEditingProduct(product);
    setCreationMode('manual');
    setAdminForm({
      name: product.name,
      category: product.category,
      family: product.family || '',
      price: product.price || 100000,
      stock: product.stock !== undefined ? product.stock : 10,
      image: product.image,
      description: product.description || '',
      notesSalida: product.notes?.salida || '',
      notesCorazon: product.notes?.corazon || '',
      notesFondo: product.notes?.fondo || '',
      notesMaterial: product.notes?.material || '',
      notesCorte: product.notes?.corte || '',
      notesColor: product.notes?.color || ''
    });
    setIsAdminModalOpen(true);
  };

  const auditProductChange = (action, productData, oldProduct = null) => {
    const auditBody = {
      action,
      productId: oldProduct ? oldProduct.id : (productData.id || 'new'),
      productName: productData.name,
      price: productData.price,
      user: currentUser?.username || 'Anderson',
      newStock: productData.stock,
      details: {}
    };
    if (oldProduct) {
      auditBody.oldStock = oldProduct.stock;
      if (oldProduct.price !== productData.price) {
        auditBody.details.priceChange = { old: oldProduct.price, new: productData.price };
      }
      if (oldProduct.name !== productData.name) {
        auditBody.details.nameChange = { old: oldProduct.name, new: productData.name };
      }
      if (oldProduct.description !== productData.description) {
        auditBody.details.descriptionChange = { old: oldProduct.description, new: productData.description };
      }
    }

    fetch('/api/audit-change', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(auditBody)
    }).then(res => res.json())
      .then(async (data) => {
        console.log('Audit logged:', data);
        // Reload transactions in real-time
        try {
          const tRes = await fetch('/api/accounting');
          if (tRes.ok) {
            const tData = await tRes.json();
            setAccountingTransactions(tData.transactions || []);
          }
        } catch (tErr) {
          console.error('Error reloading accounting list:', tErr);
        }
      })
      .catch(err => console.error('Error reporting audit change:', err));
  };

  const handleAdminFormSubmit = async (e) => {
    e.preventDefault();
    if (adminForm.stock === undefined || adminForm.stock === null || adminForm.stock === '') {
      alert('Por favor, ingresa una cantidad de existencias válida (mínimo 0).');
      return;
    }
    const brandName = adminForm.name.split(' ')[0] || 'Atelier';
    const productData = {
      name: adminForm.name,
      brand: brandName,
      category: adminForm.category,
      family: adminForm.family,
      price: Number(adminForm.price) || 100000,
      stock: Number(adminForm.stock),
      image: adminForm.image || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80',
      description: adminForm.description,
      seller: adminForm.category === 'locion' ? 'aura' : 'partner',
      notes: adminForm.category === 'locion' ? {
        salida: adminForm.notesSalida,
        corazon: adminForm.notesCorazon,
        fondo: adminForm.notesFondo
      } : {
        material: adminForm.notesMaterial,
        corte: adminForm.notesCorte,
        color: adminForm.notesColor
      }
    };

    if (adminEditingProduct) {
      await updateProduct(adminEditingProduct.id, productData);
      auditProductChange('update', productData, adminEditingProduct);
    } else {
      const newProduct = await addProduct(productData);
      auditProductChange('create', { ...productData, id: newProduct.id });
    }

    await refreshProductsList();
    setIsAdminModalOpen(false);
  };

  const handleAiSearch = async () => {
    if (!aiSearchQuery.trim()) return;
    setIsAiSearching(true);
    setAiVariants([]);
    try {
      const res = await fetch('/api/ai/search-perfume', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: aiSearchQuery })
      });
      if (res.ok) {
        const data = await res.json();
        setAiVariants(data);
      }
    } catch (err) {
      console.error('Error searching with AI:', err);
    } finally {
      setIsAiSearching(false);
    }
  };

  const handleSelectVariant = async (variant) => {
    setAdminForm(prev => ({
      ...prev,
      name: variant.name,
      family: variant.family,
      description: variant.description,
      notesSalida: variant.notes.salida,
      notesCorazon: variant.notes.corazon,
      notesFondo: variant.notes.fondo,
      price: variant.price || 100000,
      image: ''
    }));

    const originalQuery = aiSearchQuery;
    setAiVariants([]);

    try {
      const imageUrl = variant.imageUrl || 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80';

      setAdminForm(prev => ({
        ...prev,
        image: imageUrl
      }));

      const stockInput = window.prompt(`¿Cuántas existencias deseas registrar para "${variant.name}"?`, "10");
      const finalStock = Number(stockInput) || 10;

      const productData = {
        name: variant.name,
        category: 'locion',
        family: variant.family,
        price: variant.price || 100000,
        stock: finalStock,
        image: imageUrl,
        description: variant.description,
        seller: 'aura',
        notes: {
          salida: variant.notes.salida,
          corazon: variant.notes.corazon,
          fondo: variant.notes.fondo
        }
      };

      const newProduct = await addProduct(productData);
      auditProductChange('create', { ...productData, id: newProduct.id });
      await refreshProductsList();
      setIsAdminModalOpen(false);
    } catch (err) {
      console.error('Error selecting variant:', err);
    }
  };

  const handleScanPerfumeImage = async (base64Image) => {
    setIsScanningImage(true);
    try {
      const res = await fetch('/api/ai/scan-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: base64Image })
      });
      if (res.ok) {
        const data = await res.json();
        setAdminForm({
          name: data.name || '',
          category: 'locion',
          family: data.family || '',
          price: data.price || 180000,
          stock: '',
          image: base64Image,
          description: data.description || '',
          notesSalida: data.notes?.salida || '',
          notesCorazon: data.notes?.corazon || '',
          notesFondo: data.notes?.fondo || '',
          notesMaterial: '',
          notesCorte: '',
          notesColor: ''
        });

        setCreationMode('manual');
      } else {
        alert('No se pudo analizar la imagen con la IA. Inténtalo de nuevo o usa el modo manual.');
      }
    } catch (err) {
      console.error('Error scanning image:', err);
      alert('Ocurrió un error al procesar el escaneo de imagen.');
    } finally {
      setIsScanningImage(false);
    }
  };

  const handleSendChatMessage = async () => {
    if (!chatInput.trim()) return;
    if (!activeThreadId) {
      alert('Cargando conversación...');
      return;
    }
    const newMsg = { role: 'user', content: chatInput };
    const updatedMessages = [...chatMessages, newMsg];
    setChatMessages(updatedMessages);
    setChatInput('');
    setIsChatSending(true);

    try {
      const res = await fetch(`/api/chats/${activeThreadId}/messages`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          content: newMsg.content,
          user: currentUser ? currentUser.username : null
        })
      });
      if (res.ok) {
        const data = await res.json();
        setChatMessages(prev => [...prev, {
          role: 'model',
          content: data.text,
          recommendedProductIds: data.recommendedProductIds
        }]);
      }
    } catch (err) {
      console.error('Error calling Chatbot:', err);
      setChatMessages(prev => [...prev, { role: 'model', content: 'Disculpa, ocurrió un error al comunicarme con mi servidor.' }]);
    } finally {
      setIsChatSending(false);
    }
  };

  const handleOpenAccounting = async () => {
    setIsAccountingOpen(true);
    try {
      const res = await fetch('/api/accounting');
      if (res.ok) {
        const data = await res.json();
        setAccountingTransactions(data.transactions || []);
      }
    } catch (err) {
      console.error('Error fetching transactions:', err);
    }
  };

  const handleAddTransactionSubmit = async (e) => {
    e.preventDefault();
    const months = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const dateObj = new Date(accountingForm.date + 'T12:00:00');
    const transactionMonth = months[dateObj.getMonth()];

    try {
      const res = await fetch('/api/accounting', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: accountingForm.date,
          month: transactionMonth,
          type: accountingForm.type,
          category: accountingForm.category,
          concept: accountingForm.concept,
          budget: Number(accountingForm.budget) || 0,
          amount: Number(accountingForm.amount) || 0
        })
      });
      if (res.ok) {
        setAccountingForm({
          date: new Date().toISOString().split('T')[0],
          type: 'Ingreso',
          category: 'Negocio',
          concept: '',
          budget: '',
          amount: ''
        });
        const tRes = await fetch('/api/accounting');
        if (tRes.ok) {
          const tData = await tRes.json();
          setAccountingTransactions(tData.transactions || []);
        }
      }
    } catch (err) {
      console.error('Error saving transaction:', err);
    }
  };

  const handleAnalyzeFinances = async () => {
    setIsAnalyzingFinances(true);
    setFinancialAnalysis('');
    setIsAnalysisModalOpen(true);
    try {
      const res = await fetch('/api/accounting/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ month: selectedAccountingMonth })
      });
      if (res.ok) {
        const data = await res.json();
        setFinancialAnalysis(data.analysis);
      } else {
        setFinancialAnalysis('No se pudo generar el análisis en este momento. Inténtalo más tarde.');
      }
    } catch (err) {
      console.error('Error analyzing finances:', err);
      setFinancialAnalysis('Ocurrió un error de conexión al intentar analizar tus finanzas.');
    } finally {
      setIsAnalyzingFinances(false);
    }
  };

  const handleDeleteProductClick = async (productId, e) => {
    e.stopPropagation();
    const productToDelete = products.find(p => p.id === productId);
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto permanentemente?')) {
      if (productToDelete) {
        auditProductChange('delete', productToDelete);
      }
      await deleteProduct(productId);
      await refreshProductsList();
    }
  };

  const handleOpenUsersManagement = async () => {
    if (currentUser?.role !== 'admin') return;
    setIsUsersModalOpen(true);
    const usersList = await getAllUsers(currentUser.username);
    setDbUsers(usersList);
  };

  const handleEditUserClick = (user) => {
    setAdminEditingUser(user);
    setUserForm({
      username: user.username,
      email: user.email,
      role: user.role,
      password: ''
    });
  };

  const handleUserFormSubmit = async (e) => {
    e.preventDefault();
    if (!adminEditingUser) return;

    const updatePayload = {
      username: userForm.username,
      email: userForm.email,
      role: userForm.role
    };

    if (userForm.password) {
      updatePayload.password = userForm.password;
    }

    await updateUser(currentUser.username, adminEditingUser.id, updatePayload);

    if (currentUser.id === adminEditingUser.id) {
      const updatedUser = {
        ...currentUser,
        username: userForm.username,
        email: userForm.email,
        role: userForm.role
      };
      setCurrentUser(updatedUser);
      saveUserSession(updatedUser);
    }

    setAdminEditingUser(null);
    const usersList = await getAllUsers(currentUser.username);
    setDbUsers(usersList);
  };

  const handleDeleteUserClick = async (userId) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario permanentemente?')) {
      await deleteUser(currentUser.username, userId);

      if (currentUser.id === userId) {
        handleLogout();
        setIsUsersModalOpen(false);
      } else {
        const usersList = await getAllUsers(currentUser.username);
        setDbUsers(usersList);
      }
    }
  };

  // Prospect Operations Handlers
  const handleProspectSubmit = async (e) => {
    e.preventDefault();
    setIsSubmittingProspect(true);
    setProspectSuccessMsg('');
    try {
      const res = await fetch('/api/prospects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prospectForm)
      });
      if (res.ok) {
        setProspectSuccessMsg('¡Tu postulación ha sido recibida con éxito! Anderson se pondrá en contacto contigo pronto.');
        setProspectForm({ name: '', email: '', phone: '', message: '' });
      } else {
        alert('Ocurrió un error al enviar tus datos. Inténtalo de nuevo.');
      }
    } catch (err) {
      console.error('Error submitting prospect:', err);
    } finally {
      setIsSubmittingProspect(false);
    }
  };

  const loadProspects = async () => {
    try {
      const res = await fetch('/api/prospects');
      if (res.ok) {
        const data = await res.json();
        setProspectsList(data);
      }
    } catch (err) {
      console.error('Error loading prospects:', err);
    }
  };

  const handleUpdateProspectStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/prospects/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        loadProspects();
      }
    } catch (err) {
      console.error('Error updating prospect status:', err);
    }
  };

  const handleDeleteProspect = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar este prospecto?')) return;
    try {
      const res = await fetch(`/api/prospects/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        loadProspects();
      }
    } catch (err) {
      console.error('Error deleting prospect:', err);
    }
  };

  // Team Activities Operations Handlers
  const loadActivities = async () => {
    try {
      const res = await fetch('/api/activities');
      if (res.ok) {
        const data = await res.json();
        setActivitiesList(data);
      }
    } catch (err) {
      console.error('Error loading activities:', err);
    }
  };

  const handleActivitySubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return;
    setIsSubmittingActivity(true);
    try {
      const res = await fetch('/api/activities', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: currentUser.username,
          activityType: activityForm.activityType,
          details: activityForm.details
        })
      });
      if (res.ok) {
        alert('¡Actividad registrada con éxito!');
        setActivityForm({ activityType: 'Degustación', details: '' });
        loadActivities();
      } else {
        alert('Error al registrar la actividad.');
      }
    } catch (err) {
      console.error('Error submitting activity:', err);
    } finally {
      setIsSubmittingActivity(false);
    }
  };

  const handleUpdateActivityStatus = async (id, status) => {
    try {
      const res = await fetch(`/api/activities/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (res.ok) {
        loadActivities();
      }
    } catch (err) {
      console.error('Error updating activity status:', err);
    }
  };

  const handleDeleteActivity = async (id) => {
    if (!window.confirm('¿Seguro que deseas eliminar esta actividad?')) return;
    try {
      const res = await fetch(`/api/activities/${id}`, {
        method: 'DELETE'
      });
      if (res.ok) {
        loadActivities();
      }
    } catch (err) {
      console.error('Error deleting activity:', err);
    }
  };


  // Filter products list
  const filteredProducts = products.filter(product => {
    // Ensure locion maps correctly to product.category === 'locion'
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;

    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (product.family && product.family.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (product.description && product.description.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesFamily = selectedFamily === 'all' ||
      (product.family && product.family.toLowerCase().includes(selectedFamily.toLowerCase()));

    return matchesCategory && matchesSearch && matchesFamily;
  });

  const families = ['all', ...new Set(products.filter(p => p.category === 'bebida').map(p => {
    return p.family ? p.family.split(' ')[0] : 'Otros';
  }))];

  const isAdmin = currentUser?.role === 'admin';

  return (
    <MotionProvider sections={['hero', 'stage3d', 'showcase', 'reto', 'roi', 'guia', 'catalogo']}>
    <SmoothScroll>
      <MagneticCursor />
      {/* GTA VI Scroll Progress Indicator — barra dorada/roja en la parte superior */}
      <div className="gta-scroll-indicator" aria-hidden="true" />
      {/* Cortina de transición entre secciones */}
      <PageTransition trigger={selectedCategory} />
      <div className="min-h-screen bg-transparent text-luxury-black relative font-sans flex flex-col md:flex-row">

        {/* GLOBAL 3D WEBGL BACKDROP CANVAS & SCROLL ENGINE */}
        <Global3DBackdropCanvas activeSection={activeSection} scrollProgress={globalScrollProgress} />

        {/* IME: DYNAMIC SCROLL BACKGROUND, PARTICLES ENGINE & IMMERSIVE NAV */}
        <ScrollBackground />
        <ParticlesEngine />
        <ImmersiveNav sections={[
          { id: 'hero', label: 'Portada' },
          { id: 'reto', label: 'Reto 7 Días' },
          { id: 'stage3d', label: 'Fórmula 3D' },
          { id: 'roi', label: 'Calculadora' },
          { id: 'guia', label: 'Guía Salud' },
          { id: 'catalogo', label: 'Catálogo' },
        ]} />
        <WhatsAppFloatingPulse language={language} />

      {/* AMBIENT ORBS — 5 floating orbs with pulse animation */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" style={{ zIndex: 0 }} aria-hidden="true">
        {/* Orb 1 — Gold top-right */}
        <div
          className="absolute rounded-full"
          style={{
            top: '8%', right: '-5%',
            width: '45vw', height: '45vw',
            background: 'radial-gradient(circle, rgba(212,163,66,0.07) 0%, transparent 70%)',
            animation: 'ambientFloat1 18s ease-in-out infinite',
          }}
        />
        {/* Orb 2 — Red-brown bottom-left */}
        <div
          className="absolute rounded-full"
          style={{
            bottom: '10%', left: '-8%',
            width: '50vw', height: '50vw',
            background: 'radial-gradient(circle, rgba(92,37,24,0.08) 0%, transparent 70%)',
            animation: 'ambientFloat2 22s ease-in-out infinite',
          }}
        />
        {/* Orb 3 — Gold center-left */}
        <div
          className="absolute rounded-full"
          style={{
            top: '40%', left: '15%',
            width: '25vw', height: '25vw',
            background: 'radial-gradient(circle, rgba(212,163,66,0.04) 0%, transparent 70%)',
            animation: 'ambientFloat3 15s ease-in-out infinite',
          }}
        />
        {/* Orb 4 — Red micro */}
        <div
          className="absolute rounded-full"
          style={{
            top: '65%', right: '20%',
            width: '18vw', height: '18vw',
            background: 'radial-gradient(circle, rgba(211,47,47,0.05) 0%, transparent 70%)',
            animation: 'ambientFloat1 12s ease-in-out infinite reverse',
          }}
        />
        {/* Subtle grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: 'linear-gradient(rgba(212,163,66,1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,163,66,1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      {/* LEFT SIDEBAR NAVIGATION (Desktop Only) */}
      <aside className="hidden md:flex flex-col justify-between w-64 h-screen sticky top-0 bg-[#0A0603]/97 backdrop-blur-2xl border-r border-gold-500/15 p-6 z-40 shrink-0" style={{ boxShadow: '4px 0 40px rgba(0,0,0,0.6), inset -1px 0 0 rgba(212,163,66,0.08)' }}>
        <div className="space-y-7">
          {/* Logo & Brand */}
          <div className="space-y-2 pb-2">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-1 h-8 rounded-full" style={{ background: 'linear-gradient(180deg, #D4A342, #C48B36)' }} />
              <div>
                <h1 className="font-serif text-base font-black tracking-tight text-white leading-tight">{uiTranslations[language].title}</h1>
                <span className="text-[9px] tracking-[0.2em] text-[#D4A342] font-extrabold uppercase flex items-center gap-1 mt-0.5">
                  ANDERSON BALLEN
                  <span className="px-1.5 py-0.2 rounded bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 text-luxury-black font-black text-[9px] shadow-[0_0_10px_rgba(212,163,66,0.5)]">
                    R#1
                  </span>
                </span>
              </div>
            </div>
            <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, rgba(212,163,66,0.4), transparent)' }} />
          </div>

          {/* Language Selector Toggle */}
          <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#1E0F0B] border border-gold-500/30">
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">{language === 'es' ? 'Idioma' : 'Language'}</span>
            <button
              onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
              className="px-3 py-1 text-[10px] font-extrabold rounded-lg bg-gradient-to-r from-gold-600 to-gold-500 text-luxury-black hover:from-gold-500 hover:to-gold-400 shadow-md transition-all uppercase cursor-pointer"
            >
              {language === 'es' ? 'Español' : 'English'}
            </button>
          </div>

          {/* Switch to New Version */}
          <a
            href="./nueva/"
            className="flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#D4A342]/15 via-[#D32F2F]/15 to-[#D4A342]/15 hover:from-[#D4A342]/30 hover:to-[#D32F2F]/25 border border-[#D4A342]/45 hover:border-[#F0D080] text-[#F0D080] text-[10px] font-extrabold uppercase tracking-wider transition-all shadow-[0_0_20px_rgba(212,163,66,0.18)]"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4A342]" />
            <span>{language === 'es' ? 'Ver Versión Nueva' : 'Try New Version'}</span>
          </a>

          {/* Navigation Links */}
          <nav className="flex flex-col gap-1.5">
            {[
              {
                id: 'presentacion',
                label: uiTranslations[language].presentacion || 'Presentación',
                icon: (
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                action: () => { setSelectedCategory('presentacion'); setIsMobileMenuOpen(false); },
              },
              {
                id: 'all',
                label: uiTranslations[language].inicio,
                icon: <Sparkles className="w-4 h-4" />,
                action: () => { setSelectedCategory('all'); setSelectedSeller('all'); setIsMobileMenuOpen(false); },
              },
              {
                id: 'bebida',
                label: uiTranslations[language].cafeyte,
                icon: <Coffee className="w-4 h-4" />,
                action: () => { setSelectedCategory('bebida'); setSelectedSeller('gano'); setIsMobileMenuOpen(false); },
              },
              {
                id: 'oportunidad',
                label: uiTranslations[language].oportunidad,
                icon: <Users className="w-4 h-4" />,
                action: () => { setSelectedCategory('oportunidad'); setIsMobileMenuOpen(false); },
              },
            ].map(({ id, label, icon, action }) => {
              const isActive = selectedCategory === id || (id === 'bebida' && selectedCategory === 'locion');
              return (
                <button
                  key={id}
                  onClick={action}
                  className="relative flex items-center gap-3 w-full px-4 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer group overflow-hidden"
                  style={{
                    background: isActive
                      ? 'linear-gradient(135deg, rgba(212,163,66,0.18) 0%, rgba(212,163,66,0.05) 100%)'
                      : 'transparent',
                    border: isActive ? '1px solid rgba(212,163,66,0.35)' : '1px solid transparent',
                    color: isActive ? '#D4A342' : 'rgba(161,161,170,0.8)',
                    boxShadow: isActive ? '0 0 20px rgba(212,163,66,0.08) inset' : 'none',
                  }}
                >
                  {/* Barra indicadora lateral */}
                  {isActive && (
                    <div
                      className="absolute left-0 top-2 bottom-2 w-0.5 rounded-r-full"
                      style={{ background: 'linear-gradient(180deg, #D4A342, #C48B36)', boxShadow: '0 0 8px rgba(212,163,66,0.6)' }}
                    />
                  )}
                  {/* Shimmer en hover */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                    style={{ background: 'linear-gradient(90deg, transparent, rgba(212,163,66,0.04), transparent)' }}
                  />
                  <span className={`transition-colors duration-300 ${isActive ? 'text-[#D4A342]' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                    {icon}
                  </span>
                  <span className={`transition-colors duration-300 ${isActive ? '' : 'group-hover:text-white'}`}>
                    {label}
                  </span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full" style={{ background: '#D4A342', boxShadow: '0 0 6px rgba(212,163,66,0.8)' }} />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User profile / session trigger at the bottom of sidebar */}
        <div className="border-t border-gold-500/20 pt-4">
          {currentUser ? (
            <div className="flex flex-col gap-3">
              <div
                onClick={handleOpenProfile}
                className="flex items-center gap-3 cursor-pointer group hover:bg-white/5 p-2 rounded-xl transition-all"
              >
                {currentUser.avatar ? (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.username}
                    className="w-8 h-8 rounded-full object-cover border border-gold-500/40"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-[#1E0F0B] border border-gold-500/30 flex items-center justify-center text-gold-400">
                    <User className="w-4 h-4" />
                  </div>
                )}
                <div className="flex flex-col min-w-0">
                  <span className="text-[10px] text-zinc-400">Mi Cuenta</span>
                  <span className="text-xs font-bold text-white truncate">{currentUser.username}</span>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center justify-center gap-2 w-full py-2 border border-red-500/30 hover:border-red-500 bg-red-950/20 rounded-xl text-[10px] font-bold uppercase text-red-400 transition-all cursor-pointer"
              >
                <LogOut className="w-3 h-3" /> {uiTranslations[language].cerrarsesion}
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              className="flex items-center justify-center gap-2 w-full py-3 glass-panel-dark border border-gold-500/30 hover:border-gold-400 text-gold-300 hover:text-white rounded-xl text-xs font-extrabold uppercase transition-all shadow-lg cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-gold-400" /> {uiTranslations[language].iniciarsesion}
            </button>
          )}
        </div>
      </aside>
 
      {/* MOBILE HEADER & BOTTOM NAV BAR */}
      <header className="md:hidden sticky top-0 z-40 bg-[#0B0604]/90 backdrop-blur-xl border-b border-gold-500/20 p-4 flex items-center justify-between shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="p-2 rounded-xl border border-gold-500/30 bg-[#1A0E0A] text-gold-400 hover:border-gold-400 transition-all shadow-md active:scale-95 cursor-pointer"
            aria-label="Abrir menú"
          >
            <Menu className="w-5 h-5 text-gold-400" />
          </button>
          <div className="flex flex-col min-w-0">
            <span className="font-serif text-[11px] sm:text-sm font-bold text-white tracking-wide leading-tight whitespace-nowrap truncate max-w-[155px] sm:max-w-none">{uiTranslations[language].title}</span>
            <span className="text-[9px] font-black uppercase tracking-widest text-gold-400/90 flex items-center gap-1">
              ANDERSON BALLEN
              <span className="px-1.5 py-0.2 rounded bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 text-luxury-black font-black text-[9px] shadow-[0_0_10px_rgba(212,163,66,0.5)]">
                R#1
              </span>
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {/* Switch to New Version (Mobile) */}
          <a
            href="./nueva/"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-[10px] font-extrabold rounded-lg border border-[#D4A342]/50 bg-[#D4A342]/15 text-[#F0D080] hover:border-[#F0D080] transition-all uppercase shadow-sm"
            title={language === 'es' ? 'Cambiar a Versión Nueva' : 'Switch to New Version'}
          >
            <Sparkles className="w-3 h-3 text-[#D4A342]" />
            <span>{language === 'es' ? 'Nueva' : 'New'}</span>
          </a>

          {/* Language Selector Toggle */}
          <button
            onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
            className="px-2.5 py-1 text-[10px] font-extrabold rounded-lg border border-gold-500/30 bg-[#1A0E0A] text-gold-400 hover:border-gold-400 transition-all uppercase cursor-pointer shadow-sm"
          >
            {language === 'es' ? 'ES' : 'EN'}
          </button>

          {currentUser && currentUser.role !== 'admin' && (
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative p-2 rounded-full border border-gold-500/30 bg-[#1A0E0A] text-gold-400 hover:border-gold-400 transition-all"
            >
              <ShoppingBag className="w-4 h-4" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-gano-red text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-md">
                  {cart.reduce((t, i) => t + i.quantity, 0)}
                </span>
              )}
            </button>
          )}
          {currentUser ? (
            <img
              onClick={handleOpenProfile}
              src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
              className="w-8 h-8 rounded-full border border-gold-500/40 cursor-pointer object-cover"
            />
          ) : (
            <button
              onClick={() => { setAuthMode('login'); setIsAuthModalOpen(true); }}
              className="p-2 border border-gold-500/30 bg-[#1A0E0A] rounded-full text-gold-400 hover:border-gold-400 transition-all"
            >
              <LogIn className="w-4 h-4 text-gold-400" />
            </button>
          )}
        </div>
      </header>

      {/* MOBILE DRAWER SHEET / OVERLAY (Bottom-to-Top Slide) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-50 flex items-end justify-center">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md"
            />

            {/* Bottom Sheet Panel */}
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="relative w-full max-w-lg bg-[#0D0704]/98 backdrop-blur-2xl border-t border-gold-500/30 rounded-t-3xl p-5 sm:p-6 flex flex-col justify-between z-10 shadow-[0_-15px_50px_rgba(0,0,0,0.95)] max-h-[85vh] overflow-y-auto overflow-x-hidden"
            >
              {/* Pull handle bar */}
              <div className="w-12 h-1.5 rounded-full bg-gold-500/40 mx-auto mb-4" />

              <div className="space-y-6">
                {/* Header with Close Button */}
                <div className="flex items-center justify-between pb-4 border-b border-gold-500/20">
                  <div className="flex items-center gap-2.5">
                    <div className="w-1 h-8 rounded-full bg-gradient-to-b from-gold-400 to-gold-600 shadow-[0_0_10px_rgba(212,163,66,0.5)]" />
                    <div>
                      <h2 className="font-serif text-sm font-black text-white tracking-wide">{uiTranslations[language].title}</h2>
                      <span className="text-[9px] tracking-[0.2em] text-gold-400 font-extrabold uppercase flex items-center gap-1 mt-0.5">
                        ANDERSON BALLEN
                        <span className="px-1.5 py-0.2 rounded bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 text-luxury-black font-black text-[9px] shadow-[0_0_10px_rgba(212,163,66,0.5)]">
                          R#1
                        </span>
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 rounded-xl border border-gold-500/30 bg-[#1E0F0B] text-gold-400 hover:text-white transition-all active:scale-95 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Navigation Items (Presentación FIRST!) */}
                <nav className="flex flex-col gap-2.5">
                  {[
                    {
                      id: 'presentacion',
                      label: uiTranslations[language].presentacion || 'Presentación',
                      desc: 'Experiencia Cinemática Completa',
                      icon: (
                        <svg className="w-5 h-5 text-gold-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      ),
                      action: () => { setSelectedCategory('presentacion'); setIsMobileMenuOpen(false); },
                    },
                    {
                      id: 'all',
                      label: uiTranslations[language].inicio,
                      desc: 'Portada & Reto de 7 Días',
                      icon: <Sparkles className="w-5 h-5 text-gold-400" />,
                      action: () => { setSelectedCategory('all'); setSelectedSeller('all'); setIsMobileMenuOpen(false); },
                    },
                    {
                      id: 'bebida',
                      label: uiTranslations[language].cafeyte,
                      desc: 'Catálogo de Bebidas Saludables',
                      icon: <Coffee className="w-5 h-5 text-gold-400" />,
                      action: () => { setSelectedCategory('bebida'); setSelectedSeller('gano'); setIsMobileMenuOpen(false); },
                    },
                    {
                      id: 'oportunidad',
                      label: uiTranslations[language].oportunidad,
                      desc: 'Afiliación & Negocio en USA',
                      icon: <Users className="w-5 h-5 text-gold-400" />,
                      action: () => { setSelectedCategory('oportunidad'); setIsMobileMenuOpen(false); },
                    },
                  ].map(({ id, label, desc, icon, action }) => {
                    const active = selectedCategory === id;
                    return (
                      <button
                        key={id}
                        onClick={action}
                        className={`flex items-center gap-3.5 p-3.5 rounded-2xl border text-left transition-all duration-300 cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-gold-500/25 via-gold-500/10 to-transparent border-gold-400 text-white shadow-[0_0_20px_rgba(212,163,66,0.2)]'
                            : 'bg-[#180E0A]/60 border-gold-500/15 text-zinc-300 hover:border-gold-400/50 hover:bg-[#22130D]'
                        }`}
                      >
                        <div className={`p-2.5 rounded-xl border ${active ? 'bg-gold-500/20 border-gold-400/50' : 'bg-[#120704] border-gold-500/20'}`}>
                          {icon}
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="text-xs font-black uppercase tracking-wider text-white">{label}</span>
                          <span className="text-[10px] text-zinc-400 truncate">{desc}</span>
                        </div>
                      </button>
                    );
                  })}
                </nav>
              </div>

              {/* User / Session, Admin & Language in Drawer */}
              <div className="pt-6 border-t border-gold-500/20 space-y-3 mt-4">
                {/* Admin Quick Actions */}
                {isAdmin && (
                  <div className="p-3 rounded-xl bg-[#140B07] border border-gold-500/30 space-y-2 mb-3">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gold-400 block">Administración</span>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={() => { setIsMobileMenuOpen(false); setIsInventoryModalOpen(true); }}
                        className="flex items-center gap-2 p-2 rounded-lg bg-[#1F110B] border border-gold-500/20 text-xs text-zinc-300 hover:text-white"
                      >
                        <Package className="w-3.5 h-3.5 text-amber-500" /> Inventario
                      </button>
                      <button
                        onClick={() => { setIsMobileMenuOpen(false); handleOpenAdminAdd(); }}
                        className="flex items-center gap-2 p-2 rounded-lg bg-[#1F110B] border border-gold-500/20 text-xs text-zinc-300 hover:text-white"
                      >
                        <PlusCircle className="w-3.5 h-3.5 text-gold-500" /> Producto
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between p-3 rounded-xl bg-[#180E0A] border border-gold-500/30 text-xs text-zinc-300">
                  <span>{language === 'es' ? 'Idioma Seleccionado' : 'Selected Language'}</span>
                  <button
                    onClick={() => setLanguage(language === 'es' ? 'en' : 'es')}
                    className="px-3 py-1 rounded-lg bg-gradient-to-r from-gold-600 to-gold-500 text-luxury-black font-extrabold text-[10px] uppercase shadow-md"
                  >
                    {language === 'es' ? 'Español' : 'English'}
                  </button>
                </div>

                {currentUser ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-[#180E0A] border border-gold-500/20">
                    <div className="flex items-center gap-2">
                      <img
                        src={currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80'}
                        className="w-7 h-7 rounded-full object-cover border border-gold-500/40"
                      />
                      <span className="text-xs font-bold text-white truncate max-w-[120px]">{currentUser.username}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="px-2.5 py-1 text-[10px] font-bold text-red-400 bg-red-950/40 border border-red-500/30 rounded-lg uppercase"
                    >
                      {uiTranslations[language].cerrarsesion}
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => { setIsMobileMenuOpen(false); setAuthMode('login'); setIsAuthModalOpen(true); }}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-luxury-black text-xs font-extrabold uppercase shadow-lg text-center flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" /> {uiTranslations[language].iniciarsesion}
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* BOTTOM MOBILE NAV BAR — Dark Glassmorphism */}
      <nav
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 flex justify-around items-center px-2 pb-safe"
        style={{
          background: 'rgba(8,5,2,0.88)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          borderTop: '1px solid rgba(212,163,66,0.12)',
          boxShadow: '0 -12px 40px rgba(0,0,0,0.5), 0 -1px 0 rgba(212,163,66,0.08)',
          paddingTop: '10px',
          paddingBottom: 'max(10px, env(safe-area-inset-bottom, 10px))',
        }}
      >
        {[
          {
            id: 'presentacion',
            label: uiTranslations[language].presentacion || 'Presentación',
            action: () => setSelectedCategory('presentacion'),
            icon: (active) => (
              <svg className={`w-5 h-5 mb-0.5 transition-all duration-300 ${active ? 'scale-110' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            ),
          },
          {
            id: 'all',
            label: uiTranslations[language].inicio,
            action: () => { setSelectedCategory('all'); setSelectedSeller('all'); },
            icon: (active) => <Sparkles className={`w-5 h-5 mb-0.5 transition-all duration-300 ${active ? 'scale-110' : ''}`} />,
          },
          {
            id: 'bebida',
            label: uiTranslations[language].cafeyte,
            action: () => { setSelectedCategory('bebida'); setSelectedSeller('gano'); },
            icon: (active) => <Coffee className={`w-5 h-5 mb-0.5 transition-all duration-300 ${active ? 'scale-110' : ''}`} />,
          },
          {
            id: 'oportunidad',
            label: uiTranslations[language].oportunidad,
            action: () => setSelectedCategory('oportunidad'),
            icon: (active) => <Users className={`w-5 h-5 mb-0.5 transition-all duration-300 ${active ? 'scale-110' : ''}`} />,
          },
        ].map(({ id, label, action, icon }) => {
          const active = selectedCategory === id;
          return (
            <button
              key={id}
              onClick={action}
              className="relative flex flex-col items-center text-[9px] font-black uppercase tracking-wider cursor-pointer transition-all duration-300 px-3 py-1"
              style={{ color: active ? '#D4A342' : 'rgba(161,161,170,0.6)', minWidth: 56 }}
            >
              {/* Active top bar */}
              {active && (
                <div
                  className="absolute -top-[10px] left-1/2 -translate-x-1/2 rounded-b-full"
                  style={{
                    width: 32, height: 3,
                    background: 'linear-gradient(90deg, #D4A342, #F0D080, #C48B36)',
                    boxShadow: '0 0 12px rgba(212,163,66,0.8)',
                  }}
                />
              )}
              {/* Active glow bg */}
              {active && (
                <div
                  className="absolute inset-0 rounded-xl"
                  style={{ background: 'radial-gradient(ellipse at center, rgba(212,163,66,0.12) 0%, transparent 75%)' }}
                />
              )}
              {icon(active)}
              <span className="leading-none">{label}</span>
            </button>
          );
        })}
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className={`flex-1 min-w-0 min-h-screen ${selectedCategory === 'presentacion' ? 'p-0 pb-20 md:pb-0' : 'p-4 sm:p-6 pb-24 md:pb-6'}`}>
        <div
          key={selectedCategory}
          className={selectedCategory === 'presentacion' ? 'w-full' : 'max-w-7xl mx-auto space-y-12 page-fade-in'}
        >
          {currentUser && currentUser.role !== 'admin' && (
            <div className="hidden md:flex justify-end mb-4">
              <button
                onClick={() => setIsCartOpen(true)}
                className="relative p-3 rounded-full border border-zinc-200 bg-white text-zinc-700 hover:border-gano-brown transition-all shadow-sm"
              >
                <ShoppingBag className="w-5 h-5" />
                {cart.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-gano-red text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {cart.reduce((t, i) => t + i.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          )}

          {/* ───────────────────────────────────────────────────────────
              SECCIÓN PRESENTACIÓN CINEMÁTICA GTA VI
              Experiencia visual completa con:
               - Hero fullscreen con zoom scrubbed
               - Ticker horizontal infinito
               - 3 slides narrativos con clip-path diagonal
               - Stats grid con GSAP count-up + stagger
          ─────────────────────────────────────────────────────────── */}
          {selectedCategory === 'presentacion' && (
            <div className="w-full">
              <PresentacionCinematica
                language={language}
                uiTranslations={uiTranslations}
                products={products}
                onAddToCart={addToCart}
                onNavigate={(section) => {
                  if (section === 'reto' || section === 'inicio') {
                    setSelectedCategory('all');
                    setTimeout(() => {
                      if (section === 'reto') {
                        document.getElementById('reto')?.scrollIntoView({ behavior: 'smooth' });
                      } else {
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }, 150);
                  } else if (section === 'cafe') {
                    setSelectedCategory('bebida');
                    setSelectedSeller('gano');
                  } else if (section === 'oportunidad') {
                    setSelectedCategory('oportunidad');
                  }
                }}
              />
            </div>
          )}


          {/* HERO SECTION & METRICS (Render only on Inicio) */}
          {selectedCategory === 'all' && (
            <>
              {/* ESCENA 1: HERO CINEMATOGRÁFICO & WEBGL FLOATING MESH */}
              <div id="hero" data-section-3d="hero">
                <KineticSectionWrapper variant="blurReveal" duration={1.4}>
                  <Hero3DShowcase
                    uiTranslations={uiTranslations}
                    language={language}
                    setSelectedCategory={setSelectedCategory}
                    setSelectedSeller={setSelectedSeller}
                    onOpenTrailer={() => setIsTrailerOpen(true)}
                  />
                </KineticSectionWrapper>
              </div>

              <SectionTransition topColor="transparent" bottomColor="#FAF6F0" shape="organicWave" height={90} />

              {/* ESCENA 3: REVELACIÓN DE FÓRMULA & SECCIÓN VIP */}
              <div id="stage3d" data-section-3d="stage3d" className="space-y-12">
                <KineticSectionWrapper variant="rotateIn" duration={1.2}>
                  <VipHoloCard3D
                    distributorName="Anderson Daniel Ballen"
                    title="Distribuidor Independiente Autorizado EE. UU."
                    code="US-8849201"
                  />
                </KineticSectionWrapper>
              </div>





              {/* ESCENA 4: INTELIGENCIA NUTRICIONAL & CALCULADORA ROI */}
              <div id="roi" data-section-3d="roi" className="space-y-12">
                <KineticSectionWrapper>
                  <FinancialROICalculator3D onOpenProspectForm={() => setIsProspectsModalOpen(true)} />
                </KineticSectionWrapper>

                <KineticSectionWrapper className="my-8 h-[240px] max-w-6xl mx-auto px-4 sm:px-6">
                  <LiquidShaderCanvas />
                </KineticSectionWrapper>

                <div id="guia" data-section-3d="guia">
                  <KineticSectionWrapper>
                    <GuiaBienestarInteractive
                      uiTranslations={uiTranslations}
                      language={language}
                      activeGuideTab={activeGuideTab}
                      setActiveGuideTab={setActiveGuideTab}
                      handleSpeak={handleSpeak}
                      isSpeaking={isSpeaking}
                    />
                  </KineticSectionWrapper>
                </div>
              </div>

              <SectionTransition topColor="#FAF6F0" bottomColor="#FAF6F0" shape="organicWave" flip height={90} />
            </>
          )}
 
          {/* CATALOG SECTION */}
          {selectedCategory !== 'presentacion' && (
            <ScrollReveal id="catalogo" variant="fadeUp" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
 
            {/* SELECTOR & FILTERS */}
            {selectedCategory !== 'all' && (
              <div className="flex flex-col gap-8 mb-12">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-2">
                  <div className="w-full text-center md:text-left">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest bg-gradient-to-r from-[#180E0A] via-[#2D160E] to-[#180E0A] text-gold-400 border border-gold-400/50 backdrop-blur-xl mb-4 shadow-[0_0_25px_rgba(212,163,66,0.35)]">
                      <Sparkles className="w-4 h-4 text-gold-400 animate-spin" style={{ animationDuration: '6s' }} />
                      <span>RETO 7 DÍAS GANO EXCEL</span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl tracking-wide font-black text-white drop-shadow-[0_10px_25px_rgba(0,0,0,0.9)] leading-tight">
                      {selectedCategory === 'bebida' ? (
                        language === 'es' ? (
                          <>Nuestras <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500">Bebidas Saludables</span></>
                        ) : (
                          <>Our <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500">Healthy Beverages</span></>
                        )
                      ) : selectedCategory === 'oportunidad' ? (
                        language === 'es' ? (
                          <>Oportunidad de <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500">Afiliación en EE. UU.</span></>
                        ) : (
                          <>Affiliation <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-[#D4A342] to-gold-500">Opportunity in USA</span></>
                        )
                      ) : (
                        language === 'es' ? (
                          <>
                            Reto de bienestar en 7 días{' '}
                            <span className="relative inline-block font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B5B] via-[#FF3333] via-gold-400 to-[#FF6B5B] drop-shadow-[0_4px_25px_rgba(255,51,51,0.65)]">
                              Anderson Ballen
                            </span>{' '}
                            <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-xl bg-gradient-to-tr from-gold-500 via-[#FF3333] to-gold-400 text-luxury-black font-black text-xl sm:text-2xl not-italic shadow-[0_10px_30px_rgba(212,163,66,0.6)] border border-gold-300 transform -rotate-3 hover:rotate-0 transition-transform duration-300 animate-bounce">
                              R#1
                            </span>
                          </>
                        ) : (
                          <>
                            7-Day Wellness Challenge{' '}
                            <span className="relative inline-block font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B5B] via-[#FF3333] via-gold-400 to-[#FF6B5B] drop-shadow-[0_4px_25px_rgba(255,51,51,0.65)]">
                              Anderson Daniel Ballen
                            </span>{' '}
                            <span className="inline-flex items-center justify-center px-3 py-0.5 rounded-xl bg-gradient-to-tr from-gold-500 via-[#FF3333] to-gold-400 text-luxury-black font-black text-xl sm:text-2xl not-italic shadow-[0_10px_30px_rgba(212,163,66,0.6)] border border-gold-300 transform -rotate-3 hover:rotate-0 transition-transform duration-300 animate-bounce">
                              R#1
                            </span>
                          </>
                        )
                      )}
                    </h2>
                    <p className="text-zinc-300 text-sm sm:text-base mt-2.5 font-medium leading-relaxed drop-shadow-sm max-w-2xl">
                      {selectedCategory === 'bebida'
                        ? (language === 'es' ? 'Explora deliciosas bebidas saludables enriquecidas con extracto de Ganoderma Lucidum.' : 'Explore delicious healthy beverages enriched with Ganoderma Lucidum extract.')
                        : selectedCategory === 'oportunidad'
                          ? (language === 'es' ? 'Sé tu propio jefe, construye un equipo exitoso y distribuye productos líderes.' : 'Be your own boss, build a successful team and distribute leading products.')
                          : (language === 'es' ? 'Bebidas finas de café enriquecido y oportunidad de desarrollo de negocio en USA.' : 'Fine coffee beverages and business development opportunity in USA.')}
                    </p>
                  </div>
                </div>

                {/* SEARCH & DETAILED FILTER MORPHING BAR */}
                {selectedCategory !== 'oportunidad' && (
                  <SearchMorphingBar
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                    selectedSeller={selectedSeller}
                    setSelectedSeller={setSelectedSeller}
                    uiTranslations={uiTranslations}
                    language={language}
                  />
                )}
              </div>
            )}

            {/* Elegant Welcome Intro */}
            {selectedCategory === 'all' ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-12 max-w-5xl mx-auto"
              >
                <div className="text-center space-y-4 max-w-2xl mx-auto">
                  <h3 className="font-serif text-3xl font-light text-white tracking-wide">
                    {language === 'es' ? (
                      <>
                        Bienvenido al{' '}
                        <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B5B] via-[#FF3333] via-gold-400 to-[#FF6B5B] drop-shadow-[0_4px_20px_rgba(255,51,51,0.5)]">
                          Reto de bienestar en 7 días
                        </span>{' '}
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-gradient-to-tr from-gold-500 via-[#FF3333] to-gold-400 text-luxury-black font-black text-lg not-italic shadow-[0_5px_20px_rgba(212,163,66,0.5)] border border-gold-300 transform -rotate-3 animate-pulse">
                          R#1
                        </span>
                      </>
                    ) : (
                      <>
                        Welcome to the{' '}
                        <span className="font-serif italic font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B5B] via-[#FF3333] via-gold-400 to-[#FF6B5B] drop-shadow-[0_4px_20px_rgba(255,51,51,0.5)]">
                          7-Day Wellness Challenge
                        </span>{' '}
                        <span className="inline-flex items-center justify-center px-2.5 py-0.5 rounded-lg bg-gradient-to-tr from-gold-500 via-[#FF3333] to-gold-400 text-luxury-black font-black text-lg not-italic shadow-[0_5px_20px_rgba(212,163,66,0.5)] border border-gold-300 transform -rotate-3 animate-pulse">
                          R#1
                        </span>
                      </>
                    )}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed font-medium">
                    {language === 'es'
                      ? 'Descubre una experiencia de bienestar única. Ofrecemos productos premium de café y té enriquecidos con Ganoderma Lucidum y una oportunidad comprobada de negocio en EE. UU.'
                      : 'Discover a unique wellness experience. We offer premium coffee and tea products enriched with Ganoderma Lucidum and a proven business opportunity in the USA.'}
                  </p>
                </div>

                {/* Restructured Values Cards inside Welcome segment */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                  {/* Card 1: Ganoderma */}
                  <div className="bg-[#180E0A]/80 backdrop-blur-xl border border-gold-500/25 p-8 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:border-gold-400/60 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0">
                      <Sparkles className="w-5 h-5 text-gold-400" />
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] uppercase tracking-wider text-gold-400 font-extrabold">{language === 'es' ? 'Extracto Potente' : 'Potent Extract'}</span>
                      <h3 className="font-serif text-lg font-bold text-white">{language === 'es' ? 'Ganoderma Orgánico' : 'Organic Ganoderma'}</h3>
                      <p className="text-zinc-300/80 text-xs leading-relaxed font-light">
                        {language === 'es'
                          ? 'Extracto puro soluble de las 6 variedades más potentes del hongo Ganoderma Lucidum para bienestar diario.'
                          : 'Pure soluble extract of the 6 most potent varieties of Ganoderma Lucidum mushroom for daily wellness.'}
                      </p>
                    </div>
                  </div>

                  {/* Card 2: Libertad Financiera */}
                  <div className="bg-[#180E0A]/80 backdrop-blur-xl border border-gold-500/25 p-8 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:border-gold-400/60 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0">
                      <TrendingUp className="w-5 h-5 text-gold-400" />
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] uppercase tracking-wider text-gold-400 font-extrabold">{language === 'es' ? 'Negocio Escalable' : 'Scalable Business'}</span>
                      <h3 className="font-serif text-lg font-bold text-white">{language === 'es' ? 'Libertad Financiera' : 'Financial Freedom'}</h3>
                      <p className="text-zinc-300/80 text-xs leading-relaxed font-light">
                        {language === 'es'
                          ? 'Un modelo de negocio comprobado y escalable en Estados Unidos con altas comisiones y regalías residuales.'
                          : 'A proven and scalable business model in the United States with high commissions and residual royalties.'}
                      </p>
                    </div>
                  </div>

                  {/* Card 3: Liderazgo & Red */}
                  <div className="bg-[#180E0A]/80 backdrop-blur-xl border border-gold-500/25 p-8 rounded-2xl flex flex-col items-start gap-4 hover:-translate-y-1.5 hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)] hover:border-gold-400/60 transition-all duration-300">
                    <div className="w-12 h-12 rounded-xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center shrink-0">
                      <Users className="w-5 h-5 text-gold-400" />
                    </div>
                    <div className="space-y-1 text-left">
                      <span className="text-[10px] uppercase tracking-wider text-gold-400 font-extrabold">{language === 'es' ? 'Mentoría Directa' : 'Direct Mentorship'}</span>
                      <h3 className="font-serif text-lg font-bold text-white">{language === 'es' ? 'Liderazgo & Red' : 'Leadership & Network'}</h3>
                      <p className="text-zinc-300/80 text-xs leading-relaxed font-light">
                        {language === 'es'
                          ? 'Soporte directo y mentoría de Anderson Daniel Ballen para capacitarte y expandir tu red de distribución.'
                          : 'Direct support and mentorship from Anderson Daniel Ballen to train you and expand your distribution network.'}
                      </p>
                    </div>
                  </div>

                </div>

                {/* Service Division Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4">
                  {/* Card 1: Bebidas */}
                  <div
                    onClick={() => {
                      setSelectedCategory('bebida');
                      setSelectedSeller('gano');
                      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group border border-gold-500/25 hover:border-gold-400 rounded-3xl bg-[#180E0A]/95 p-8 flex flex-col justify-between space-y-6 cursor-pointer transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,163,66,0.2)] relative overflow-hidden shadow-xl"
                  >
                    <img
                      src="https://cdn.sanity.io/images/momzr6po/production/21a823508efb76fd86a8eb9db266ad943bfd2163-505x618.png"
                      alt="Bebidas Gano Excel"
                      className="absolute right-0 bottom-0 w-1/3 h-1/2 object-contain opacity-20 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />
                    <div className="relative z-20 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                        <Sparkles className="w-5 h-5 text-gold-400" />
                      </div>
                      <div>
                        <h4 className="font-serif text-2xl text-white font-bold tracking-wide">
                          {language === 'es' ? 'Café y Té Saludable' : 'Healthy Coffee & Tea'}
                        </h4>
                        <p className="text-xs text-zinc-300 mt-2 leading-relaxed font-medium">
                          {language === 'es'
                            ? 'El café y té tradicionales que te encantan, enriquecidos con las propiedades del Ganoderma Lucidum para potenciar tu energía y salud.'
                            : 'The traditional coffee and tea you love, enriched with Ganoderma Lucidum properties to boost your energy and health.'}
                        </p>
                      </div>
                    </div>
                    <div className="relative z-20 pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400 group-hover:text-gold-300 transition-colors">
                      {language === 'es' ? 'Explorar Productos' : 'Explore Products'} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>

                  {/* Card 2: Oportunidad */}
                  <div
                    onClick={() => {
                      setSelectedCategory('oportunidad');
                      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="group border border-gold-500/25 hover:border-gold-400 rounded-3xl bg-[#180E0A]/95 p-8 flex flex-col justify-between space-y-6 cursor-pointer transition-all duration-500 hover:shadow-[0_0_30px_rgba(212,163,66,0.2)] relative overflow-hidden shadow-xl"
                  >
                    <img
                      src="./Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM.jpeg"
                      alt="Emprendedores"
                      className="absolute right-0 bottom-0 w-1/3 h-1/2 object-cover rounded-tl-3xl opacity-20 group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                    />
                    <div className="relative z-20 space-y-4">
                      <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/30 flex items-center justify-center">
                        <Users className="w-5 h-5 text-gold-400" />
                      </div>
                      <div>
                        <h4 className="font-serif text-2xl text-white font-bold tracking-wide">
                          {language === 'es' ? 'Oportunidad de Negocio' : 'Business Opportunity'}
                        </h4>
                        <p className="text-xs text-zinc-300 mt-2 leading-relaxed font-medium">
                          {language === 'es'
                            ? 'Construye tu propio negocio independiente con alcance en más de 70 países de América (incluyendo EE. UU. y Latinoamérica) y Europa, forma un equipo de líderes y genera ingresos residuales.'
                            : 'Build your own independent business spanning over 70 countries in the Americas (including USA and LatAm) and Europe, form a team of leaders, and generate residual income.'}
                        </p>
                      </div>
                    </div>
                    <div className="relative z-20 pt-4 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-gold-400 group-hover:text-gold-300 transition-colors">
                      {language === 'es' ? 'Ver Detalles y Testimonios' : 'View Details & Testimonials'} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : selectedCategory === 'oportunidad' ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-16 max-w-5xl mx-auto"
              >
                {/* Header / Intro with decorative glowing background */}
                <div className="text-center space-y-4 max-w-3xl mx-auto relative py-6">
                  <div className="absolute inset-0 bg-red-500/5 blur-3xl pointer-events-none rounded-full" />
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-gano-red/10 text-gano-red border border-gano-red/25 relative z-10">
                    <Sparkles className="w-3 h-3 text-gano-red animate-pulse" /> {language === 'es' ? 'Emprende en Estados Unidos' : 'Start Your Business in the USA'}
                  </span>
                  <h2 className="font-serif text-4xl sm:text-5xl text-white font-light tracking-wide relative z-10 leading-tight">
                    {language === 'es' ? (
                      <>Construye Tu Propio Negocio con <span className="font-semibold text-gold-400 italic">el Reto de bienestar en 7 días</span></>
                    ) : (
                      <>Build Your Own Business with <span className="font-semibold text-gold-400 italic">the 7-Day Wellness Challenge</span></>
                    )}
                  </h2>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed max-w-xl mx-auto relative z-10">
                    {language === 'es' 
                      ? 'Descubre cómo lograr estabilidad financiera y bienestar de la mano del distribuidor independiente Anderson Daniel Ballen. Conoce testimonios reales de nuestro equipo y postúlate para ser parte de esta gran red de liderazgo.'
                      : 'Discover how to achieve financial stability and wellness hand-in-hand with independent distributor Anderson Daniel Ballen. Learn real testimonials from our team and apply to join this great leadership network.'}
                  </p>
                </div>

                {/* Testimonial Section with Video Player - Styled as premium card */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-0 border border-gold-500/25 rounded-3xl bg-[#180E0A]/95 overflow-hidden shadow-2xl transition-shadow duration-500">
                  <div className="md:col-span-7 p-8 sm:p-12 space-y-6 flex flex-col justify-center">
                    <div className="space-y-4 text-left">
                      <div className="flex items-center gap-2">
                        <div className="w-1.5 h-6 bg-gold-400 rounded-full" />
                        <h3 className="font-serif text-2xl text-white font-bold tracking-wide">
                          {language === 'es' ? 'Testimonio de Éxito y Bienestar' : 'Success & Wellness Testimonial'}
                        </h3>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                        {language === 'es'
                          ? 'Escucha de primera mano el testimonio de nuestro líder y cómo este modelo de negocio le permitió generar comisiones residuales sólidas, mejorar su calidad de vida y alcanzar el bienestar físico e integral en EE. UU.'
                          : 'Hear firsthand our leader\'s testimonial and how this business model allowed him to generate solid residual commissions, improve his quality of life, and achieve physical and overall wellness in the USA.'}
                      </p>

                      <div className="space-y-4 pt-4 border-t border-gold-500/20">
                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-lg bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                              {language === 'es' ? 'Ingresos Residuales Sólidos' : 'Solid Residual Income'}
                            </h4>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {language === 'es'
                                ? 'Comisiones semanales directas por la distribución y crecimiento de equipos en todo EE. UU.'
                                : 'Direct weekly commissions for distribution and team growth across the USA.'}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-6 h-6 rounded-lg bg-emerald-950/80 border border-emerald-500/50 flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                          </div>
                          <div>
                            <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                              {language === 'es' ? 'Bienestar y Salud Integral' : 'Wellness & Integral Health'}
                            </h4>
                            <p className="text-[11px] text-zinc-400 mt-0.5">
                              {language === 'es'
                                ? 'Beneficios demostrados del Ganoderma Lucidum en el día a día para una vida activa y plena.'
                                : 'Proven benefits of Ganoderma Lucidum in daily life for an active and full life.'}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Video Player Column */}
                  <div className="md:col-span-5 relative bg-[#0E0704]/90 flex flex-col justify-center items-center p-8 border-t md:border-t-0 md:border-l border-gold-500/20">
                    <div className="relative w-full max-w-xs group/video">
                      <div className="absolute inset-0 bg-gold-500/20 rounded-2xl blur-xl group-hover/video:blur-2xl transition-all opacity-40 pointer-events-none" />
                      <video
                        src="./Imagenes/1video.mp4"
                        poster="./Imagenes/1.jpeg"
                        controls
                        className="w-full relative z-10 rounded-2xl border border-gold-500/30 shadow-2xl focus:outline-none bg-black"
                      />
                    </div>
                    <span className="text-[10px] text-gold-400/80 mt-3 italic relative z-10 font-medium">
                      {language === 'es' ? 'Reproducir video de testimonio real' : 'Play real testimonial video'}
                    </span>
                  </div>
                </div>

                {/* Business Path Roadmap / Timeline */}
                <div className="space-y-10 py-4">
                  <div className="text-center space-y-2">
                    <h3 className="font-serif text-2xl text-white font-medium tracking-wide">
                      {language === 'es' ? (
                        <>Tu Ruta al <span className="font-semibold text-gold-400 italic">Éxito Emprendedor</span></>
                      ) : (
                        <>Your Path to <span className="font-semibold text-gold-400 italic">Entrepreneurial Success</span></>
                      )}
                    </h3>
                    <p className="text-xs text-zinc-400 max-w-lg mx-auto">
                      {language === 'es'
                        ? 'El proceso guiado de la mano de Anderson Daniel Ballen para consolidar tu franquicia en Estados Unidos.'
                        : 'The guided process by Anderson Daniel Ballen to establish your franchise in the United States.'}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
                    {/* Horizontal progress bar for desktop */}
                    <div className="hidden md:block absolute top-1/2 left-4 right-4 h-0.5 bg-gold-500/20 -translate-y-6 z-0" />

                    {(language === 'es' ? [
                      { step: '01', title: 'Registro y Agendar Cita', desc: 'Envía tus datos de contacto para concretar tu oportunidad.' },
                      { step: '02', title: 'Entrevista de Planificación', desc: 'Nos conectamos para evaluar tus metas financieras y de tiempo.' },
                      { step: '03', title: 'Activación de Membresía', desc: 'Adquiere tu paquete inicial Gano Excel y recibe material educativo.' },
                      { step: '04', title: 'Liderazgo y Comisiones', desc: 'Comienza a distribuir café orgánico y a comisionar de forma residual.' }
                    ] : [
                      { step: '01', title: 'Registration & Schedule', desc: 'Send your contact details to lock in your opportunity.' },
                      { step: '02', title: 'Planning Interview', desc: 'We connect to evaluate your financial and time goals.' },
                      { step: '03', title: 'Membership Activation', desc: 'Purchase your initial Gano Excel pack and receive educational materials.' },
                      { step: '04', title: 'Leadership & Commissions', desc: 'Start distributing organic coffee and earn residual commission.' }
                    ]).map((item, idx) => (
                      <div key={idx} className="bg-[#180E0A]/95 border border-gold-500/25 rounded-2xl p-6 text-center space-y-4 hover:-translate-y-1 hover:border-gold-400 transition-all duration-300 relative z-10 shadow-xl">
                        <div className="w-11 h-11 rounded-full bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 text-luxury-black font-mono font-black flex items-center justify-center mx-auto text-xs border-2 border-gold-300 shadow-md">
                          {item.step}
                        </div>
                        <div className="space-y-1">
                          <h4 className="font-serif text-xs font-bold text-white">{item.title}</h4>
                          <p className="text-[10px] text-zinc-400 leading-relaxed font-medium">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team Gallery Section */}
                <div className="space-y-6">
                  <div className="text-center space-y-2">
                    <h3 className="font-serif text-2xl text-white font-medium tracking-wide">
                      {language === 'es' ? (
                        <>Nuestro Equipo en <span className="font-semibold text-gold-400 italic">Acción</span></>
                      ) : (
                        <>Our Team in <span className="font-semibold text-gold-400 italic">Action</span></>
                      )}
                    </h3>
                    <p className="text-xs text-zinc-400 max-w-md mx-auto">
                      {language === 'es'
                        ? 'Reuniones, integraciones y capacitaciones de liderazgo reales en Estados Unidos. (Haz clic para ampliar)'
                        : 'Real leadership meetings, integrations, and training in the United States. (Click to zoom)'}
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {(language === 'es' ? [
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM%20(1).jpeg', desc: 'Capacitación y liderazgo de equipos' },
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM.jpeg', desc: 'Socios integrados al modelo de negocio' },
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.21%20PM.jpeg', desc: 'Crecimiento grupal y metas alcanzadas' }
                    ] : [
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM%20(1).jpeg', desc: 'Training and team leadership' },
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.20%20PM.jpeg', desc: 'Partners integrated into the business model' },
                      { img: './Imagenes/WhatsApp%20Image%202026-07-10%20at%2010.43.21%20PM.jpeg', desc: 'Group growth and goals achieved' }
                    ]).map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveLightboxImage(item)}
                        className="group relative rounded-2xl overflow-hidden border border-gold-500/25 bg-[#180E0A]/95 hover:border-gold-400 hover:-translate-y-1 hover:shadow-lg transition-all duration-300 aspect-[4/3] cursor-zoom-in"
                      >
                        <img src={item.img} alt={item.desc} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#1E0F0B]/90 via-[#1E0F0B]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4 pointer-events-none">
                          <p className="text-[11px] text-white leading-tight font-medium">{item.desc}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recruitment / Prospect Form */}
                <div className="max-w-2xl mx-auto border border-gold-500/25 rounded-3xl bg-[#180E0A]/95 p-8 space-y-6 shadow-2xl">
                  <div className="text-center space-y-2">
                    <h3 className="font-serif text-2xl text-white font-bold tracking-wide">
                      {uiTranslations[language].concretar_oportunidad}
                    </h3>
                    <p className="text-xs text-zinc-300 font-medium">
                      {language === 'es'
                        ? 'Déjanos tus datos de contacto y Anderson Daniel Ballen se comunicará contigo para agendar tu cita y concretar esta gran oportunidad.'
                        : 'Leave us your contact details and Anderson Daniel Ballen will reach out to schedule your meeting and lock in this great opportunity.'}
                    </p>
                  </div>

                  {prospectSuccessMsg && (
                    <div className="p-3.5 bg-emerald-950/90 border border-emerald-500/50 rounded-xl text-emerald-400 text-xs text-center font-semibold">
                      {prospectSuccessMsg}
                    </div>
                  )}

                  <form onSubmit={handleProspectSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">{uiTranslations[language].nombre_completo}</label>
                        <input
                          type="text"
                          required
                          placeholder={language === 'es' ? "Ej: Juan Pérez" : "e.g. John Doe"}
                          value={prospectForm.name}
                          onChange={(e) => setProspectForm({ ...prospectForm, name: e.target.value })}
                          className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl text-xs text-luxury-black focus:outline-none focus:border-gano-brown shadow-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">{uiTranslations[language].telefono}</label>
                        <input
                          type="tel"
                          required
                          placeholder={language === 'es' ? "Ej: +1 (321) 539-4502" : "e.g. +1 (321) 539-4502"}
                          value={prospectForm.phone}
                          onChange={(e) => setProspectForm({ ...prospectForm, phone: e.target.value })}
                          className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl text-xs text-luxury-black focus:outline-none focus:border-gano-brown shadow-sm"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">{uiTranslations[language].correo_electronico}</label>
                      <input
                        type="email"
                        required
                        placeholder={language === 'es' ? "Ej: juan.perez@ejemplo.com" : "e.g. john.doe@example.com"}
                        value={prospectForm.email}
                        onChange={(e) => setProspectForm({ ...prospectForm, email: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl text-xs text-luxury-black focus:outline-none focus:border-gano-brown shadow-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-1.5">
                        {language === 'es' ? 'Mensaje / ¿Por qué te interesa unirte?' : 'Message / Why are you interested in joining?'}
                      </label>
                      <textarea
                        rows="3"
                        placeholder={language === 'es' ? "Cuéntanos un poco sobre ti y tu interés en el negocio..." : "Tell us a bit about yourself and your interest in the business..."}
                        value={prospectForm.message}
                        onChange={(e) => setProspectForm({ ...prospectForm, message: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-zinc-200 rounded-xl text-xs text-luxury-black focus:outline-none focus:border-gano-brown shadow-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingProspect}
                      className="w-full py-3.5 bg-gradient-to-r from-gano-red to-red-600 hover:from-red-600 hover:to-red-500 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all duration-300 shadow-md disabled:opacity-50 cursor-pointer"
                    >
                      {isSubmittingProspect ? uiTranslations[language].enviando : uiTranslations[language].concretar_oportunidad}
                    </button>
                  </form>
                </div>
              </motion.div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 border border-dashed border-luxury-border rounded-2xl bg-luxury-card/10">
                <ShoppingBag className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-zinc-300">
                  {language === 'es' ? 'No se encontraron productos' : 'No products found'}
                </h3>
                <p className="text-zinc-500 text-sm mt-1">
                  {language === 'es' ? 'Prueba ajustando tus criterios de búsqueda o filtros.' : 'Try adjusting your search criteria or filters.'}
                </p>
              </div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
              >
                <AnimatePresence>
                  {filteredProducts.map(rawProduct => {
                    const product = translateProduct(rawProduct, language);
                    const isLocion = product.category === 'bebida';
                    const isFavorite = favorites.includes(product.id);
                    const isExpanded = expandedProduct === product.id;

                    return (
                      <motion.div
                        key={product.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        transition={{ duration: 0.4 }}
                        className="h-full"
                      >
                        <Spotlight3DCard className="flex flex-col h-full">
                          {/* Image Area */}
                        <div className="relative aspect-[4/5] bg-gradient-to-b from-[#180E08] via-[#22130B] to-[#140A06] p-4 flex items-center justify-center overflow-hidden">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-2xl"
                            onError={(e) => {
                              e.target.src = './products/gano_3in1.jpeg';
                            }}
                          />

                          {/* Top Action Buttons over Image */}
                          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
                            <div className="flex flex-col gap-1.5 items-start">
                              <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-luxury-black/80 backdrop-blur-sm text-gold-400 border border-gold-500/20">
                                {product.category === 'bebida' ? 'Bebida Gourmet' : product.category === 'cuidado_personal' ? 'Cuidado Personal' : 'Suplemento'}
                              </span>
                              {product.id === 'gano-tongkat' && (
                                <span className="px-3 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider bg-rose-600/95 backdrop-blur-sm text-white border border-rose-500/30 animate-pulse flex items-center gap-1">
                                  ❤️ El Producto del Amor
                                </span>
                              )}
                              {product.stock <= 0 && (
                                <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-red-600 text-white border border-red-500 shadow-md">
                                  Agotado
                                </span>
                              )}
                            </div>

                            <div className="flex gap-2">
                              {isAdmin && (
                                <>
                                  <button
                                    onClick={(e) => handleOpenAdminEdit(product, e)}
                                    className="p-2 rounded-full bg-gold-500 hover:bg-gold-400 text-luxury-black transition-colors"
                                    title="Editar"
                                  >
                                    <Edit2 className="w-3.5 h-3.5" />
                                  </button>
                                  <button
                                    onClick={(e) => handleDeleteProductClick(product.id, e)}
                                    className="p-2 rounded-full bg-red-600 hover:bg-red-500 text-white transition-colors"
                                    title="Eliminar"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </>
                              )}
                              <button
                                onClick={() => toggleFavorite(product.id)}
                                className="p-2 rounded-full bg-luxury-black/60 backdrop-blur-sm hover:bg-luxury-black/90 text-zinc-300 hover:text-red-500 transition-colors border border-white/5"
                              >
                                <Heart className={`w-4 h-4 ${isFavorite ? 'fill-red-500 text-red-500' : ''}`} />
                              </button>
                            </div>
                          </div>

                          {/* Hover Info Panel */}
                          <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6 pointer-events-none">
                            <p className="text-xs text-gold-400 font-semibold tracking-wider uppercase mb-1">{product.family}</p>
                            <p className="text-sm text-zinc-300 line-clamp-3">{product.description}</p>
                          </div>
                        </div>

                        {/* Card Body */}
                        <div className="p-6 flex flex-col flex-1 justify-between bg-luxury-card/30">
                          <div>
                            <div className="flex justify-between items-start gap-2 mb-2">
                              <h3 className="font-serif text-xl font-medium tracking-wide text-white group-hover:text-gold-400 transition-colors">
                                {product.name}
                              </h3>
                              <div className="flex items-center gap-1 bg-zinc-900 px-2 py-0.5 rounded border border-white/5 text-[11px] font-medium text-amber-400 shrink-0">
                                ★ {product.rating}
                              </div>
                            </div>

                            {/* SKU Code, Points and Official Registration Tag */}
                            <div className="flex items-center justify-between mb-2 text-xs">
                              <span className="text-zinc-400 italic">Familia: {product.family}</span>
                              <span className="font-mono text-[11px] font-bold text-gold-400 bg-gold-950/60 border border-gold-500/30 px-2.5 py-0.5 rounded-full shadow-inner">
                                {product.code || (product.sku ? `#${product.sku}` : '#501')}
                              </span>
                            </div>

                            <div className="flex items-center justify-between mb-4 bg-black/40 border border-gold-500/20 rounded-xl p-2.5 text-xs">
                              <div>
                                <p className="text-[9px] text-zinc-400 uppercase tracking-wider font-semibold">Cliente</p>
                                <p className="font-serif font-bold text-gold-400 text-sm">${product.price || 33} USD</p>
                              </div>
                              <div className="text-right">
                                <p className="text-[9px] text-emerald-400 uppercase tracking-wider font-semibold">Distribuidor</p>
                                <p className="font-serif font-bold text-emerald-400 text-sm">${product.wholesalePrice || 25} USD</p>
                              </div>
                              {product.pv && (
                                <div className="text-right border-l border-white/10 pl-2">
                                  <p className="text-[9px] text-zinc-300 uppercase font-mono font-bold">PV: {product.pv}</p>
                                  <p className="text-[9px] text-gold-400/80 uppercase font-mono">CV: {product.cv || 19.2}</p>
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="space-y-4">
                            {/* Expandable fragrance notes */}
                            {isLocion && (
                              <div className="border-t border-luxury-border/50 pt-3">
                                <button
                                  onClick={() => setExpandedProduct(isExpanded ? null : product.id)}
                                  className="w-full flex items-center justify-between text-xs text-gold-500/80 hover:text-gold-400 font-semibold tracking-wider uppercase py-1"
                                >
                                  <span>Ver Especificaciones</span>
                                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="overflow-hidden mt-3 text-xs space-y-2 border-t border-luxury-border/30 pt-2 text-zinc-400"
                                    >
                                      <div>
                                        <span className="font-semibold text-zinc-300">Tipo de Sabor:</span> {product.notes?.salida || 'No especificada'}
                                      </div>
                                      <div>
                                        <span className="font-semibold text-zinc-300">Ingrediente Principal:</span> {product.notes?.corazon || 'Ganoderma Lucidum'}
                                      </div>
                                      <div>
                                        <span className="font-semibold text-zinc-300">Base Cremosa / Fondo:</span> {product.notes?.fondo || 'No especificada'}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}

                            {/* Clothes info notes */}
                            {!isLocion && (
                              <div className="border-t border-luxury-border/50 pt-3">
                                <button
                                  onClick={() => setExpandedProduct(isExpanded ? null : product.id)}
                                  className="w-full flex items-center justify-between text-xs text-gold-500/80 hover:text-gold-400 font-semibold tracking-wider uppercase py-1"
                                >
                                  <span>Detalles Nutritivos</span>
                                  <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                                </button>

                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div
                                      initial={{ opacity: 0, height: 0 }}
                                      animate={{ opacity: 1, height: 'auto' }}
                                      exit={{ opacity: 0, height: 0 }}
                                      transition={{ duration: 0.3 }}
                                      className="overflow-hidden mt-3 text-xs space-y-2 border-t border-luxury-border/30 pt-2 text-zinc-400"
                                    >
                                      <div>
                                        <span className="font-semibold text-zinc-300">Base Alimenticia:</span> {product.notes?.salida || 'Avena y Trigo'}
                                      </div>
                                      <div>
                                        <span className="font-semibold text-zinc-300">Enriquecimiento:</span> {product.notes?.corazon || 'Ganoderma Lucidum'}
                                      </div>
                                      <div>
                                        <span className="font-semibold text-zinc-300">Superalimento:</span> {product.notes?.fondo || 'Espirulina Orgánica'}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            )}

                            {/* Actions */}
                            <div className="flex items-center justify-between border-t border-luxury-border/50 pt-4 w-full">
                              {product.stock <= 0 ? (
                                <span className="text-red-500 font-semibold text-xs uppercase tracking-wider flex items-center gap-1">
                                  ● Agotado
                                </span>
                              ) : (
                                <span className="text-emerald-500 text-xs font-medium">
                                  Disponible
                                </span>
                              )}
                              <button
                                onClick={() => product.stock > 0 && addToCart(product)}
                                disabled={product.stock <= 0}
                                className={`px-4 py-2 rounded-full text-xs tracking-wider uppercase font-semibold transition-all duration-300 flex items-center gap-1.5 ${product.stock <= 0
                                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed border border-zinc-700'
                                  : 'bg-gradient-to-r from-gold-500 via-gano-red to-gold-400 text-luxury-black hover:scale-105'
                                  }`}
                              >
                                {product.stock <= 0 ? 'Agotado' : (
                                  <>
                                    <Plus className="w-3.5 h-3.5" /> Agregar
                                  </>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </Spotlight3DCard>
                    </motion.div>
                  );
                  })}
                </AnimatePresence>
              </motion.div>
            )}
          </ScrollReveal>
          )}

          {/* WHATSAPP CONTACT SECTION */}
          {selectedCategory === 'all' && (
            <ScrollReveal id="whatsapp-contact" variant="fadeScale" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
              <div className="bg-gradient-to-r from-[#180E0A] via-[#1F110B] to-[#180E0A] border border-gold-500/30 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

                {/* Left side content */}
                <div className="text-left space-y-3 max-w-2xl relative z-10">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/50 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
                    <WhatsAppIcon className="w-3.5 h-3.5 text-emerald-400 animate-pulse fill-current" /> {language === 'es' ? 'Soporte por WhatsApp' : 'WhatsApp Support'}
                  </span>
                  <h2 className="font-serif text-2xl sm:text-3xl tracking-wide text-white font-bold">
                    {language === 'es' ? (
                      <>¿Deseas Asesoría <span className="font-semibold text-emerald-400 italic">Personalizada</span>?</>
                    ) : (
                      <>Do you want <span className="font-semibold text-emerald-400 italic">Personalized Advisory</span>?</>
                    )}
                  </h2>
                  <p className="text-zinc-300 text-xs sm:text-sm leading-relaxed font-medium">
                    {language === 'es'
                      ? 'Anderson Ballen está a un clic de distancia para guiarte en el plan de consumo de Ganoderma Lucidum o asesorarte sobre cómo arrancar tu franquicia de café saludable y expandir tu red de negocios en EE. UU.'
                      : 'Anderson Ballen is just a click away to guide you through your Ganoderma Lucidum consumption plan or advise you on how to start your healthy coffee franchise and expand your business network in the USA.'}
                  </p>
                </div>

                {/* Right side CTA Button */}
                <div className="shrink-0 relative z-10 w-full md:w-auto">
                  <a
                    href="https://wa.me/19093298849"
                    target="_blank"
                    rel="noreferrer"
                    className="w-full md:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-2xl tracking-wide transition-all duration-300 shadow-[0_0_25px_rgba(16,185,129,0.4)] hover:shadow-emerald-500/50 cursor-pointer"
                  >
                    <WhatsAppIcon className="w-4 h-4 fill-current" /> {language === 'es' ? 'Hablar con Anderson' : 'Talk with Anderson'}
                  </a>
                </div>
              </div>
            </ScrollReveal>
          )}

          {/* FOOTER */}
          <footer className="border-t border-gold-500/30 py-12 pb-24 md:pb-12 px-4 sm:px-6 lg:px-8 md:pr-24 bg-[#060301] text-white relative z-20">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
              <div>
                <p
                  className="font-serif text-xl sm:text-2xl tracking-[0.15em] font-black"
                  style={{
                    background: 'linear-gradient(135deg, #F0D080 0%, #D4A342 50%, #F0D080 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    filter: 'drop-shadow(0 2px 8px rgba(212,163,66,0.3))'
                  }}
                >
                  {language === 'es' ? 'RETO DE BIENESTAR EN 7 DÍAS' : '7-DAY WELLNESS CHALLENGE'}
                </p>
                <p className="text-xs text-white/85 mt-2 font-medium tracking-wide">
                  {language === 'es'
                    ? '© 2026 RETO DE BIENESTAR EN 7 DÍAS. Distribuidor Independiente Anderson Ballen. Todos los derechos reservados. USA.'
                    : '© 2026 7-DAY WELLNESS CHALLENGE. Independent Distributor Anderson Ballen. All rights reserved. USA.'}
                </p>
              </div>
            </div>
          </footer>
        </div>
      </main>

      {/* CART DRAWER / SIDEBAR */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Drawer Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.35 }}
              className="fixed right-0 top-0 bottom-0 w-full sm:w-[450px] bg-luxury-card/95 backdrop-blur-lg border-l border-luxury-border z-50 shadow-2xl flex flex-col justify-between"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-luxury-border flex justify-between items-center bg-luxury-black/50">
                <div className="flex items-center gap-2">
                  <ShoppingBag className="w-5 h-5 text-gold-500" />
                  <h2 className="font-serif text-lg tracking-wider font-semibold">Tus Compras</h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Items (Scrollable) */}
              <div className="p-6 flex-1 overflow-y-auto space-y-4">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center text-zinc-500 py-12">
                    <ShoppingBag className="w-12 h-12 text-zinc-700 mb-4" />
                    <p className="font-medium text-zinc-400">Tu carrito está vacío</p>
                    <p className="text-xs text-zinc-600 mt-1">Explora nuestro catálogo y agrega tus favoritos.</p>
                  </div>
                ) : (
                  cart.map(rawItem => {
                    const item = translateProduct(rawItem, language);
                    return (
                      <div
                        key={item.id}
                        className="flex gap-4 p-3 rounded-xl bg-luxury-black/30 border border-luxury-border/50 items-center justify-between"
                      >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-14 h-14 rounded-lg object-cover bg-zinc-900 border border-white/5"
                        onError={(e) => {
                          e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold truncate text-white">{item.name}</h4>

                        <div className="flex items-center gap-2 mt-2">
                          <button
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-semibold px-2 text-white">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="p-2 text-zinc-500 hover:text-red-500 hover:bg-red-500/10 rounded-lg transition-colors shrink-0"
                        aria-label="Eliminar producto"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )
                })
                )}
              </div>

              {/* Drawer Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-luxury-border bg-luxury-black/50 space-y-4">

                  {showOrderSuccess ? (
                    <div className="w-full py-4 bg-emerald-600/20 border border-emerald-500/30 text-emerald-400 font-semibold rounded-full flex items-center justify-center gap-2 text-sm animate-pulse">
                      <Check className="w-4 h-4" /> ¡Redirigiendo a WhatsApp...!
                    </div>
                  ) : (
                    <button
                      onClick={handleCheckout}
                      className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-full tracking-wider uppercase text-xs transition-colors flex items-center justify-center gap-2 shadow-lg shadow-gold-500/15"
                    >
                      Enviar Pedido por WhatsApp
                    </button>
                  )}

                  <p className="text-[10px] text-center text-zinc-500">
                    * Tu pedido se enviará como un mensaje estructurado de WhatsApp a nuestro asesor.
                  </p>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* AUTH MODAL (LOGIN / SIGNUP) */}
      <AnimatePresence>
        {isAuthModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAuthModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className={`relative w-full max-w-md glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 transition-all duration-500 ${isAuthFocused ? 'bg-luxury-black/98! text-white! backdrop-blur-none border-gold-500/40 shadow-gold-500/10' : 'bg-white text-[#1E0F0B]'}`}
            >
              <button
                onClick={() => setIsAuthModalOpen(false)}
                className={`absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border transition-colors ${isAuthFocused ? 'hover:bg-zinc-900 text-white border-zinc-750' : 'hover:bg-zinc-100 text-zinc-650'}`}
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                {authMode === 'login' ? 'Iniciar Sesión en ' : 'Crear Cuenta en '}
                <span className="font-bold text-gold-500">Reto de bienestar en 7 días</span>
              </h2>

              {authError && (
                <div className="mb-4 p-3 rounded-lg bg-red-950/20 border border-red-500/30 text-red-400 text-xs flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div>
                    <label className={`block text-xs uppercase tracking-wider font-semibold mb-2 ${isAuthFocused ? 'text-zinc-300' : 'text-zinc-550'}`}>Nombre de Usuario</label>
                    <div className="relative">
                      <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        placeholder="Ej: usuario123"
                        value={authForm.username}
                        onChange={(e) => setAuthForm({ ...authForm, username: e.target.value })}
                        onFocus={() => setIsAuthFocused(true)}
                        onBlur={() => setIsAuthFocused(false)}
                        className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className={`block text-xs uppercase tracking-wider font-semibold mb-2 ${isAuthFocused ? 'text-zinc-300' : 'text-zinc-550'}`}>
                    {authMode === 'login' ? 'Usuario o Correo' : 'Correo Electrónico'}
                  </label>
                  <div className="relative">
                    {authMode === 'login' ? (
                      <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    ) : (
                      <Mail className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    )}
                    <input
                      type="text"
                      required
                      placeholder={authMode === 'login' ? "Ej: usuario@correo.com" : "correo@ejemplo.com"}
                      value={authMode === 'login' ? authForm.identifier : authForm.email}
                      onChange={(e) => setAuthForm(
                        authMode === 'login'
                          ? { ...authForm, identifier: e.target.value }
                          : { ...authForm, email: e.target.value }
                      )}
                      onFocus={() => setIsAuthFocused(true)}
                      onBlur={() => setIsAuthFocused(false)}
                      className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                {authMode === 'signup' && (
                  <>
                    <div>
                      <label className={`block text-xs uppercase tracking-wider font-semibold mb-2 ${isAuthFocused ? 'text-zinc-300' : 'text-zinc-550'}`}>Número de Celular (WhatsApp de contacto)</label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          placeholder="Ej: +1 (909) 329-8849"
                          value={authForm.phone}
                          onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })}
                          onFocus={() => setIsAuthFocused(true)}
                          onBlur={() => setIsAuthFocused(false)}
                          className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500"
                        />
                      </div>
                    </div>

                    <div>
                      <label className={`block text-xs uppercase tracking-wider font-semibold mb-2 ${isAuthFocused ? 'text-zinc-300' : 'text-zinc-550'}`}>Foto de Perfil</label>
                      <div className="flex items-center gap-4">
                        {authForm.avatar ? (
                          <img src={authForm.avatar} className="w-12 h-12 rounded-full object-cover border border-gold-500" alt="Avatar Preview" />
                        ) : (
                          <div className={`w-12 h-12 rounded-full border flex items-center justify-center ${isAuthFocused ? 'bg-zinc-900 border-luxury-border text-zinc-400' : 'bg-zinc-50 border-zinc-200 text-zinc-500'}`}>
                            <Upload className="w-5 h-5" />
                          </div>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => {
                            const file = e.target.files[0];
                            if (file) {
                              const reader = new FileReader();
                              reader.onloadend = () => {
                                setAuthForm({ ...authForm, avatar: reader.result });
                              };
                              reader.readAsDataURL(file);
                            }
                          }}
                          className={`text-xs file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold cursor-pointer ${isAuthFocused ? 'text-zinc-400 file:bg-zinc-800 file:text-white hover:file:bg-zinc-700' : 'text-zinc-650 file:bg-zinc-200 file:text-zinc-800 hover:file:bg-zinc-350'}`}
                        />
                      </div>
                    </div>
                  </>
                )}

                <div>
                  <label className={`block text-xs uppercase tracking-wider font-semibold mb-2 ${isAuthFocused ? 'text-zinc-300' : 'text-zinc-550'}`}>Contraseña</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      placeholder="••••••••"
                      value={authForm.password}
                      onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })}
                      onFocus={() => setIsAuthFocused(true)}
                      onBlur={() => setIsAuthFocused(false)}
                      className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg cursor-pointer"
                >
                  {authMode === 'login' ? 'Entrar' : 'Registrarse'}
                </button>
              </form>

              {/* Real Google Login */}
              <div className="mt-6 border-t border-luxury-border/50 pt-6 flex justify-center">
                <div id="google-signin-btn" className="w-full flex justify-center"></div>
              </div>

              <div className="mt-6 text-center text-xs text-zinc-500">
                {authMode === 'login' ? (
                  <>
                    ¿No tienes una cuenta?{' '}
                    <button
                      onClick={() => { setAuthMode('signup'); setAuthError(''); }}
                      className="text-gold-500 hover:underline font-semibold"
                    >
                      Regístrate gratis
                    </button>
                  </>
                ) : (
                  <>
                    ¿Ya tienes una cuenta?{' '}
                    <button
                      onClick={() => { setAuthMode('login'); setAuthError(''); }}
                      className="text-gold-500 hover:underline font-semibold"
                    >
                      Inicia Sesión
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADMIN ADD/EDIT PRODUCT MODAL */}
      <AnimatePresence>
        {isAdminModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAdminModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-2xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsAdminModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                {adminEditingProduct ? 'Editar Producto' : 'Añadir Nuevo Producto'}
              </h2>

              {!adminEditingProduct && creationMode === null ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 my-8">
                  <div
                    onClick={() => {
                      if (ENABLE_AI) {
                        setCreationMode('auto');
                      } else {
                        alert('Escáner de Perfumes con IA: Próximamente.');
                      }
                    }}
                    className={`p-6 rounded-2xl border text-center space-y-4 transition-all duration-300 group flex flex-col justify-center items-center ${ENABLE_AI
                        ? 'border-gold-500/20 bg-gold-950/5 hover:bg-gold-950/15 hover:border-gold-500/50 cursor-pointer'
                        : 'border-gold-500/20 bg-gold-950/5 cursor-not-allowed opacity-65'
                      }`}
                  >
                    <div className="w-14 h-14 rounded-full bg-gold-500/10 flex items-center justify-center border border-gold-500/20 group-hover:scale-110 transition-transform">
                      <Sparkles className="w-7 h-7 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base text-white font-semibold group-hover:text-gold-400 transition-colors flex items-center justify-center gap-1">
                        Modo Automático {!ENABLE_AI && <span className="text-[10px] bg-gold-500/20 text-gold-400 px-1.5 py-0.5 rounded font-sans">Próximamente</span>}
                      </h4>
                      <p className="text-[11px] text-zinc-400 mt-2">Sube la foto de la loción o su caja. Nuestra IA escaneará los detalles, notas e inyectará la información de forma automática.</p>
                    </div>
                  </div>

                  <div
                    onClick={() => setCreationMode('manual')}
                    className="p-6 rounded-2xl border border-luxury-border bg-luxury-card/20 hover:bg-zinc-900/40 hover:border-zinc-700 cursor-pointer text-center space-y-4 transition-all duration-300 group flex flex-col justify-center items-center"
                  >
                    <div className="w-14 h-14 rounded-full bg-zinc-900 flex items-center justify-center border border-luxury-border group-hover:scale-110 transition-transform">
                      <Edit className="w-7 h-7 text-zinc-400" />
                    </div>
                    <div>
                      <h4 className="font-serif text-base text-white font-semibold group-hover:text-gold-400 transition-colors">Modo Manual</h4>
                      <p className="text-[11px] text-zinc-400 mt-2">Ingresa toda la información técnica, fotos y precios del perfume manualmente paso a paso.</p>
                    </div>
                  </div>
                </div>
              ) : !adminEditingProduct && creationMode === 'auto' ? (
                <div className="p-6 rounded-xl border border-gold-500/20 bg-gold-950/5 text-center space-y-4 my-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-gold-400" /> Escáner de IA Multimodal
                    </h3>
                    <button
                      type="button"
                      onClick={() => setCreationMode(null)}
                      className="text-xs text-gold-500 hover:underline"
                    >
                      Volver a selección
                    </button>
                  </div>

                  {isScanningImage ? (
                    <div className="py-12 flex flex-col items-center justify-center gap-3">
                      <Loader2 className="w-10 h-10 text-gold-400 animate-spin" />
                      <p className="text-xs font-semibold text-gold-400">Analizando etiqueta y extrayendo notas olfativas...</p>
                      <p className="text-[10px] text-zinc-500">Esto puede tomar unos segundos</p>
                    </div>
                  ) : (
                    <div className="border border-dashed border-gold-500/30 rounded-xl p-12 hover:bg-gold-950/10 transition-all cursor-pointer relative group">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              handleScanPerfumeImage(reader.result);
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="absolute inset-0 opacity-0 cursor-pointer z-10"
                      />
                      <Upload className="w-10 h-10 text-gold-500/60 mx-auto mb-3 group-hover:scale-110 transition-transform" />
                      <p className="text-sm font-semibold text-white">Sube o arrastra la foto del perfume aquí</p>
                      <p className="text-xs text-zinc-500 mt-1">Soporta PNG, JPG y JPEG. Asegúrate de que la etiqueta sea legible.</p>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleAdminFormSubmit} className="space-y-6">
                  {!adminEditingProduct && (
                    <button
                      type="button"
                      onClick={() => setCreationMode(null)}
                      className="text-xs text-gold-500 hover:underline flex items-center gap-1 mb-2"
                    >
                      ← Volver a selección de modo
                    </button>
                  )}
                  {!adminEditingProduct && adminForm.category === 'locion' && (
                    <div className={`p-4 rounded-xl border mb-6 space-y-4 transition-all ${ENABLE_AI
                        ? 'border-gold-500/20 bg-gold-950/10'
                        : 'border-gold-500/20 bg-gold-950/10 opacity-75'
                      }`}>
                      <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-gold-400" /> Asistente Inteligente de Catálogo (Gemini AI) {!ENABLE_AI && <span className="text-[10px] bg-gold-500/20 text-gold-400 px-1.5 py-0.5 rounded normal-case font-sans">Próximamente</span>}
                      </h3>
                      <p className="text-xs text-zinc-400">
                        Escribe el nombre de un perfume para buscar referencias, autocompletar campos y generar una imagen de lujo con Nano Banana.
                      </p>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          disabled={!ENABLE_AI}
                          placeholder={ENABLE_AI ? "Escribe el perfume (ej: Bleu de Chanel)..." : "Asistente desactivado temporalmente"}
                          value={aiSearchQuery}
                          onChange={(e) => setAiSearchQuery(e.target.value)}
                          className={`flex-1 px-4 py-2 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white ${!ENABLE_AI ? 'cursor-not-allowed opacity-50' : 'cursor-text'}`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            if (ENABLE_AI) {
                              handleAiSearch();
                            } else {
                              alert('Asistente de Catálogo con IA: Próximamente.');
                            }
                          }}
                          disabled={ENABLE_AI ? !aiSearchQuery.trim() || isAiSearching : true}
                          className={`px-4 py-2 font-semibold rounded-xl text-sm transition-colors flex items-center gap-1.5 ${ENABLE_AI
                              ? 'bg-gold-600 hover:bg-gold-500 text-black cursor-pointer'
                              : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                            }`}
                        >
                          Buscar con IA
                        </button>
                      </div>



                      {aiVariants.length > 0 && (
                        <div className="space-y-2 mt-4">
                          <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Selecciona la variante exacta:</label>
                          <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto">
                            {aiVariants.map((variant, idx) => (
                              <div
                                key={idx}
                                onClick={() => handleSelectVariant(variant)}
                                className="p-3 bg-zinc-900/60 hover:bg-zinc-800/80 border border-luxury-border hover:border-gold-500/50 rounded-xl cursor-pointer transition-all flex gap-4 items-center"
                              >
                                {variant.imageUrl && (
                                  <img
                                    src={variant.imageUrl}
                                    alt={variant.name}
                                    className="w-16 h-16 object-cover rounded-lg border border-white/10 shrink-0"
                                    onError={(e) => {
                                      e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300';
                                    }}
                                  />
                                )}
                                <div className="flex-1 min-w-0 flex flex-col justify-between">
                                  <div className="flex justify-between items-start mb-1 gap-2">
                                    <span className="font-semibold text-sm text-white truncate">{variant.name}</span>
                                    <span className="text-xs text-gold-400 px-2 py-0.5 bg-gold-500/10 rounded-full border border-gold-500/20 shrink-0">{variant.family}</span>
                                  </div>
                                  <p className="text-xs text-zinc-400 line-clamp-1 mb-2">{variant.description}</p>
                                  <div className="text-[10px] text-zinc-500 flex flex-wrap gap-x-2">
                                    <span><strong>Salida:</strong> {variant.notes?.salida}</span>
                                    <span>|</span>
                                    <span><strong>Corazón:</strong> {variant.notes?.corazon}</span>
                                    <span>|</span>
                                    <span><strong>Fondo:</strong> {variant.notes?.fondo}</span>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Nombre del Producto</label>
                      <input
                        type="text"
                        required
                        placeholder="Ej: Bvlgari Omnia Coral"
                        value={adminForm.name}
                        onChange={(e) => setAdminForm({ ...adminForm, name: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Existencias / Stock</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={adminForm.stock}
                        onChange={(e) => setAdminForm({ ...adminForm, stock: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Precio (COP)</label>
                      <input
                        type="number"
                        required
                        min="0"
                        value={adminForm.price}
                        onChange={(e) => setAdminForm({ ...adminForm, price: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Categoría</label>
                      <select
                        value={adminForm.category}
                        onChange={(e) => setAdminForm({ ...adminForm, category: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-zinc-300"
                      >
                        <option value="locion">Loción (Perfumería)</option>
                        <option value="ropa">Ropa (Moda)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                        {adminForm.category === 'locion' ? 'Familia Olfativa' : 'Estilo / Familia'}
                      </label>
                      <input
                        type="text"
                        required
                        placeholder={adminForm.category === 'locion' ? "Ej: Floral Frutal" : "Ej: Streetwear Premium"}
                        value={adminForm.family}
                        onChange={(e) => setAdminForm({ ...adminForm, family: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Imagen del Producto</label>
                    <div className="flex flex-col sm:flex-row items-center gap-4 p-4 bg-luxury-black border border-luxury-border rounded-xl">
                      {adminForm.image ? (
                        <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gold-500/30 shrink-0">
                          <img
                            src={adminForm.image}
                            alt="Vista previa"
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80';
                            }}
                          />
                          <button
                            type="button"
                            onClick={() => setAdminForm({ ...adminForm, image: '' })}
                            className="absolute top-1 right-1 p-1 bg-red-600 rounded-full text-white hover:bg-red-500 transition-colors"
                            title="Eliminar imagen"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-24 h-24 rounded-lg bg-zinc-900 border border-dashed border-zinc-700 flex flex-col items-center justify-center text-zinc-500 shrink-0">
                          <ShoppingBag className="w-6 h-6 mb-1 opacity-40" />
                          <span className="text-[9px]">Sin imagen</span>
                        </div>
                      )}

                      <div className="flex-1 w-full space-y-2">
                        <label className="flex items-center justify-center gap-2 px-4 py-3 bg-zinc-900 hover:bg-zinc-800 border border-luxury-border rounded-xl text-xs uppercase tracking-wider font-semibold text-gold-400 hover:text-gold-300 transition-all cursor-pointer text-center">
                          <Sparkles className="w-4 h-4 text-gold-500" />
                          Importar desde PC / Celular
                          <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => {
                              const file = e.target.files[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = () => {
                                  setAdminForm({ ...adminForm, image: reader.result });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="hidden"
                          />
                        </label>
                        <p className="text-[10px] text-zinc-500">
                          * Selecciona una foto para guardarla directamente en la base de datos local del programa.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Descripción del Producto</label>
                    <textarea
                      rows="3"
                      required
                      placeholder="Escribe una reseña o descripción atractiva del producto..."
                      value={adminForm.description}
                      onChange={(e) => setAdminForm({ ...adminForm, description: e.target.value })}
                      className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                    />
                  </div>

                  {/* DYNAMIC METADATA INPUTS BY CATEGORY */}
                  {adminForm.category === 'locion' ? (
                    <div className="border-t border-luxury-border/50 pt-4 space-y-4">
                      <h4 className="text-xs uppercase tracking-wider text-gold-500 font-bold">Notas del Perfume</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Salida</label>
                          <input
                            type="text"
                            placeholder="Bergamota, Menta..."
                            value={adminForm.notesSalida}
                            onChange={(e) => setAdminForm({ ...adminForm, notesSalida: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Corazón</label>
                          <input
                            type="text"
                            placeholder="Jazmín, Nuez Moscada..."
                            value={adminForm.notesCorazon}
                            onChange={(e) => setAdminForm({ ...adminForm, notesCorazon: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Fondo</label>
                          <input
                            type="text"
                            placeholder="Sándalo, Almizcle..."
                            value={adminForm.notesFondo}
                            onChange={(e) => setAdminForm({ ...adminForm, notesFondo: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="border-t border-luxury-border/50 pt-4 space-y-4">
                      <h4 className="text-xs uppercase tracking-wider text-gold-500 font-bold">Detalles de la Prenda</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Material</label>
                          <input
                            type="text"
                            placeholder="100% Algodón..."
                            value={adminForm.notesMaterial}
                            onChange={(e) => setAdminForm({ ...adminForm, notesMaterial: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Corte / Fit</label>
                          <input
                            type="text"
                            placeholder="Oversized Fit..."
                            value={adminForm.notesCorte}
                            onChange={(e) => setAdminForm({ ...adminForm, notesCorte: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Color</label>
                          <input
                            type="text"
                            placeholder="Negro, Verde..."
                            value={adminForm.notesColor}
                            onChange={(e) => setAdminForm({ ...adminForm, notesColor: e.target.value })}
                            className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs focus:outline-none focus:border-gold-500"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full py-4 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                  >
                    Guardar Cambios
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* INVENTORY CONTROL MODAL */}
      <AnimatePresence>
        {isInventoryModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsInventoryModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsInventoryModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                Control de <span className="text-gold-500 font-semibold italic">Inventario</span>
              </h2>

              <p className="text-xs text-zinc-400 mb-6 text-center">
                Desde aquí puedes ajustar rápidamente las existencias de todos los productos del catálogo.
              </p>

              <div className="space-y-4">
                {/* Search in Inventory */}
                <div className="relative">
                  <Search className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Filtrar por nombre de perfume..."
                    className="w-full pl-11 pr-4 py-2.5 bg-luxury-black border border-luxury-border rounded-xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-gold-500"
                    onChange={(e) => {
                      const query = e.target.value.toLowerCase();
                      const items = document.querySelectorAll('.inventory-item-row');
                      items.forEach(item => {
                        const name = item.getAttribute('data-name').toLowerCase();
                        if (name.includes(query)) {
                          item.style.display = 'table-row';
                        } else {
                          item.style.display = 'none';
                        }
                      });
                    }}
                  />
                </div>

                <div className="overflow-x-auto border border-luxury-border rounded-xl">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="bg-zinc-900/80 border-b border-luxury-border text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                        <th className="p-4">Producto</th>
                        <th className="p-4 text-center">Categoría</th>
                        <th className="p-4 text-center">Precio</th>
                        <th className="p-4 text-center">Existencias</th>
                        <th className="p-4 text-right">Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {products.map(p => (
                        <tr
                          key={p.id}
                          className="inventory-item-row border-b border-luxury-border/50 hover:bg-zinc-900/30 transition-colors"
                          data-name={p.name}
                        >
                          <td className="p-4 flex items-center gap-3">
                            <img
                              src={p.image}
                              className="w-10 h-10 object-cover rounded border border-white/5"
                              alt={p.name}
                              onError={(e) => {
                                e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&auto=format&fit=crop&q=80';
                              }}
                            />
                            <div>
                              <p className="font-semibold text-white">{p.name}</p>
                              <p className="text-[10px] text-zinc-400 italic">{p.family}</p>
                            </div>
                          </td>
                          <td className="p-4 text-center text-xs uppercase tracking-wider text-zinc-400">
                            {p.category === 'locion' ? 'Loción' : 'Prenda'}
                          </td>
                          <td className="p-4 text-center">
                            <input
                              type="number"
                              value={p.price}
                              onChange={async (e) => {
                                const val = Math.max(0, parseInt(e.target.value) || 0);
                                await updateProduct(p.id, { price: val });
                                auditProductChange('update', { ...p, price: val }, p);
                                await refreshProductsList();
                              }}
                              className="w-20 text-center bg-luxury-black border border-luxury-border rounded text-xs py-1 text-gold-400 font-bold focus:outline-none focus:border-gold-500"
                            />
                          </td>
                          <td className="p-4 text-center font-mono">
                            <span className={`px-2.5 py-1 rounded text-xs font-semibold ${p.stock <= 0 ? 'bg-red-950/40 text-red-400 border border-red-500/20' : 'bg-zinc-900 text-emerald-400 border border-emerald-500/10'
                              }`}>
                              {p.stock}
                            </span>
                          </td>
                          <td className="p-4 text-right">
                            <div className="inline-flex items-center gap-2">
                              <button
                                type="button"
                                onClick={async () => {
                                  const newStock = Math.max(0, p.stock - 1);
                                  await updateProduct(p.id, { stock: newStock });
                                  auditProductChange('update', { ...p, stock: newStock }, p);
                                  await refreshProductsList();
                                }}
                                className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <input
                                type="number"
                                value={p.stock}
                                onChange={async (e) => {
                                  const val = Math.max(0, parseInt(e.target.value) || 0);
                                  await updateProduct(p.id, { stock: val });
                                  auditProductChange('update', { ...p, stock: val }, p);
                                  await refreshProductsList();
                                }}
                                className="w-12 text-center bg-luxury-black border border-luxury-border rounded text-xs py-1 text-white focus:outline-none focus:border-gold-500"
                              />
                              <button
                                type="button"
                                onClick={async () => {
                                  const newStock = p.stock + 1;
                                  await updateProduct(p.id, { stock: newStock });
                                  auditProductChange('update', { ...p, stock: newStock }, p);
                                  await refreshProductsList();
                                }}
                                className="p-1 rounded bg-zinc-900 hover:bg-zinc-800 border border-white/5 text-zinc-400 hover:text-white"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex justify-end pt-4">
                  <button
                    type="button"
                    onClick={() => setIsInventoryModalOpen(false)}
                    className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                  >
                    Cerrar
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* USER MANAGEMENT MODAL (Nicolas Only) */}
      <AnimatePresence>
        {isUsersModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setIsUsersModalOpen(false);
                setAdminEditingUser(null);
              }}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => {
                  setIsUsersModalOpen(false);
                  setAdminEditingUser(null);
                }}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                Control de <span className="text-gold-500 font-semibold italic">Usuarios Registrados</span>
              </h2>

              {adminEditingUser ? (
                // Edit User Subform
                <form onSubmit={handleUserFormSubmit} className="space-y-6 max-w-lg mx-auto">
                  <h3 className="text-sm font-semibold tracking-wider text-gold-400 uppercase mb-4">
                    Editar Usuario: <span className="text-white normal-case font-bold">{adminEditingUser.username}</span>
                  </h3>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Nombre de Usuario</label>
                      <input
                        type="text"
                        required
                        value={userForm.username}
                        onChange={(e) => setUserForm({ ...userForm, username: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={userForm.email}
                        onChange={(e) => setUserForm({ ...userForm, email: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Rol</label>
                      <select
                        value={userForm.role}
                        onChange={(e) => setUserForm({ ...userForm, role: e.target.value })}
                        className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-zinc-300"
                      >
                        <option value="client">Client (Cliente)</option>
                        <option value="admin">Admin (Administrador)</option>
                      </select>
                    </div>

                    {adminEditingUser.googleAuth === 0 && (
                      <div>
                        <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Nueva Contraseña (Dejar vacío para no cambiar)</label>
                        <input
                          type="password"
                          placeholder="Nueva contraseña"
                          value={userForm.password}
                          onChange={(e) => setUserForm({ ...userForm, password: e.target.value })}
                          className="w-full px-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      className="flex-1 py-3 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                    >
                      Guardar
                    </button>
                    <button
                      type="button"
                      onClick={() => setAdminEditingUser(null)}
                      className="flex-1 py-3 border border-luxury-border hover:bg-zinc-900 text-white font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </form>
              ) : (
                // Users List Table
                <div className="space-y-4">
                  <div className="overflow-x-auto border border-luxury-border rounded-xl">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="bg-zinc-900/80 border-b border-luxury-border text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                          <th className="p-4">Usuario</th>
                          <th className="p-4">Email</th>
                          <th className="p-4 text-center">Registro</th>
                          <th className="p-4 text-center">Rol</th>
                          <th className="p-4 text-center">Creado en</th>
                          <th className="p-4 text-right">Acciones</th>
                        </tr>
                      </thead>
                      <tbody>
                        {dbUsers.map(user => (
                          <tr
                            key={user.id}
                            className="border-b border-luxury-border/50 hover:bg-zinc-900/30 transition-colors"
                          >
                            <td className="p-4 font-semibold text-white flex items-center gap-2">
                              {user.username}
                              {user.id === currentUser?.id && (
                                <span className="text-[9px] bg-blue-500/20 text-blue-400 border border-blue-500/30 px-1.5 py-0.5 rounded font-sans">Tú</span>
                              )}
                            </td>
                            <td className="p-4 text-zinc-300 font-mono text-xs">{user.email}</td>
                            <td className="p-4 text-center">
                              {user.googleAuth === 1 ? (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-blue-900/40 text-blue-400 border border-blue-500/20">Google</span>
                              ) : (
                                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-zinc-900 text-zinc-400 border border-luxury-border">Local</span>
                              )}
                            </td>
                            <td className="p-4 text-center">
                              <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${user.role === 'admin' ? 'bg-gold-950/40 text-gold-400 border border-gold-500/20' : 'bg-zinc-900 text-zinc-400 border border-luxury-border'}`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="p-4 text-center text-xs text-zinc-500">
                              {user.createdAt ? new Date(user.createdAt).toLocaleDateString('es-CO') : 'N/A'}
                            </td>
                            <td className="p-4 text-right">
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => handleEditUserClick(user)}
                                  className="p-2 rounded-full bg-gold-500 hover:bg-gold-400 text-luxury-black transition-colors"
                                  title="Editar Usuario"
                                >
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => handleDeleteUserClick(user.id)}
                                  className="p-2 rounded-full bg-red-600 hover:bg-red-500 text-white transition-colors"
                                  title="Eliminar Usuario"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setIsUsersModalOpen(false)}
                      className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                    >
                      Cerrar
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* USER PROFILE DASHBOARD MODAL */}
      <AnimatePresence>
        {isProfileModalOpen && currentUser && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProfileModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsProfileModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="text-center mb-8">
                <span className="font-sans text-xs tracking-widest text-gold-500 font-semibold uppercase">Mi Espacio Personal</span>
                <h2 className="font-serif text-3xl tracking-wide mt-1">
                  Tu Perfil <span className="text-gold-500 font-semibold italic">Premium</span>
                </h2>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Profile Details Card */}
                <div className="lg:col-span-1 border-r border-luxury-border/35 pr-0 lg:pr-8 space-y-6 flex flex-col justify-between">
                  <div className="space-y-6">
                    {/* User Profile Avatar Frame */}
                    <div className="flex flex-col items-center gap-4 text-center">
                      <div className="relative group">
                        {profileForm.avatar ? (
                          <img
                            src={profileForm.avatar}
                            alt={currentUser.username}
                            className="w-28 h-28 rounded-full object-cover border-2 border-gold-500 shadow-lg shadow-gold-500/10"
                          />
                        ) : (
                          <div className="w-28 h-28 rounded-full bg-zinc-900 border border-luxury-border flex items-center justify-center text-zinc-500">
                            <User className="w-12 h-12" />
                          </div>
                        )}
                        <label className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer">
                          <span className="text-[10px] uppercase font-semibold text-white tracking-wider flex items-center gap-1">
                            <Upload className="w-3.5 h-3.5" /> Cambiar
                          </span>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={async (e) => {
                              const file = e.target.files[0];
                              if (file) {
                                const reader = new FileReader();
                                reader.onloadend = async () => {
                                  setProfileForm({ ...profileForm, avatar: reader.result });
                                  await updateUserProfile(currentUser.id, {
                                    avatar: reader.result,
                                    phone: profileForm.phone
                                  });
                                  setCurrentUser({ ...currentUser, avatar: reader.result });
                                  const localUser = JSON.parse(localStorage.getItem('aura_current_user') || '{}');
                                  saveUserSession({ ...localUser, avatar: reader.result });
                                };
                                reader.readAsDataURL(file);
                              }
                            }}
                            className="hidden"
                          />
                        </label>
                      </div>

                      <div>
                        <h3 className="text-lg font-bold text-white flex items-center justify-center gap-2">
                          {currentUser.username}
                          {currentUser.role === 'admin' && <Crown className="w-4 h-4 text-gold-500" />}
                        </h3>
                        <p className="text-xs text-zinc-500 italic mt-0.5">{currentUser.email}</p>
                      </div>
                    </div>

                    {/* Profile Fields Edit Form */}
                    <form onSubmit={handleUpdateProfileSubmit} className="space-y-4 pt-4 border-t border-luxury-border/20">
                      <div>
                        <label className="block text-[10px] uppercase tracking-wider text-zinc-500 font-semibold mb-2">Celular de Contacto (WhatsApp)</label>
                        <div className="relative">
                          <Phone className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            required
                            placeholder="Ej: +1 (909) 329-8849"
                            value={profileForm.phone}
                            onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                            className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                          />
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-2 leading-relaxed">
                          * Este celular se utilizará para que el asesor te contacte directamente por WhatsApp para concretar tus envíos.
                        </p>
                      </div>

                      <button
                        type="submit"
                        className="w-full py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                      >
                        Actualizar Celular
                      </button>
                    </form>
                  </div>

                  {currentUser.role === 'admin' && (
                    <div className="pt-4 mt-4 border-t border-luxury-border/30 space-y-3">
                      <span className="text-[10px] uppercase font-bold tracking-widest text-gold-500 block">Acciones Administrativas</span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => {
                            setIsProfileModalOpen(false);
                            setIsInventoryModalOpen(true);
                          }}
                          className="flex items-center gap-2 justify-center p-2 rounded-lg border border-amber-500/30 text-amber-400 bg-amber-950/20 hover:bg-amber-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider"
                        >
                          <Package className="w-3.5 h-3.5" /> Inventario
                        </button>
                        <button
                          onClick={() => {
                            setIsProfileModalOpen(false);
                            handleOpenAdminAdd();
                          }}
                          className="flex items-center gap-2 justify-center p-2 rounded-lg border border-gold-500/30 text-gold-400 bg-gold-950/20 hover:bg-gold-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider"
                        >
                          <PlusCircle className="w-3.5 h-3.5" /> Añadir
                        </button>
                        {currentUser.role === 'admin' && (
                          <>
                            <button
                              onClick={() => {
                                setIsProfileModalOpen(false);
                                handleOpenAccounting();
                              }}
                              className="flex items-center gap-2 justify-center p-2 rounded-lg border border-emerald-500/30 text-emerald-400 bg-emerald-950/20 hover:bg-emerald-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider"
                            >
                              <TrendingUp className="w-3.5 h-3.5" /> Finanzas
                            </button>
                            <button
                              onClick={() => {
                                setIsProfileModalOpen(false);
                                handleOpenUsersManagement();
                              }}
                              className="flex items-center gap-2 justify-center p-2 rounded-lg border border-blue-500/30 text-blue-400 bg-blue-950/20 hover:bg-blue-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider"
                            >
                              <Users className="w-3.5 h-3.5" /> Usuarios
                            </button>
                            <button
                              onClick={() => {
                                setIsProfileModalOpen(false);
                                setIsProspectsModalOpen(true);
                              }}
                              className="flex items-center gap-2 justify-center p-2 rounded-lg border border-gold-500/30 text-gold-400 bg-gold-950/20 hover:bg-gold-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider col-span-2"
                            >
                              <Users className="w-3.5 h-3.5" /> Ver Prospectos
                            </button>
                            <button
                              onClick={() => {
                                setIsProfileModalOpen(false);
                                setIsActivitiesModalOpen(true);
                              }}
                              className="flex items-center gap-2 justify-center p-2 rounded-lg border border-gold-500/30 text-gold-400 bg-gold-950/20 hover:bg-gold-500 hover:text-luxury-black transition-all text-[10px] font-bold uppercase tracking-wider col-span-2"
                            >
                              <TrendingUp className="w-3.5 h-3.5" /> Actividades del Equipo
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      handleLogout();
                      setIsProfileModalOpen(false);
                    }}
                    className="w-full py-3 mt-6 border border-red-500/30 hover:bg-red-950/20 text-red-400 hover:text-red-300 font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2"
                  >
                    <LogOut className="w-4 h-4" /> Cerrar Sesión
                  </button>
                </div>

                {/* Dashboard Operations & History (Cart + Favorites) */}
                <div className="lg:col-span-2 space-y-8">
                  {/* Cart and Favorites status */}
                  {currentUser.role === 'admin' ? (
                    /* Active Users Activity Dashboard (Admin Only) */
                    <div className="space-y-6">
                      <div className="p-5 rounded-xl border border-luxury-border/30 bg-zinc-950/40">
                        <div className="flex items-center justify-between mb-4">
                          <div>
                            <h3 className="text-xs uppercase font-bold tracking-widest text-gold-400">Actividad de Clientes en Tiempo Real</h3>
                            <p className="text-[10px] text-zinc-500 mt-1">Monitorea los carritos activos y productos favoritos de tus usuarios registrados.</p>
                          </div>
                          <Users className="w-5 h-5 text-gold-500" />
                        </div>

                        <div className="space-y-4 max-h-[300px] overflow-y-auto pr-1">
                          {dbUsers.filter(u => u.role !== 'admin').length === 0 ? (
                            <p className="text-xs text-zinc-500 text-center py-8">No hay otros usuarios registrados en el sistema actualmente.</p>
                          ) : (
                            dbUsers.filter(u => u.role !== 'admin').map(user => {
                              let userCart = [];
                              let userFavs = [];
                              try {
                                if (user.cart) userCart = typeof user.cart === 'string' ? JSON.parse(user.cart) : user.cart;
                              } catch (e) { }
                              try {
                                if (user.favorites) userFavs = typeof user.favorites === 'string' ? JSON.parse(user.favorites) : user.favorites;
                              } catch (e) { }

                              return (
                                <div key={user.id} className="p-3.5 rounded-xl bg-luxury-black/40 border border-luxury-border/20 space-y-3">
                                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/5 pb-2">
                                    <div>
                                      <span className="font-semibold text-xs text-white">{user.username}</span>
                                      <span className="text-[10px] text-zinc-500 ml-2">({user.email})</span>
                                    </div>
                                    {user.phone && (
                                      <span className="text-[10px] text-gold-400 font-mono flex items-center gap-1">
                                        <Phone className="w-3 h-3 text-gold-500" /> {user.phone}
                                      </span>
                                    )}
                                  </div>

                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                                    {/* User's Cart */}
                                    <div className="space-y-1.5">
                                      <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider flex items-center gap-1">
                                        <ShoppingBag className="w-3 h-3 text-gold-500" /> Carrito ({userCart.reduce((acc, item) => acc + item.quantity, 0)})
                                      </span>
                                      {userCart.length === 0 ? (
                                        <p className="text-[10px] text-zinc-600 italic">Vacío</p>
                                      ) : (
                                        <div className="space-y-1 bg-black/25 p-2 rounded border border-white/5 max-h-24 overflow-y-auto">
                                          {userCart.map((item, idx) => (
                                            <div key={idx} className="flex justify-between items-center text-[10px] text-zinc-300">
                                              <span className="truncate max-w-[120px]">{item.name}</span>
                                              <span className="text-zinc-500">x{item.quantity}</span>
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                    </div>

                                    {/* User's Favorites */}
                                    <div className="space-y-1.5">
                                      <span className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider flex items-center gap-1">
                                        <Heart className="w-3 h-3 text-red-500" /> Favoritos ({userFavs.length})
                                      </span>
                                      {userFavs.length === 0 ? (
                                        <p className="text-[10px] text-zinc-600 italic">Sin favoritos</p>
                                      ) : (
                                        <div className="space-y-1 bg-black/25 p-2 rounded border border-white/5 max-h-24 overflow-y-auto">
                                          {userFavs.map((favId, idx) => {
                                            const prod = products.find(p => p.id === favId);
                                            return (
                                              <div key={idx} className="text-[10px] text-zinc-300 truncate">
                                                ★ {prod ? prod.name : `ID: ${favId}`}
                                              </div>
                                            );
                                          })}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              );
                            })
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    /* Original Cart & Favorites (Regular Users) */
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Cart Status Box */}
                      <div className="p-5 rounded-xl border border-luxury-border/30 bg-zinc-950/40">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs uppercase font-bold tracking-widest text-zinc-500">Mi Carrito</span>
                          <ShoppingBag className="w-5 h-5 text-gold-500" />
                        </div>
                        {cart.length === 0 ? (
                          <p className="text-xs text-zinc-500">No tienes productos en tu carrito actualmente.</p>
                        ) : (
                          <div className="space-y-3">
                            <p className="text-xs text-zinc-300 font-medium">Tienes <span className="text-gold-400 font-bold">{cart.reduce((a, b) => a + b.quantity, 0)}</span> productos pendientes:</p>
                            <div className="max-h-28 overflow-y-auto space-y-2 pr-1">
                              {cart.map(item => (
                                <div key={item.id} className="flex justify-between items-center text-xs bg-luxury-black/30 p-2 rounded border border-luxury-border/20">
                                  <span className="truncate text-zinc-300 font-semibold max-w-[150px]">{item.name}</span>
                                  <span className="text-zinc-500">x{item.quantity}</span>
                                </div>
                              ))}
                            </div>
                            <button
                              onClick={() => {
                                setIsProfileModalOpen(false);
                                setIsCartOpen(true);
                              }}
                              className="w-full py-2 mt-2 bg-gold-600 hover:bg-gold-500 text-luxury-black font-bold rounded-lg text-[10px] uppercase tracking-wider transition-colors"
                            >
                              Ir a Pagar por WhatsApp
                            </button>
                          </div>
                        )}
                      </div>

                      {/* Favorites Status Box */}
                      <div className="p-5 rounded-xl border border-luxury-border/30 bg-zinc-950/40">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-xs uppercase font-bold tracking-widest text-zinc-500">Mis Favoritos</span>
                          <Heart className="w-5 h-5 text-red-500 fill-current" />
                        </div>
                        {favorites.length === 0 ? (
                          <p className="text-xs text-zinc-500">No has agregado lociones o cortes a tus favoritos.</p>
                        ) : (
                          <div className="space-y-3">
                            <p className="text-xs text-zinc-300 font-medium">Tus <span className="text-red-400 font-bold">{favorites.length}</span> favoritos seleccionados:</p>
                            <div className="max-h-28 overflow-y-auto space-y-2 pr-1">
                              {favorites.map(favId => {
                                const product = products.find(p => p.id === favId);
                                if (!product) return null;
                                return (
                                  <div key={favId} className="flex justify-between items-center text-xs bg-luxury-black/30 p-2 rounded border border-luxury-border/20">
                                    <span className="truncate text-zinc-300 font-semibold max-w-[150px]">{product.name}</span>
                                    <span className="text-gold-500 text-[10px] uppercase font-bold">{product.category === 'locion' ? 'Loción' : 'Prenda'}</span>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Team Activity Logging Form (For team member accounts) */}
                  {currentUser.role !== 'admin' && (
                    <div className="p-6 rounded-xl border border-luxury-border/20 bg-gradient-to-r from-zinc-950 via-zinc-900/60 to-zinc-950 relative overflow-hidden">
                      <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-gold-600 via-gold-400 to-gold-600" />

                      <div className="space-y-4">
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded text-[8px] font-bold uppercase bg-gold-950 text-gold-400 border border-gold-500/20 tracking-wider">Mi Progreso</span>
                          <h4 className="font-serif text-lg text-white font-semibold">Reportar Actividad de Promoción</h4>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed">
                          Anderson realiza un seguimiento de tus actividades. Registra tus degustaciones, ventas y prospectos aquí para verificar tu participación activa.
                        </p>

                        <form onSubmit={handleActivitySubmit} className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                          <div>
                            <label className="block text-[9px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Tipo de Actividad</label>
                            <select
                              value={activityForm.activityType}
                              onChange={(e) => setActivityForm({ ...activityForm, activityType: e.target.value })}
                              className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-zinc-300 focus:outline-none focus:border-gold-500"
                            >
                              <option value="Degustación">Degustación de Café</option>
                              <option value="Venta Directa">Venta Directa</option>
                              <option value="Reunión/Prospecto">Reunión con Prospecto</option>
                              <option value="Otro">Otro / Entrenamiento</option>
                            </select>
                          </div>
                          <div className="sm:col-span-2">
                            <label className="block text-[9px] uppercase tracking-wider text-zinc-400 font-semibold mb-1">Detalles de la Actividad</label>
                            <input
                              type="text"
                              required
                              placeholder="Ej: Presenté Gano Café a 3 personas en Houston y vendí 1 caja."
                              value={activityForm.details}
                              onChange={(e) => setActivityForm({ ...activityForm, details: e.target.value })}
                              className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                            />
                          </div>
                          <div className="sm:col-span-3 flex justify-end">
                            <button
                              type="submit"
                              disabled={isSubmittingActivity}
                              className="px-6 py-2 bg-gold-600 hover:bg-gold-500 text-luxury-black text-xs font-bold rounded-lg uppercase tracking-wider transition-colors disabled:opacity-50"
                            >
                              {isSubmittingActivity ? 'Enviando...' : 'Registrar Actividad'}
                            </button>
                          </div>
                        </form>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GOOGLE SIGN-IN USERNAME CUSTOMIZATION MODAL */}
      <AnimatePresence>
        {isGoogleUsernameModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-md glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10"
            >
              <h2 className="font-serif text-2xl tracking-wide text-center mb-4">
                ¡Bienvenido a <span className="font-bold text-gold-500">Atelier</span>!
              </h2>
              <p className="text-zinc-400 text-xs text-center leading-relaxed mb-6">
                Hemos importado tus datos de Google con éxito. Si lo deseas, puedes personalizar tu nombre de usuario para nuestra comunidad:
              </p>

              <form onSubmit={handleGoogleUsernameSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">Nombre de Usuario Personalizado</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-zinc-500 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Ej: tu_nombre"
                      value={googleCustomUsername}
                      onChange={(e) => setGoogleCustomUsername(e.target.value.replace(/\s+/g, '').toLowerCase())}
                      className="w-full pl-11 pr-4 py-3 bg-luxury-black border border-luxury-border rounded-xl text-sm focus:outline-none focus:border-gold-500 text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                >
                  Confirmar Nombre de Usuario
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ACCOUNTING CONTROL MODAL */}
      <AnimatePresence>
        {isAccountingOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAccountingOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-7xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[95vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsAccountingOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                Dashboard Contable <span className="text-gold-500 font-semibold italic">Atelier</span>
              </h2>

              {/* Month Selector */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 mb-6 p-4 rounded-xl border border-luxury-border bg-luxury-black/40">
                <div className="flex items-center gap-3">
                  <span className="text-xs uppercase tracking-widest text-zinc-400 font-semibold">Selecciona el mes:</span>
                  <select
                    value={selectedAccountingMonth}
                    onChange={(e) => setSelectedAccountingMonth(e.target.value)}
                    className="px-4 py-2 bg-zinc-900 border border-luxury-border rounded-xl text-sm font-semibold text-gold-400 focus:outline-none focus:border-gold-500"
                  >
                    {['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'].map(m => (
                      <option key={m} value={m}>{m}</option>
                    ))}
                  </select>
                </div>
                {ENABLE_AI ? (
                  <button
                    onClick={handleAnalyzeFinances}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg active:scale-95 cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-white animate-pulse" /> Analizar Finanzas con IA
                  </button>
                ) : (
                  <button
                    onClick={() => alert('Para utilizar el Consultor Financiero con IA, por favor activa la IA mediante el script toggle_ai.bat.')}
                    className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-zinc-500 font-bold rounded-xl text-xs uppercase tracking-wider transition-all flex items-center gap-1.5 shadow-lg cursor-not-allowed opacity-75"
                  >
                    <Sparkles className="w-4 h-4 text-zinc-500" /> Analizar Finanzas con IA (Deshabilitado)
                  </button>
                )}
              </div>

              {(() => {
                // Filter transactions by selected month
                const monthTx = accountingTransactions.filter(t => t.month === selectedAccountingMonth);

                const incomes = monthTx.filter(t => t.type === 'Ingreso');
                const expenses = monthTx.filter(t => t.type === 'Egreso');

                const totalIncomeReal = incomes.reduce((sum, t) => sum + (t.amount || 0), 0);
                const totalIncomePpto = incomes.reduce((sum, t) => sum + (t.budget || 0), 0);
                const totalIncomeDif = totalIncomeReal - totalIncomePpto;

                const totalExpensesReal = expenses.reduce((sum, t) => sum + (t.amount || 0), 0);
                const totalExpensesPpto = expenses.reduce((sum, t) => sum + (t.budget || 0), 0);
                const totalExpensesDif = totalExpensesReal - totalExpensesPpto;

                const netSaldoReal = totalIncomeReal - totalExpensesReal;

                const formatCOP = (val) => new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(val);

                // Group concepts helper for desglose tables
                const getDesgloseData = (categoryName) => {
                  const items = monthTx.filter(t => t.category === categoryName);
                  const grouped = {};
                  items.forEach(it => {
                    const key = it.concept || 'General';
                    if (!grouped[key]) {
                      grouped[key] = { concept: key, budget: 0, real: 0 };
                    }
                    grouped[key].budget += (it.budget || 0);
                    grouped[key].real += (it.amount || 0);
                  });
                  return Object.values(grouped);
                };

                return (
                  <div className="space-y-8">
                    {/* KPIs Upper Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {/* Saldo Neto */}
                      <div className="p-5 bg-zinc-950/60 border border-luxury-border rounded-2xl flex flex-col justify-between">
                        <div>
                          <span className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold">Saldo disponible</span>
                          <h3 className={`text-2xl font-black mt-2 ${netSaldoReal >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {formatCOP(netSaldoReal)}
                          </h3>
                        </div>
                        <p className="text-[10px] text-zinc-500 mt-4">Dinero neto real del mes</p>
                      </div>

                      {/* Ingresos Totales */}
                      <div className="p-5 bg-zinc-950/60 border border-luxury-border rounded-2xl space-y-3">
                        <span className="text-[10px] uppercase tracking-widest text-emerald-400 font-bold">Ingresos Totales</span>
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-zinc-400">Real:</span>
                          <span className="text-lg font-bold text-white">{formatCOP(totalIncomeReal)}</span>
                        </div>
                        <div className="flex items-baseline justify-between border-t border-white/5 pt-1.5">
                          <span className="text-xs text-zinc-400">Ppto:</span>
                          <span className="text-sm font-semibold text-zinc-400">{formatCOP(totalIncomePpto)}</span>
                        </div>
                        <div className="flex items-baseline justify-between border-t border-white/5 pt-1.5">
                          <span className="text-xs text-zinc-400">Diferencia:</span>
                          <span className={`text-xs font-bold ${totalIncomeDif >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {totalIncomeDif >= 0 ? '+' : ''}{formatCOP(totalIncomeDif)}
                          </span>
                        </div>
                      </div>

                      {/* Egresos Totales */}
                      <div className="p-5 bg-zinc-950/60 border border-luxury-border rounded-2xl space-y-3">
                        <span className="text-[10px] uppercase tracking-widest text-amber-500 font-bold">Egresos Totales</span>
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-zinc-400">Real:</span>
                          <span className="text-lg font-bold text-white">{formatCOP(totalExpensesReal)}</span>
                        </div>
                        <div className="flex items-baseline justify-between border-t border-white/5 pt-1.5">
                          <span className="text-xs text-zinc-400">Ppto:</span>
                          <span className="text-sm font-semibold text-zinc-400">{formatCOP(totalExpensesPpto)}</span>
                        </div>
                        <div className="flex items-baseline justify-between border-t border-white/5 pt-1.5">
                          <span className="text-xs text-zinc-400">Diferencia:</span>
                          <span className={`text-xs font-bold ${totalExpensesDif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                            {totalExpensesDif >= 0 ? '+' : ''}{formatCOP(totalExpensesDif)}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Chart & Add Transaction Split */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                      {/* Bar Chart comparing Budget vs Real by Category */}
                      <div className="lg:col-span-2 p-6 bg-zinc-900/40 border border-luxury-border rounded-2xl space-y-4">
                        <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold">Comparativa Presupuesto vs Real ({selectedAccountingMonth})</h4>

                        {monthTx.length === 0 ? (
                          <div className="h-56 flex items-center justify-center text-xs text-zinc-500">
                            Ningún dato financiero registrado para el mes de {selectedAccountingMonth}
                          </div>
                        ) : (
                          <div className="space-y-4 py-2">
                            {['Sueldo', 'Negocio', 'Servicios', 'Gastos', 'Ahorro', 'Deudas'].map(cat => {
                              const catTx = monthTx.filter(t => t.category === cat);
                              const ppto = catTx.reduce((sum, t) => sum + (t.budget || 0), 0);
                              const real = catTx.reduce((sum, t) => sum + (t.amount || 0), 0);

                              if (ppto === 0 && real === 0) return null;

                              const maxBarVal = Math.max(...['Sueldo', 'Negocio', 'Servicios', 'Gastos', 'Ahorro', 'Deudas'].map(c => {
                                const ctx = monthTx.filter(t => t.category === c);
                                return Math.max(ctx.reduce((sum, t) => sum + (t.budget || 0), 0), ctx.reduce((sum, t) => sum + (t.amount || 0), 0));
                              }), 1000);

                              const pptoWidth = `${Math.min(100, (ppto / maxBarVal) * 100)}%`;
                              const realWidth = `${Math.min(100, (real / maxBarVal) * 100)}%`;

                              return (
                                <div key={cat} className="space-y-1">
                                  <div className="flex justify-between text-xs font-semibold text-zinc-300">
                                    <span>{cat}</span>
                                    <span className="text-[10px] text-zinc-400">
                                      Ppto: {formatCOP(ppto)} | Real: {formatCOP(real)}
                                    </span>
                                  </div>
                                  <div className="space-y-1 bg-zinc-950/40 p-1.5 rounded-lg border border-white/5">
                                    {/* Ppto Bar */}
                                    <div className="h-2 rounded bg-amber-500/20 transition-all duration-500 overflow-hidden relative">
                                      <div className="h-full bg-gradient-to-r from-amber-600 to-amber-400" style={{ width: pptoWidth }} />
                                    </div>
                                    {/* Real Bar */}
                                    <div className="h-2 rounded bg-emerald-500/20 transition-all duration-500 overflow-hidden relative">
                                      <div className="h-full bg-gradient-to-r from-emerald-600 to-emerald-400" style={{ width: realWidth }} />
                                    </div>
                                  </div>
                                </div>
                              );
                            })}
                            <div className="flex items-center justify-end gap-4 text-[9px] text-zinc-500 pt-2">
                              <div className="flex items-center gap-1">
                                <span className="w-2.5 h-1.5 bg-gradient-to-r from-amber-600 to-amber-400 rounded-sm inline-block"></span>
                                <span>Presupuesto</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <span className="w-2.5 h-1.5 bg-gradient-to-r from-emerald-600 to-emerald-400 rounded-sm inline-block"></span>
                                <span>Real</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Add Transaction Form (Conditional categories dropdown) */}
                      <div className="p-6 bg-zinc-900/40 border border-luxury-border rounded-2xl space-y-4">
                        <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold">Registrar Movimiento</h4>

                        <form onSubmit={handleAddTransactionSubmit} className="space-y-3">
                          <div>
                            <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Fecha</label>
                            <input
                              type="date"
                              required
                              value={accountingForm.date}
                              onChange={(e) => setAccountingForm({ ...accountingForm, date: e.target.value })}
                              className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Tipo</label>
                              <select
                                value={accountingForm.type}
                                onChange={(e) => {
                                  const newType = e.target.value;
                                  setAccountingForm({
                                    ...accountingForm,
                                    type: newType,
                                    category: newType === 'Ingreso' ? 'Negocio' : 'Gastos'
                                  });
                                }}
                                className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                              >
                                <option value="Ingreso">Ingreso</option>
                                <option value="Egreso">Egreso</option>
                              </select>
                            </div>

                            <div>
                              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Categoría</label>
                              <select
                                value={accountingForm.category}
                                onChange={(e) => setAccountingForm({ ...accountingForm, category: e.target.value })}
                                className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                              >
                                {accountingForm.type === 'Ingreso' ? (
                                  <>
                                    <option value="Sueldo">Sueldo</option>
                                    <option value="Negocio">Negocio</option>
                                    <option value="Otros">Otros</option>
                                  </>
                                ) : (
                                  <>
                                    <option value="Servicios">Servicios</option>
                                    <option value="Gastos">Gastos</option>
                                    <option value="Ahorro">Ahorro</option>
                                    <option value="Deudas">Deudas</option>
                                  </>
                                )}
                              </select>
                            </div>
                          </div>

                          <div>
                            <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Concepto / Detalle</label>
                            <input
                              type="text"
                              required
                              placeholder="Ej: Sueldo Mensual, Tarjeta Nu..."
                              value={accountingForm.concept}
                              onChange={(e) => setAccountingForm({ ...accountingForm, concept: e.target.value })}
                              className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                            />
                          </div>

                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Presupuesto (COP)</label>
                              <input
                                type="number"
                                required
                                min="0"
                                placeholder="Ej: 500000"
                                value={accountingForm.budget}
                                onChange={(e) => setAccountingForm({ ...accountingForm, budget: e.target.value })}
                                className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                              />
                            </div>

                            <div>
                              <label className="block text-[10px] uppercase text-zinc-400 font-semibold mb-1">Real (Monto COP)</label>
                              <input
                                type="number"
                                required
                                min="0"
                                placeholder="Ej: 450000"
                                value={accountingForm.amount}
                                onChange={(e) => setAccountingForm({ ...accountingForm, amount: e.target.value })}
                                className="w-full px-3 py-2 bg-luxury-black border border-luxury-border rounded-lg text-xs text-white focus:outline-none focus:border-gold-500"
                              />
                            </div>
                          </div>

                          <button
                            type="submit"
                            className="w-full py-2.5 bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white font-semibold rounded-lg text-xs uppercase tracking-wider transition-colors shadow-md"
                          >
                            Registrar Transacción
                          </button>
                        </form>
                      </div>
                    </div>

                    {/* Desglose tables divided into Category Blocks */}
                    <div className="space-y-6">
                      <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold text-center border-b border-white/5 pb-2">Desglose de Cuentas ({selectedAccountingMonth})</h4>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* 1. Resumen de Ingresos */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-emerald-400 font-bold">Resumen de Ingresos</h5>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Categoría</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {['Sueldo', 'Negocio', 'Otros'].map(cat => {
                                  const items = monthTx.filter(t => t.category === cat);
                                  const ppto = items.reduce((sum, t) => sum + (t.budget || 0), 0);
                                  const real = items.reduce((sum, t) => sum + (t.amount || 0), 0);
                                  const dif = real - ppto;

                                  if (ppto === 0 && real === 0) return null;
                                  return (
                                    <tr key={cat} className="border-b border-white/5 hover:bg-white/5">
                                      <td className="py-2 text-white font-medium">{cat}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(ppto)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* 2. Resumen de Egresos */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-amber-500 font-bold">Resumen de Egresos</h5>
                          <div className="overflow-x-auto">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Categoría</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {['Servicios', 'Gastos', 'Ahorro', 'Deudas'].map(cat => {
                                  const items = monthTx.filter(t => t.category === cat);
                                  const ppto = items.reduce((sum, t) => sum + (t.budget || 0), 0);
                                  const real = items.reduce((sum, t) => sum + (t.amount || 0), 0);
                                  const dif = real - ppto;

                                  if (ppto === 0 && real === 0) return null;
                                  return (
                                    <tr key={cat} className="border-b border-white/5 hover:bg-white/5">
                                      <td className="py-2 text-white font-medium">{cat}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(ppto)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      {/* Specific Subcategory Concept Filters */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Desglose Servicios */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold">Desglose de Servicios</h5>
                          <div className="overflow-x-auto max-h-48">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Concepto</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {getDesgloseData('Servicios').map(item => {
                                  const dif = item.real - item.budget;
                                  return (
                                    <tr key={item.concept} className="border-b border-white/5">
                                      <td className="py-2 text-white font-medium">{item.concept}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(item.budget)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(item.real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Desglose Gastos */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold">Desglose de Gastos</h5>
                          <div className="overflow-x-auto max-h-48">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Concepto</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {getDesgloseData('Gastos').map(item => {
                                  const dif = item.real - item.budget;
                                  return (
                                    <tr key={item.concept} className="border-b border-white/5">
                                      <td className="py-2 text-white font-medium">{item.concept}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(item.budget)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(item.real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Desglose Ahorro */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold">Desglose de Ahorro</h5>
                          <div className="overflow-x-auto max-h-48">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Concepto</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {getDesgloseData('Ahorro').map(item => {
                                  const dif = item.real - item.budget;
                                  return (
                                    <tr key={item.concept} className="border-b border-white/5">
                                      <td className="py-2 text-white font-medium">{item.concept}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(item.budget)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(item.real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Desglose Deudas */}
                        <div className="p-4 bg-zinc-900/30 border border-luxury-border rounded-xl space-y-3">
                          <h5 className="text-[11px] uppercase tracking-widest text-zinc-400 font-bold">Desglose de Deudas</h5>
                          <div className="overflow-x-auto max-h-48">
                            <table className="w-full text-left text-xs border-collapse">
                              <thead>
                                <tr className="border-b border-white/10 text-zinc-500 text-[10px]">
                                  <th className="pb-2">Concepto</th>
                                  <th className="pb-2 text-right">Ppto</th>
                                  <th className="pb-2 text-right">Real</th>
                                  <th className="pb-2 text-right">Dif</th>
                                </tr>
                              </thead>
                              <tbody>
                                {getDesgloseData('Deudas').map(item => {
                                  const dif = item.real - item.budget;
                                  return (
                                    <tr key={item.concept} className="border-b border-white/5">
                                      <td className="py-2 text-white font-medium">{item.concept}</td>
                                      <td className="py-2 text-right text-zinc-400">{formatCOP(item.budget)}</td>
                                      <td className="py-2 text-right text-white">{formatCOP(item.real)}</td>
                                      <td className={`py-2 text-right font-semibold ${dif <= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                        {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                      </td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Historical simple table */}
                    <div className="p-6 bg-zinc-900/40 border border-luxury-border rounded-2xl space-y-4">
                      <h4 className="text-xs uppercase tracking-wider text-gold-400 font-semibold">Histórico de Registros ({selectedAccountingMonth})</h4>
                      <div className="overflow-x-auto max-h-60 border border-white/5 rounded-xl">
                        <table className="w-full text-left text-xs border-collapse">
                          <thead>
                            <tr className="bg-zinc-950/60 border-b border-luxury-border text-zinc-400 uppercase tracking-widest text-[9px] font-bold">
                              <th className="p-3">Fecha</th>
                              <th className="p-3">Tipo</th>
                              <th className="p-3">Categoría</th>
                              <th className="p-3">Concepto</th>
                              <th className="p-3 text-right">Presupuesto</th>
                              <th className="p-3 text-right">Monto Real</th>
                              <th className="p-3 text-right">Diferencia</th>
                            </tr>
                          </thead>
                          <tbody>
                            {monthTx.length === 0 ? (
                              <tr>
                                <td colSpan="7" className="p-4 text-center text-zinc-500">Ningún registro para este mes</td>
                              </tr>
                            ) : (
                              [...monthTx].reverse().map((t) => {
                                const dif = t.type === 'Ingreso' ? (t.amount - t.budget) : (t.budget - t.amount);
                                return (
                                  <tr key={t.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                    <td className="p-3 text-zinc-400">{t.date}</td>
                                    <td className="p-3">
                                      <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${t.type === 'Ingreso' ? 'bg-emerald-950 text-emerald-400' : 'bg-amber-950 text-amber-500'}`}>
                                        {t.type}
                                      </span>
                                    </td>
                                    <td className="p-3 text-zinc-300 font-medium">{t.category}</td>
                                    <td className="p-3 text-zinc-400">{t.concept}</td>
                                    <td className="p-3 text-right text-zinc-400">{formatCOP(t.budget)}</td>
                                    <td className="p-3 text-right text-white font-bold">{formatCOP(t.amount)}</td>
                                    <td className={`p-3 text-right font-black ${dif >= 0 ? 'text-emerald-400' : 'text-red-400'}`}>
                                      {dif >= 0 ? '+' : ''}{formatCOP(dif)}
                                    </td>
                                  </tr>
                                );
                              })
                            )}
                          </tbody>
                        </table>
                      </div>
                    </div>

                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setIsAccountingOpen(false)}
                        className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                      >
                        Cerrar Panel Contable
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* FINANCIAL ANALYSIS OVERLAY MODAL */}
      <AnimatePresence>
        {isAnalysisModalOpen && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAnalysisModalOpen(false)}
              className="absolute inset-0 bg-black/80 cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-3xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsAnalysisModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h3 className="font-serif text-xl tracking-wide mb-6 flex items-center gap-2 text-gold-400">
                <Sparkles className="w-5 h-5 text-gold-400" />
                Informe Contable de IA - {selectedAccountingMonth}
              </h3>

              {isAnalyzingFinances ? (
                <div className="py-16 flex flex-col items-center justify-center gap-3">
                  <Loader2 className="w-10 h-10 text-gold-400 animate-spin" />
                  <p className="text-xs font-semibold text-gold-400">Nuestro consultor financiero de IA está auditando tus registros...</p>
                  <p className="text-[10px] text-zinc-500">Calculando desviaciones, tendencias y elaborando proyecciones...</p>
                </div>
              ) : (
                <MarkdownRenderer content={financialAnalysis} />
              )}

              <div className="flex justify-end pt-6 border-t border-white/5 mt-6">
                <button
                  onClick={() => setIsAnalysisModalOpen(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                >
                  Entendido
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GANO EXCEL PROSPECTS MANAGEMENT MODAL */}
      <AnimatePresence>
        {isProspectsModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsProspectsModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsProspectsModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                Registro de <span className="text-gold-500 font-semibold italic">Prospectos Interesados</span>
              </h2>

              <div className="overflow-x-auto border border-luxury-border rounded-xl">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-zinc-900/80 border-b border-luxury-border text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                      <th className="p-4">Nombre</th>
                      <th className="p-4">Celular</th>
                      <th className="p-4">Email</th>
                      <th className="p-4">Mensaje</th>
                      <th className="p-4 text-center">Estado</th>
                      <th className="p-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {prospectsList.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="p-4 text-center text-zinc-500 text-xs">Ningún prospecto registrado aún.</td>
                      </tr>
                    ) : (
                      prospectsList.map(p => (
                        <tr key={p.id} className="border-b border-luxury-border/50 hover:bg-zinc-900/30 transition-colors">
                          <td className="p-4 font-semibold text-white">{p.name}</td>
                          <td className="p-4 text-zinc-300 font-mono text-xs">{p.phone}</td>
                          <td className="p-4 text-zinc-300 text-xs">{p.email}</td>
                          <td className="p-4 text-zinc-400 text-xs max-w-xs truncate" title={p.message}>{p.message}</td>
                          <td className="p-4 text-center">
                            <select
                              value={p.status}
                              onChange={(e) => handleUpdateProspectStatus(p.id, e.target.value)}
                              className="px-2 py-1 bg-zinc-900 border border-luxury-border rounded text-xs text-zinc-300"
                            >
                              <option value="Pendiente">Pendiente</option>
                              <option value="Contactado">Contactado</option>
                              <option value="Declinado">Declinado</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteProspect(p.id)}
                              className="p-1.5 rounded-full bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white transition-colors"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end pt-6">
                <button
                  onClick={() => setIsProspectsModalOpen(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* GANO EXCEL TEAM ACTIVITIES MANAGEMENT MODAL */}
      <AnimatePresence>
        {isActivitiesModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsActivitiesModalOpen(false)}
              className="absolute inset-0 bg-black cursor-pointer"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-4xl glass-panel p-8 rounded-2xl border border-luxury-border shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
            >
              <button
                onClick={() => setIsActivitiesModalOpen(false)}
                className="absolute right-6 top-6 p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 transition-colors"
              >
                <X className="w-4 h-4" />
              </button>

              <h2 className="font-serif text-2xl tracking-wide text-center mb-6">
                Registro de <span className="text-gold-500 font-semibold italic">Actividades del Equipo</span>
              </h2>

              <div className="overflow-x-auto border border-luxury-border rounded-xl">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="bg-zinc-900/80 border-b border-luxury-border text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                      <th className="p-4">Distribuidor</th>
                      <th className="p-4">Tipo</th>
                      <th className="p-4">Detalles</th>
                      <th className="p-4 text-center">Estado</th>
                      <th className="p-4 text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody>
                    {activitiesList.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="p-4 text-center text-zinc-500 text-xs">Ninguna actividad registrada aún.</td>
                      </tr>
                    ) : (
                      activitiesList.map(act => (
                        <tr key={act.id} className="border-b border-luxury-border/50 hover:bg-zinc-900/30 transition-colors">
                          <td className="p-4 font-semibold text-white">{act.username}</td>
                          <td className="p-4 text-zinc-300 font-mono text-xs">{act.activityType}</td>
                          <td className="p-4 text-zinc-400 text-xs max-w-xs truncate" title={act.details}>{act.details}</td>
                          <td className="p-4 text-center">
                            <select
                              value={act.status}
                              onChange={(e) => handleUpdateActivityStatus(act.id, e.target.value)}
                              className="px-2 py-1 bg-zinc-900 border border-luxury-border rounded text-xs text-zinc-300"
                            >
                              <option value="Pendiente">Pendiente</option>
                              <option value="Aprobado">Aprobado</option>
                              <option value="Rechazado">Rechazado</option>
                            </select>
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteActivity(act.id)}
                              className="p-1.5 rounded-full bg-red-600/20 hover:bg-red-600 text-red-400 hover:text-white transition-colors"
                              title="Eliminar"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>

              <div className="flex justify-end pt-6">
                <button
                  onClick={() => setIsActivitiesModalOpen(false)}
                  className="px-6 py-2.5 bg-gradient-to-r from-gold-600 to-gold-500 hover:from-gold-500 hover:to-gold-400 text-luxury-black font-semibold rounded-xl text-xs uppercase tracking-wider transition-colors shadow-lg"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CHATBOT FLOATING BUTTON AND WINDOW (Stacked above WhatsApp pulse) */}
      <div className="fixed bottom-36 right-4 md:bottom-24 md:right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {isChatOpen && (
            isThreadsViewOpen ? (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                className="w-80 sm:w-96 h-[450px] glass-panel rounded-2xl border border-luxury-border shadow-2xl flex flex-col mb-4 overflow-hidden"
              >
                {/* Header */}
                <div className="p-4 border-b border-luxury-border flex justify-between items-center bg-luxury-black/60">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gold-500/10 rounded-lg border border-gold-500/30">
                      <Bot className="w-4 h-4 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-gold-400">Conversaciones</h4>
                      <span className="text-[10px] text-zinc-500">Historial de Chats</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setIsThreadsViewOpen(false)}
                      className="p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
                      title="Volver al chat"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setIsChatOpen(false)}
                      className="p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Threads List Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-zinc-950/20">
                  <button
                    onClick={handleCreateNewThread}
                    className="w-full py-2 bg-gold-600 hover:bg-gold-500 text-luxury-black font-bold rounded-lg text-xs uppercase tracking-wider transition-colors mb-4 flex items-center justify-center gap-1.5 shadow-lg cursor-pointer"
                  >
                    <Plus className="w-4 h-4" /> Nueva Conversación
                  </button>

                  {chatThreads.map(t => (
                    <div
                      key={t.id}
                      onClick={() => handleSelectThread(t.id)}
                      className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${t.id === activeThreadId ? 'bg-gold-600/10 border-gold-500/50 text-gold-400' : 'bg-zinc-900/40 border-luxury-border hover:bg-zinc-900/80 text-zinc-300'}`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <MessageSquare className="w-4 h-4 shrink-0 text-zinc-500" />
                        <div className="text-left truncate">
                          <p className="text-xs font-semibold truncate">{t.title}</p>
                          <p className="text-[9px] text-zinc-500">{new Date(t.createdAt).toLocaleDateString('es-CO')}</p>
                        </div>
                      </div>
                      <button
                        onClick={(e) => handleDeleteThread(t.id, e)}
                        className="p-1 rounded hover:bg-red-500/20 text-zinc-500 hover:text-red-400 transition-colors shrink-0 cursor-pointer"
                        title="Eliminar conversación"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 50, scale: 0.9 }}
                className="w-80 sm:w-96 h-[450px] glass-panel rounded-2xl border border-luxury-border shadow-2xl flex flex-col mb-4 overflow-hidden"
              >
                {/* Header */}
                <div className="p-4 border-b border-luxury-border flex justify-between items-center bg-luxury-black/60">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-gold-500/10 rounded-lg border border-gold-500/30">
                      <Bot className="w-4 h-4 text-gold-400" />
                    </div>
                    <div>
                      <h4 className="text-xs uppercase tracking-wider font-semibold text-gold-400">ASISTENTE GANO EXCEL</h4>
                      <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span> En línea
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setIsThreadsViewOpen(true)}
                      className="p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                      title="Historial de Chats"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => setIsChatOpen(false)}
                      className="p-1.5 rounded-full border border-luxury-border hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Messages Body */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-zinc-950/20">
                  {/* Context Window Warning Banner */}
                  {(chatMessages.length > 12 || chatMessages.reduce((sum, m) => sum + m.content.length, 0) > 12000) && (
                    <div className="p-2.5 bg-amber-500/10 border border-amber-500/25 rounded-xl text-[10px] text-amber-400 leading-normal flex items-start gap-2 mb-2">
                      <span className="text-xs shrink-0">⚠️</span>
                      <p className="flex-1">
                        Esta conversación es muy larga. Te sugerimos abrir una nueva conversación desde el historial para evitar respuestas incompletas de la IA.
                      </p>
                    </div>
                  )}

                  {chatMessages.length === 0 && (
                    currentUser?.role === 'admin' ? (
                      <div className="p-4 bg-zinc-900/60 border border-gold-500/20 rounded-xl space-y-3 my-2 text-left">
                        <div className="flex items-center gap-2 border-b border-white/5 pb-2">
                          <Crown className="w-4 h-4 text-gold-400 animate-pulse" />
                          <h5 className="font-serif text-xs font-bold text-white uppercase tracking-wider">Panel de Control Inteligente</h5>
                        </div>
                        <p className="text-[11px] text-gold-300">
                          Bienvenido, **{currentUser.username}**. Soy tu Asistente de Operaciones de Reto de bienestar en 7 días. Tengo acceso a tu base de datos y puedo ayudarte con:
                        </p>
                        <div className="space-y-2 text-[10px] text-zinc-400 leading-normal">
                          <p>📊 **Consultar Finanzas**: Pregúntame sobre ingresos, egresos, saldo de caja, o comparativas.</p>
                          <p>👥 **Gestionar Prospectos**: Pregúntame sobre los nuevos prospectos registrados.</p>
                          <p>📦 **Inventario**: Consulta existencias de cafés, tés o suplementos, o edita precios.</p>
                          <p>🛍️ **Intereses**: Monitorea qué productos tienen agregados tus prospectos.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="h-full flex flex-col justify-center items-center text-center text-zinc-500 py-12">
                        <Bot className="w-8 h-8 text-zinc-700 mb-2 animate-bounce" />
                        <p className="text-xs font-semibold text-zinc-400">¡Hola! Soy tu Asistente Experto</p>
                        <p className="text-[10px] text-zinc-600 font-medium">Pregúntame sobre los productos Gano Excel, beneficios del Ganoderma o cómo unirte al equipo.</p>
                      </div>
                    )
                  )}

                  {chatMessages.map((msg, index) => (
                    <div
                      key={index}
                      className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-xs leading-relaxed ${msg.role === 'user'
                          ? 'bg-gold-600 text-black font-medium rounded-tr-none'
                          : 'bg-zinc-900 border border-luxury-border text-zinc-300 rounded-tl-none'
                          }`}
                      >
                        {msg.role === 'model' ? (
                          <MarkdownRenderer content={msg.content} />
                        ) : (
                          <div>{msg.content}</div>
                        )}
                        {msg.recommendedProductIds && msg.recommendedProductIds.length > 0 && (
                          <div className="mt-3 pt-3 border-t border-zinc-800 space-y-2">
                            <p className="text-[10px] uppercase tracking-wider text-gold-400 font-semibold mb-2">Recomendados para ti:</p>
                            <div className="space-y-2">
                              {msg.recommendedProductIds.map(id => {
                                const prod = products.find(p => p.id === id);
                                if (!prod) return null;
                                return (
                                  <div key={id} className="flex gap-2.5 p-2 bg-zinc-950/80 rounded-xl border border-white/5 items-center">
                                    <img
                                      src={prod.image}
                                      alt={prod.name}
                                      className="w-10 h-10 object-cover rounded-lg border border-white/5 shrink-0"
                                      onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300'; }}
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className="font-semibold text-[11px] text-white truncate">{prod.name}</h5>
                                      <span className="text-[10px] text-gold-500 font-semibold">{new Intl.NumberFormat('es-CO', { style: 'currency', currency: 'COP', maximumFractionDigits: 0 }).format(prod.price)}</span>
                                    </div>
                                    <button
                                      onClick={() => prod.stock > 0 && addToCart(prod)}
                                      disabled={prod.stock <= 0}
                                      className={`px-2.5 py-1 font-semibold rounded-lg text-[10px] transition-colors uppercase shrink-0 cursor-pointer ${prod.stock <= 0 ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed' : 'bg-white hover:bg-gold-500 text-luxury-black'}`}
                                    >
                                      {prod.stock <= 0 ? 'Agotado' : 'Añadir'}
                                    </button>
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  ))}

                  {isChatSending && (
                    <div className="flex justify-start">
                      <div className="bg-zinc-900 border border-luxury-border text-zinc-400 rounded-2xl rounded-tl-none px-4 py-2.5 text-xs flex items-center gap-2">
                        <Loader2 className="w-3.5 h-3.5 text-gold-400 animate-spin" />
                        <span>Analizando y procesando...</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Input Area */}
                <div className="p-3 border-t border-luxury-border bg-luxury-black/60">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleSendChatMessage();
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      placeholder="Escribe tu mensaje..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      disabled={isChatSending}
                      className="flex-1 px-3 py-2 bg-luxury-black border border-luxury-border rounded-xl text-xs focus:outline-none focus:border-gold-500 text-white"
                    />
                    <button
                      type="submit"
                      disabled={isChatSending || !chatInput.trim()}
                      className="px-3 py-2 bg-gold-600 hover:bg-gold-500 disabled:bg-zinc-800 text-black font-semibold rounded-xl text-xs transition-colors cursor-pointer"
                    >
                      Enviar
                    </button>
                  </form>
                </div>
              </motion.div>
            )
          )}
        </AnimatePresence>

        {/* Floating Trigger Button */}
        {currentUser && (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              if (ENABLE_AI) {
                setIsChatOpen(prev => !prev);
              } else {
                alert('Asistente de Perfumes (IA): Próximamente.');
              }
            }}
            className={`p-4 rounded-full shadow-2xl border transition-all ${ENABLE_AI
                ? 'bg-gold-600 hover:bg-gold-500 text-black border-gold-500/30 cursor-pointer shadow-gold-500/20'
                : 'bg-zinc-800 text-zinc-500 border-zinc-700/30 cursor-not-allowed'
              }`}
            title={ENABLE_AI ? "Asistente de Perfumes" : "Asistente de Perfumes (Próximamente)"}
          >
            <Bot className="w-6 h-6" />
          </motion.button>
        )}
      </div>

      {/* PROMO BANNER COUNTDOWN MODAL */}
      <PromoBannerCountdown
        isPromoBannerOpen={isPromoBannerOpen}
        setIsPromoBannerOpen={setIsPromoBannerOpen}
        promotionsList={promotionsList}
      />

      {/* GALLERY LIGHTBOX 3D MODAL */}
      <Lightbox3DGallery
        activeLightboxImage={activeLightboxImage}
        setActiveLightboxImage={setActiveLightboxImage}
      />

      {/* ROCKSTAR GAMES STYLE TRAILER MODAL */}
      <GtaTrailerModal
        isOpen={isTrailerOpen}
        initialTrailerId={activeTrailerIdx}
        onClose={() => setIsTrailerOpen(false)}
      />

      {/* ROCKSTAR GAMES STYLE STICKY BOTTOM ACTION BAR (Desactivada temporalmente) */}
      {/* <GtaStickyBottomBar ... /> */}
    </div>
  </SmoothScroll>
    </MotionProvider>
  );
}

export default App;

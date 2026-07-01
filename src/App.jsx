import React, { useState, useEffect, useRef } from 'react';
import { 
  Hammer, Speaker, Mic, Truck, Shirt, ChevronRight, X, Menu, 
  ArrowRight, Activity, Bell, Users, BarChart3, Globe, MapPin, 
  TrendingUp, Sparkles, Database, Lock, Upload, Image as ImageIcon,
  Play, Zap, Shield, Target, Heart, Award, Calendar, Send, CheckCircle2,
  Instagram, Linkedin, Lightbulb, Building2, Settings,
  Mail, Phone, Ticket, Wifi, Cloud, Camera, TreePine, Moon, Sun, 
  Music, ScanFace, CreditCard, ShieldCheck
} from 'lucide-react';

// ==========================================
// 1. DATA & CONTENT CONFIGURATION
// ==========================================
const SITE_DATA = {
  heroBackground: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80",
};

const PORTFOLIO_PROJECTS = [
  {
    id: 1, title: 'SoundWave Music Festival', client: 'SoundWave Productions', category: 'Festival',
    location: 'Piedmont Park, Atlanta', date: 'June 2025', attendees: '50,000+',
    description: 'A three-day music festival featuring 50+ artists across four stages. We handled complete production including custom stage design, stadium-grade audio systems, LED video walls, artist hospitality, and full logistics coordination.',
    services: ['Custom Stage Design', 'Audio/Visual Production', 'Logistics & Transportation', 'Artist Hospitality'],
    image: 'https://images.unsplash.com/photo-1619229725920-ac8b63b0631a?auto=format&fit=crop&q=80',
    stats: [{ label: 'Stages', value: '4' }, { label: 'Artists', value: '50+' }, { label: 'Days', value: '3' }]
  },
  {
    id: 2, title: 'TechCorp Product Launch', client: 'TechCorp Industries', category: 'Corporate',
    location: 'Georgia World Congress Center', date: 'March 2025', attendees: '2,500',
    description: 'An immersive product launch event featuring interactive brand activations, holographic displays, and a custom-fabricated centerpiece installation. We designed and built everything in-house.',
    services: ['Custom Fabrication', 'Brand Activation Design', 'Audio/Visual Production', 'Merchandise & Swag'],
    image: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&q=80',
    stats: [{ label: 'Sq. Ft.', value: '15,000' }, { label: 'Installations', value: '8' }, { label: 'Swag Items', value: '5,000' }]
  },
  {
    id: 3, title: 'Elegant Estate Wedding', client: 'Private Client', category: 'Wedding',
    location: 'Atlanta Botanical Garden', date: 'May 2025', attendees: '300',
    description: 'A luxurious garden wedding featuring custom floral installations, ambient lighting design, and seamless audio for ceremony and reception. Our team handled everything from concept to cleanup.',
    services: ['Lighting Design', 'Audio Production', 'Custom Installations', 'Logistics'],
    image: 'https://images.unsplash.com/photo-1780337092331-6580fd9ccb47?auto=format&fit=crop&q=80',
    stats: [{ label: 'Hours', value: '12' }, { label: 'Lights', value: '200+' }, { label: 'Crew', value: '15' }]
  },
  {
    id: 4, title: 'National Trade Show Booth', client: 'BrandX Solutions', category: 'Trade Show',
    location: 'AmericasMart Atlanta', date: 'April 2025', attendees: '10,000',
    description: 'A 40x40 custom trade show booth featuring CNC-fabricated displays, integrated LED screens, and branded merchandise. Designed for maximum engagement and lead generation.',
    services: ['Custom Fabrication', 'Booth Design', 'Audio/Visual', 'Merchandise'],
    image: 'https://images.unsplash.com/photo-1773405286291-d470befc09d6?auto=format&fit=crop&q=80',
    stats: [{ label: 'Booth Size', value: '40x40' }, { label: 'Screens', value: '6' }, { label: 'Leads', value: '800+' }]
  },
  {
    id: 5, title: 'Immersive Brand Activation', client: 'Lifestyle Brand Co.', category: 'Activation',
    location: 'Ponce City Market', date: 'February 2025', attendees: '5,000',
    description: 'A pop-up experiential activation featuring Instagram-worthy installations, interactive touchpoints, and custom merchandise. Drove massive social engagement and brand awareness.',
    services: ['Experiential Design', 'Custom Fabrication', 'Merchandise', 'Social Integration'],
    image: 'https://images.unsplash.com/photo-1759753921036-00e380fe34db?auto=format&fit=crop&q=80',
    stats: [{ label: 'Days Active', value: '7' }, { label: 'Social Reach', value: '2M+' }, { label: 'Engagement', value: '85%' }]
  }
];

const TEAM_MEMBERS = [
  { name: 'Alex Rivera', role: 'Founder & CEO', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop' },
  { name: 'Jordan Chen', role: 'Head of Fabrication', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop' },
  { name: 'Sam Martinez', role: 'Audio/Visual Director', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop' },
  { name: 'Taylor Brooks', role: 'Creative Director', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop' },
];

// ==========================================
// 2. HELPER COMPONENTS & HOOKS
// ==========================================
function useIntersectionObserver() {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const targetRef = useRef(null);
  
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsIntersecting(true);
        observer.unobserve(entry.target); 
      }
    }, { threshold: 0.15 }); 
    
    if (targetRef.current) observer.observe(targetRef.current);
    return () => observer.disconnect();
  }, []); 

  return [targetRef, isIntersecting];
}

function Reveal({ children, delay = 0, className = "", direction = "up" }) {
  const [ref, isIntersecting] = useIntersectionObserver();
  const getTransform = () => {
    if (isIntersecting) return 'translate-y-0 translate-x-0 scale-100';
    switch (direction) {
      case 'up': return 'translate-y-12';
      case 'down': return '-translate-y-12';
      case 'left': return 'translate-x-12';
      case 'right': return '-translate-x-12';
      case 'zoom': return 'scale-95';
      default: return 'translate-y-12';
    }
  };
  return (
    <div 
      ref={ref} 
      style={{ transitionDelay: `${delay}ms` }} 
      className={`transition-all duration-1000 ease-out ${isIntersecting ? 'opacity-100' : 'opacity-0'} ${getTransform()} ${className}`}
    >
      {children}
    </div>
  );
}

// Logo Component
const QuitterLogo = () => (
  <div className="flex flex-col relative group cursor-pointer">
    <div className="flex items-center group-hover:scale-105 transition-all duration-300">
      <div className="bg-white flex items-center pl-2 pr-2.5 py-1 rounded shadow-md h-8 md:h-10 relative z-10 group-hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300">
        <img 
          src="/solo-q-logo.png" 
          alt="Q" 
          className="h-5 md:h-7 w-auto object-contain drop-shadow-sm mr-1" 
          onError={(e) => { 
            e.target.onerror = null; 
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='40' fill='black'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='central' text-anchor='middle' font-size='50' font-family='sans-serif' font-weight='900' fill='%23ff0033'%3EQ%3C/text%3E%3C/svg%3E"; 
          }}
        />
        <span className="text-black text-[1.4rem] md:text-[1.85rem] font-black tracking-tighter uppercase leading-none mt-0.5">UITTER</span>
      </div>
      <span className="text-[1.4rem] md:text-[1.85rem] font-black tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 group-hover:from-blue-300 group-hover:via-purple-400 group-hover:to-pink-400 transition-all duration-300 ml-1.5 mt-0.5 relative z-10">
        Creative
      </span>
    </div>
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@700&display=swap');
      @keyframes handwritingReveal {
        0% { clip-path: inset(-20px 100% -20px -20px); opacity: 0; }
        10% { opacity: 1; }
        100% { clip-path: inset(-20px -20px -20px -20px); opacity: 1; }
      }
    `}</style>
    <span 
      className="absolute -bottom-5 md:-bottom-6 left-[15%] md:left-[20%] text-xl md:text-2xl text-fuchsia-500 lowercase tracking-normal pointer-events-none z-30 whitespace-nowrap drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
      style={{ fontFamily: '"Caveat", cursive', animation: 'handwritingReveal 2s cubic-bezier(0.4, 0, 0.2, 1) 0.5s forwards', opacity: 0, transform: 'rotate(-4deg)' }}
    >
      the anti-agency
    </span>
  </div>
);

// 3D Holographic Card Component for the Pitch Deck
const HolographicSmartPass = () => {
  const cardRef = useRef(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current.getBoundingClientRect();
    const x = e.clientX - card.left - card.width / 2;
    const y = e.clientY - card.top - card.height / 2;
    setRotation({ x: -(y / card.height) * 25, y: (x / card.width) * 25 });
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setRotation({ x: 0, y: 0 }); }}
      className="w-full aspect-[1.6/1] max-w-lg mx-auto perspective-[1500px] cursor-crosshair"
    >
      <div 
        style={{ 
          transform: isHovered ? `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)` : 'rotateX(0) rotateY(0)',
          transition: isHovered ? 'none' : 'transform 0.5s ease-out'
        }}
        className="w-full h-full relative rounded-2xl border border-zinc-700 bg-gradient-to-br from-zinc-900 to-black shadow-2xl transform-style-3d overflow-hidden group"
      >
        {/* Holographic Sheen Layer */}
        <div className="absolute inset-0 bg-gradient-to-tr from-fuchsia-500/20 via-blue-500/10 to-transparent mix-blend-screen opacity-0 group-hover:opacity-100 transition-opacity duration-300" style={{ transform: 'translateZ(1px)' }}></div>
        
        {/* Card Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between" style={{ transform: 'translateZ(30px)' }}>
          <div className="flex justify-between items-start">
             <div className="flex items-center gap-2">
               <ShieldCheck className="text-emerald-400" />
               <span className="text-zinc-300 font-bold uppercase tracking-widest text-xs">RFID Enabled</span>
             </div>
             <Wifi className="text-zinc-600 animate-pulse" />
          </div>
          
          <div className="text-center">
            <h3 className="text-3xl font-black uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-md">
              QUITTERFEST '26
            </h3>
            <p className="text-zinc-500 text-xs font-mono mt-1">LTV-SYNC-NODE-992</p>
          </div>

          <div className="flex justify-between items-end">
            <div>
              <p className="text-[9px] uppercase tracking-widest text-zinc-600 mb-1">Access Level</p>
              <p className="font-bold text-white uppercase text-sm">Priority Alumni</p>
            </div>
            <div className="bg-white/10 p-2 rounded-md border border-white/20">
               <ScanFace className="text-fuchsia-400" size={20} />
            </div>
          </div>
        </div>

        {/* Shine effect that follows mouse */}
        <div 
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${isHovered ? (rotation.y + 20) * 2.5 : 50}% ${isHovered ? (rotation.x + 20) * 2.5 : 50}%, rgba(255,255,255,0.15) 0%, transparent 60%)`,
            transform: 'translateZ(40px)'
          }}
        />
      </div>
    </div>
  );
};


// ==========================================
// 3. FEATURE: INTERACTIVE MERCH STUDIO
// ==========================================
function MerchStudioModal({ onClose, logTelemetry }) {
  const [designFile, setDesignFile] = useState(null);
  const [product, setProduct] = useState('bc3001');
  const [color, setColor] = useState('black');
  const [location, setLocation] = useState('center');
  const [scale, setScale] = useState(80);
  
  const CATALOG = {
    bc3001: {
      name: "BELLA+CANVAS 3001 (UNISEX TEE)", category: "BEST SELLERS", price: "FROM $8.90*",
      locations: {
        "center": { name: "Center Chest", placement: "top-[32%] left-1/2 -translate-x-1/2 w-1/3 aspect-square" },
        "left-chest": { name: "Left Chest", placement: "top-[28%] left-[66%] -translate-x-1/2 w-[14%] aspect-square" },
      },
      colors: {
        black: { img: "https://cdn.ssactivewear.com/Images/Color/34669_f_fl.jpg", hex: "#111111" },
        white: { img: "https://cdn.ssactivewear.com/Images/Color/17130_f_fl.jpg", hex: "#ffffff" },
        red: { img: "https://cdn.ssactivewear.com/Images/Color/31065_f_fl.jpg", hex: "#ef4444" },
      }
    },
    itc4500: {
      name: "INDEPENDENT SS4500 HOODIE", category: "SWEATSHIRTS", price: "FROM $18.50*",
      locations: {
        "center": { name: "Center Chest", placement: "top-[35%] left-1/2 -translate-x-1/2 w-[35%] aspect-square" },
        "left-chest": { name: "Left Chest", placement: "top-[32%] left-[64%] -translate-x-1/2 w-[12%] aspect-square" },
      },
      colors: {
        black: { img: "https://cdn.ssactivewear.com/Images/Color/29881_f_fl.jpg", hex: "#111111" },
        heather: { img: "https://cdn.ssactivewear.com/Images/Color/32135_f_fl.jpg", hex: "#9ca3af" },
      }
    }
  };

  const currentLocData = CATALOG[product].locations[location];

  const handleFileUpload = (e) => {
    if (e.target.files && e.target.files[0]) {
      setDesignFile(URL.createObjectURL(e.target.files[0]));
      logTelemetry("Visitor uploaded custom artwork in Merch Studio.");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] flex items-center justify-center p-4 md:p-10 fade-in-view">
      <div className="bg-zinc-900 border border-zinc-800 w-full max-w-[1200px] h-full max-h-[800px] rounded-2xl shadow-[0_0_50px_rgba(236,72,153,0.15)] flex flex-col overflow-hidden relative">
        <div className="flex justify-between items-center p-6 border-b border-zinc-800 bg-zinc-950/50">
          <div>
            <h3 className="text-xl md:text-2xl font-black uppercase tracking-widest text-white flex items-center gap-2">
              <Sparkles className="text-fuchsia-500" size={24} /> Interactive Merch Studio
            </h3>
            <p className="text-zinc-400 text-xs font-bold uppercase tracking-wider mt-1">Upload artwork and map coordinates to visualize premium drops</p>
          </div>
          <button onClick={onClose} className="text-zinc-500 hover:text-white transition-colors bg-zinc-800 hover:bg-zinc-700 p-2 rounded-full">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
          <div className="w-full lg:w-[400px] border-r border-zinc-800 bg-zinc-950 p-6 flex flex-col gap-6 overflow-y-auto">
            <div>
              <label className="text-xs font-black uppercase tracking-widest text-zinc-500 block mb-3">1. Upload Artwork</label>
              <div className="relative border-2 border-dashed border-zinc-700 hover:border-fuchsia-500 transition-colors rounded-xl p-4 text-center cursor-pointer bg-zinc-900 group">
                <input type="file" accept="image/*" onChange={handleFileUpload} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10" />
                {designFile ? (
                  <div className="flex items-center justify-center gap-3">
                    <ImageIcon className="text-fuchsia-500" size={24} />
                    <div className="text-left">
                      <span className="text-white text-sm font-bold block leading-tight">Artwork Loaded</span>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center">
                    <Upload className="text-zinc-500 group-hover:text-fuchsia-500 transition-colors mb-2" size={24} />
                    <span className="text-zinc-300 text-sm font-bold uppercase tracking-wide">Select PNG/JPG</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="text-xs font-black uppercase tracking-widest text-zinc-500 block mb-3">2. Shop Blanks</label>
              <div className="grid grid-cols-2 gap-3">
                {Object.keys(CATALOG).map((prodKey) => (
                  <button 
                    key={prodKey}
                    onClick={() => {
                      setProduct(prodKey);
                      setColor(Object.keys(CATALOG[prodKey].colors)[0]);
                      setLocation(Object.keys(CATALOG[prodKey].locations)[0]);
                      logTelemetry(`Switched product to ${CATALOG[prodKey].name}`);
                    }} 
                    className={`flex flex-col bg-white rounded overflow-hidden text-left transition-all ${product === prodKey ? 'ring-2 ring-fuchsia-500 scale-[1.02]' : 'hover:opacity-90'}`}
                  >
                    <div className="w-full aspect-square bg-zinc-200 relative flex items-center justify-center">
                       <img src={Object.values(CATALOG[prodKey].colors)[0].img} alt="blank" className="w-full h-full object-cover mix-blend-multiply" />
                    </div>
                    <div className="p-2 border-t border-zinc-200">
                      <span className="text-black font-black uppercase text-[10px] leading-tight block">{CATALOG[prodKey].name}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 bg-zinc-900 relative flex flex-col p-6 overflow-y-auto">
            <div className="flex flex-wrap gap-6 mb-6 bg-zinc-950 p-4 rounded-xl border border-zinc-800">
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block mb-2">3. Color</label>
                <div className="flex gap-2">
                  {Object.entries(CATALOG[product].colors).map(([colorKey, colorData]) => (
                    <button 
                      key={colorKey} onClick={() => setColor(colorKey)} 
                      className={`w-8 h-8 rounded-full border-2 transition-all ${color === colorKey ? 'border-fuchsia-500 scale-110' : 'border-zinc-700'}`} 
                      style={{ backgroundColor: colorData.hex }} 
                    />
                  ))}
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 block mb-2">4. Zone</label>
                <div className="flex gap-2">
                  {Object.keys(CATALOG[product].locations).map(locKey => (
                    <button 
                      key={locKey} onClick={() => setLocation(locKey)}
                      className={`px-3 py-1.5 rounded border text-[10px] font-bold uppercase tracking-widest ${location === locKey ? 'border-fuchsia-500 bg-fuchsia-500/10 text-white' : 'border-zinc-800 text-zinc-400'}`}
                    >
                      {CATALOG[product].locations[locKey].name}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 min-w-[150px]">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 flex justify-between mb-2">
                  <span>5. Scale</span><span className="text-fuchsia-400">{scale}%</span>
                </label>
                <input type="range" min="20" max="100" value={scale} onChange={(e) => setScale(e.target.value)} className="w-full accent-fuchsia-500 h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer" />
              </div>
            </div>

            <div className="flex-1 bg-zinc-950 rounded-xl overflow-hidden shadow-inner border border-zinc-800 flex items-center justify-center relative min-h-[400px]">
              <div className="relative w-full max-w-sm aspect-[3/4]">
                <div className="absolute inset-0" style={{ backgroundColor: CATALOG[product].colors[color].hex }}></div>
                <img src={CATALOG[product].colors[color].img} className="absolute inset-0 w-full h-full object-cover mix-blend-multiply" alt="Preview" />
                <div className={`absolute ${currentLocData.placement} flex items-center justify-center border border-dashed border-white/20 hover:border-fuchsia-500/50`}>
                  {designFile ? (
                    <img src={designFile} style={{ width: `${scale}%`, height: `${scale}%` }} className="object-contain pointer-events-none drop-shadow-md" alt="Design" />
                  ) : (
                    <span className="text-white/50 text-[10px] font-bold uppercase text-center">{currentLocData.name}</span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 4. FEATURE: COMMAND CENTER (CRM)
// ==========================================
function QuitterCommandCenter({ crmDatabase, telemetryLogs, onTriggerNotify, onClose }) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleAuth = (e) => {
    e.preventDefault();
    if (passcode === '2724') {
      setIsAuthenticated(true);
      onTriggerNotify({ title: "SYSTEM UNLOCKED", body: "Authorized access granted.", type: 'system' });
    } else setPasscode('');
  };

  if (!isAuthenticated) {
    return (
      <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-[100] flex items-center justify-center p-6 fade-in-view">
        <div className="bg-zinc-900 border border-zinc-800 p-10 rounded-xl max-w-sm w-full shadow-[0_0_50px_rgba(168,85,247,0.15)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"></div>
          <Lock size={32} className="text-zinc-500 mb-6 mx-auto" />
          <h3 className="text-center font-black uppercase tracking-widest text-zinc-300 mb-8">Restricted Access</h3>
          <form onSubmit={handleAuth}>
            <input type="password" maxLength={4} value={passcode} onChange={e => setPasscode(e.target.value.replace(/\D/g, ''))} className="w-full bg-black border border-zinc-800 p-4 text-center text-3xl tracking-[1em] text-white focus:outline-none focus:border-fuchsia-500 rounded font-mono" placeholder="••••" autoFocus />
            <button type="submit" className="w-full mt-6 bg-white text-black font-bold uppercase tracking-widest py-4 hover:bg-zinc-200">Access System</button>
            <button type="button" onClick={onClose} className="w-full mt-4 text-xs font-bold uppercase text-zinc-500 hover:text-white">Cancel</button>
          </form>
        </div>
      </div>
    );
  }

  const pipelineValue = crmDatabase.reduce((total, lead) => {
    let amt = 25000;
    if (lead.budget.includes('50k')) amt = 75000;
    if (lead.budget.includes('100k')) amt = 175000;
    if (lead.budget.includes('500k')) amt = 500000;
    return total + amt;
  }, 0); 

  return (
    <div className="fixed inset-0 bg-zinc-950/95 backdrop-blur-xl z-50 text-white flex flex-col fade-in-view">
      <div className="border-b border-zinc-800 bg-zinc-900/60 p-6 flex justify-between items-center">
        <div>
          <h2 className="text-xl font-black uppercase flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse"></div>
            Control Center <span className="text-xs bg-purple-900/60 text-fuchsia-300 px-2 rounded-full">LIVE</span>
          </h2>
        </div>
        <button onClick={onClose} className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-xs font-bold uppercase flex items-center gap-1">
          <X size={14} /> Exit
        </button>
      </div>

      <div className="flex-1 flex overflow-hidden">
        <div className="w-64 border-r border-zinc-800 bg-zinc-950/50 p-4 space-y-2">
          <button onClick={() => setActiveTab('dashboard')} className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase flex items-center gap-3 ${activeTab === 'dashboard' ? 'bg-purple-900/40 border-l-4 border-fuchsia-500' : 'text-zinc-500 hover:bg-zinc-900'}`}><BarChart3 size={16} /> Analytics</button>
          <button onClick={() => setActiveTab('crm')} className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase flex items-center gap-3 ${activeTab === 'crm' ? 'bg-purple-900/40 border-l-4 border-fuchsia-500' : 'text-zinc-500 hover:bg-zinc-900'}`}><Database size={16} /> CRM ({crmDatabase.length})</button>
          <button onClick={() => setActiveTab('telemetry')} className={`w-full text-left px-4 py-3 rounded-lg text-xs font-bold uppercase flex items-center gap-3 ${activeTab === 'telemetry' ? 'bg-purple-900/40 border-l-4 border-fuchsia-500' : 'text-zinc-500 hover:bg-zinc-900'}`}><Activity size={16} /> Live Stream</button>
        </div>

        <div className="flex-1 p-8 overflow-y-auto bg-zinc-950/30">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-xl"><Globe className="text-blue-400 mb-2" size={24} /><span className="text-zinc-500 text-[10px] uppercase font-bold">Total Telemetry Hits</span><h3 className="text-3xl font-black mt-1 font-mono">{telemetryLogs.length}</h3></div>
              <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-xl"><Users className="text-purple-400 mb-2" size={24} /><span className="text-zinc-500 text-[10px] uppercase font-bold">CRM Leads Captured</span><h3 className="text-3xl font-black mt-1 font-mono">{crmDatabase.length}</h3></div>
              <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-xl"><TrendingUp className="text-emerald-400 mb-2" size={24} /><span className="text-zinc-500 text-[10px] uppercase font-bold">Pipeline Deal Value</span><h3 className="text-3xl font-black mt-1 font-mono text-emerald-400">${pipelineValue.toLocaleString()}</h3></div>
            </div>
          )}

          {activeTab === 'crm' && (
            <div className="bg-zinc-900/60 border border-zinc-800 rounded-xl overflow-hidden shadow-xl">
              <table className="w-full text-left text-xs">
                <thead><tr className="border-b border-zinc-800 text-zinc-500 uppercase bg-zinc-900/40"><th className="p-4">Contact</th><th className="p-4">Company</th><th className="p-4">Category</th><th className="p-4">Budget</th></tr></thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {crmDatabase.length === 0 ? <tr><td colSpan="4" className="p-8 text-center text-zinc-500">No leads captured yet.</td></tr> : crmDatabase.map((contact, i) => (
                    <tr key={i} className="hover:bg-zinc-900/30"><td className="p-4 font-bold text-white">{contact.name}</td><td className="p-4 text-zinc-300">{contact.company}</td><td className="p-4"><span className="px-2 py-1 bg-zinc-950 border border-zinc-800 text-[10px] text-fuchsia-400 rounded-full">{contact.category}</span></td><td className="p-4 font-mono text-emerald-400">{contact.budget}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'telemetry' && (
            <div className="bg-zinc-900/60 border border-zinc-800 p-6 rounded-xl">
              <h4 className="font-bold text-sm uppercase mb-4 flex items-center gap-2"><Activity className="text-pink-500" size={16} /> Live Telemetry</h4>
              <div className="space-y-3 font-mono text-[11px]">
                {telemetryLogs.map((log) => (
                  <div key={log.id} className="flex justify-between border-b border-zinc-900 pb-2"><span className="text-zinc-300 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-fuchsia-500"></span>{log.text}</span><span className="text-zinc-600">{log.time}</span></div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// ==========================================
// 5. PAGE VIEWS
// ==========================================

const HomeView = ({ navigate, setShowMerchTool, logTelemetry }) => {
  const [strikeLoaded, setStrikeLoaded] = useState(false);
  useEffect(() => { setTimeout(() => setStrikeLoaded(true), 1500); }, []);

  const services = [
    { icon: Hammer, title: 'Custom Fabrication', desc: 'CNC precision builds and bespoke staging solutions', color: 'from-blue-500 to-cyan-500' },
    { icon: Speaker, title: 'Audio/Visual', desc: 'Stadium-grade line arrays and LED wall systems', color: 'from-purple-500 to-pink-500' },
    { icon: Truck, title: 'Logistics', desc: 'Fleet ownership means zero third-party delays', color: 'from-orange-500 to-red-500' },
    { icon: Shirt, title: 'Merchandise', desc: 'Bulk printing and premium swag at scale', color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="fade-in-view">
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-cover bg-center opacity-40 scale-105" style={{ backgroundImage: `url(${SITE_DATA.heroBackground})` }} />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-zinc-950" />
        </div>
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-12">
          <Reveal>
            <span className="inline-block text-sm md:text-base font-bold uppercase tracking-[0.3em] text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">
              The Anti-Agency
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter uppercase leading-[1] mb-6">
              <span className="block text-white">Quit The</span>
              <span className="relative inline-block mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-zinc-400 to-zinc-600">Ordinary.</span>
                <span className="absolute left-0 top-1/2 h-2 md:h-3 bg-[#ff0033] transition-all duration-700 ease-out origin-left rounded-full shadow-[0_0_15px_rgba(255,0,51,0.8)]" style={{ width: strikeLoaded ? '100%' : '0%', transform: 'translateY(-50%)' }}></span>
              </span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg md:text-xl text-zinc-300 max-w-3xl mx-auto mb-10 font-medium leading-relaxed">
              Atlanta’s only 100% vertically integrated event production house. No third-party markups. No fragmented logistics. We own the supply chain, so your brand can own the room.
            </p>
          </Reveal>
          <Reveal delay={400}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button onClick={() => navigate('contact')} className="group px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold uppercase tracking-wider text-sm hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all flex items-center gap-2">
                Start Your Project <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button onClick={() => navigate('quitterfest')} className="group px-8 py-4 border-2 border-fuchsia-500 bg-fuchsia-500/10 text-white font-bold uppercase tracking-wider text-sm hover:bg-fuchsia-500 hover:text-white transition-all flex items-center gap-2">
                <Music className="w-5 h-5" /> View QuitterFest '26
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* The Problem */}
      <section className="py-24 px-6 bg-gradient-to-b from-zinc-950 to-black">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-6">The Industry is <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-orange-500">Broken</span></h2>
            <div className="w-20 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 mx-auto" />
          </Reveal>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <Reveal direction="right" className="space-y-6">
              <p className="text-lg text-zinc-300 leading-relaxed">Standard experiential agencies are just middlemen. They pitch you a beautiful 3D render, then immediately outsource the fabrication, rent the A/V gear, and cross-hire the logistics.</p>
              <p className="text-lg text-zinc-300 leading-relaxed">They mark up every single line item along the way. And when things go wrong on site? They blame the vendors.</p>
              <div className="p-6 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-purple-500/30">
                <p className="text-xl font-bold text-white">Quitter is the Anti-Agency. We don't rent. We build and create.</p>
              </div>
              <p className="text-lg text-zinc-300 leading-relaxed">From custom design, CNC fabrication and bulk merchandising to stadium-grade line arrays and premium venue acquisitions, we own the entire infrastructure. One team. One roof. Total execution control.</p>
            </Reveal>
            <Reveal direction="left" className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden border border-zinc-800">
                <img src="https://images.unsplash.com/photo-1510511233900-1982d92bd835?auto=format&fit=crop&q=80" alt="Event Production" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-blue-600 to-purple-600 p-8 max-w-xs shadow-2xl">
                <Sparkles className="w-12 h-12 text-white mb-4" />
                <p className="text-white font-bold text-lg">100% control means 0% excuses</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Arsenal / Services */}
      <section className="py-24 px-6 bg-black">
        <div className="max-w-7xl mx-auto">
          <Reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Our Arsenal</h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto">Four core divisions. One unified mission. Total vertical integration.</p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {services.map((svc, i) => (
              <Reveal key={i} delay={i * 100}>
                <div className="group bg-zinc-900 border border-zinc-800 p-8 hover:border-white/20 transition-all duration-300 h-full flex flex-col relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${svc.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                  <svc.icon className="w-12 h-12 mb-6 text-white" />
                  <h3 className="text-2xl font-black uppercase mb-3 flex-1">{svc.title}</h3>
                  <p className="text-zinc-400 mb-6">{svc.desc}</p>
                  <button onClick={() => navigate('services')} className="text-left text-sm font-bold uppercase tracking-wider text-white group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 transition-all flex items-center gap-2 w-max">
                    Learn More <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
          
          <Reveal delay={400}>
            <div className="w-full relative h-[300px] overflow-hidden bg-zinc-900 border border-fuchsia-500/40 shadow-[0_0_30px_rgba(236,72,153,0.1)] transition-all hover:border-fuchsia-500 cursor-pointer rounded-xl" onClick={() => { setShowMerchTool(true); logTelemetry("Launched Interactive Merch Studio from Home."); }}>
              <div className="absolute top-4 left-4 z-40 bg-gradient-to-r from-fuchsia-600 to-pink-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full animate-pulse flex items-center gap-1.5"><Sparkles size={12} /> Interactive Tool</div>
              <img src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80" alt="Merch" className="absolute inset-0 w-full h-full object-cover opacity-40 hover:opacity-20 transition-all duration-500 hover:scale-105" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6 pointer-events-none">
                <Shirt className="text-fuchsia-500 mb-4 drop-shadow-md" size={48} />
                <h4 className="text-3xl font-black uppercase tracking-tight mb-2 text-white drop-shadow-md">Launch Merch Studio</h4>
                <p className="text-zinc-200 max-w-md font-medium">Design custom tour merchandise visually with our interactive rendering engine.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Stats */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { n: '100%', l: 'Vertically Integrated' }, { n: '0', l: 'Third-Party Markups' },
            { n: '24/7', l: 'Production Support' }, { n: '1000+', l: 'Events Delivered' }
          ].map((stat, i) => (
            <Reveal key={i} delay={i * 100} className="text-center">
              <div className="text-5xl md:text-7xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4">{stat.n}</div>
              <div className="text-sm font-bold uppercase tracking-wider text-zinc-500">{stat.l}</div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

// ==========================================
// NEW FEATURE: QUITTERFEST 2026 PITCH DECK
// ==========================================
const QuitterFestView = ({ navigate, logTelemetry }) => {
  const [festivalMode, setFestivalMode] = useState('day');
  const [activeDataStep, setActiveDataStep] = useState(1);
  const [revenueValue, setRevenueValue] = useState(0); // 0 = Traditional, 100 = Quitter Wellness Model

  useEffect(() => {
    logTelemetry("Viewed QuitterFest 2026 Concept Pitch.");
  }, []);

  // Auto-cycle through the data ecosystem steps for an impressive animated effect
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveDataStep((prev) => (prev % 3) + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fade-in-view bg-black">
      
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden border-b border-zinc-800 transition-colors duration-1000" style={{ backgroundColor: festivalMode === 'day' ? '#111827' : '#000000' }}>
        <div className="absolute inset-0 z-0">
          <img 
            src={festivalMode === 'day' ? "https://images.unsplash.com/photo-1555529733-0e670560f4e1?auto=format&fit=crop&q=80" : "https://images.unsplash.com/photo-1540039155733-d7696c66436a?auto=format&fit=crop&q=80"}
            alt="Festival Crowd" 
            className="w-full h-full object-cover opacity-40 scale-105 transition-all duration-1000" 
          />
          <div className={`absolute inset-0 transition-colors duration-1000 ${festivalMode === 'day' ? 'bg-gradient-to-b from-orange-900/40 via-black/40 to-zinc-950' : 'bg-gradient-to-b from-purple-950/60 via-black/80 to-black'}`} />
        </div>
        
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-20">
          <Reveal direction="zoom">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-fuchsia-500/50 bg-fuchsia-500/10 text-fuchsia-400 text-xs font-bold uppercase tracking-widest mb-6 shadow-[0_0_15px_rgba(217,70,239,0.3)]">
              <Sparkles size={14} /> Concept Showcase
            </span>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter uppercase leading-[0.9] text-white mb-6 drop-shadow-2xl">
              QUITTER<br/>FEST <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-orange-500">2026</span>
            </h1>
            <p className="text-2xl md:text-4xl text-zinc-300 font-bold tracking-tight italic" style={{ fontFamily: '"Caveat", cursive' }}>
              Be a Quitter!
            </p>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE Dual State Production */}
      <section className="py-32 px-6 border-b border-zinc-900 transition-colors duration-1000 relative overflow-hidden" style={{ backgroundColor: festivalMode === 'day' ? '#18181b' : '#09090b' }}>
        {/* Animated background elements based on mode */}
        {festivalMode === 'night' && <div className="absolute top-20 right-20 w-96 h-96 bg-purple-600/20 blur-[120px] rounded-full pointer-events-none animate-pulse"></div>}
        {festivalMode === 'day' && <div className="absolute top-20 left-20 w-96 h-96 bg-orange-500/10 blur-[100px] rounded-full pointer-events-none"></div>}

        <div className="max-w-7xl mx-auto relative z-10">
          <Reveal className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-6 text-white">Dual-State Production</h2>
            <p className="text-xl text-zinc-400 max-w-3xl mx-auto mb-10">
              Sobriety doesn't mean sacrificing spectacle. Click below to experience our dynamic festival transformation.
            </p>

            {/* Interactive Toggle */}
            <div className="inline-flex items-center p-1.5 bg-black border border-zinc-800 rounded-full shadow-2xl">
              <button 
                onClick={() => { setFestivalMode('day'); logTelemetry("Toggled QuitterFest to Day Mode"); }}
                className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-500 ${festivalMode === 'day' ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.4)]' : 'text-zinc-500 hover:text-white'}`}
              >
                <Sun size={18} /> Mall-Core Day
              </button>
              <button 
                onClick={() => { setFestivalMode('night'); logTelemetry("Toggled QuitterFest to Night Mode"); }}
                className={`flex items-center gap-2 px-8 py-4 rounded-full text-sm font-black uppercase tracking-widest transition-all duration-500 ${festivalMode === 'night' ? 'bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)]' : 'text-zinc-500 hover:text-white'}`}
              >
                <Moon size={18} /> Dark Spectacle
              </button>
            </div>
          </Reveal>

          {/* Dynamic Content Display */}
          <div className="mt-16 bg-black border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl relative min-h-[600px] flex items-center">
            
            <div className={`absolute inset-0 transition-opacity duration-1000 flex flex-col md:flex-row ${festivalMode === 'day' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
              <div className="w-full md:w-1/2 h-64 md:h-full relative">
                <img src="https://images.unsplash.com/photo-1555529733-0e670560f4e1?auto=format&fit=crop&q=80" alt="Daytime" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-black md:bg-gradient-to-l md:from-black md:to-transparent opacity-80 md:opacity-100" />
              </div>
              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-black">
                <div className="flex items-center gap-3 text-orange-500 mb-6">
                  <Sun size={32} /> <span className="font-black tracking-widest uppercase">The Mall-Core Village</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase text-white mb-6 leading-tight">Breezy, Nostalgic <br/>Paradise.</h3>
                <p className="text-zinc-400 text-lg leading-relaxed border-l-2 border-orange-500/50 pl-6">
                  Custom-fabricated merch tables built to look like classic mall storefronts (Hot Topic, Gadzooks). A care-free exploration featuring skate ramps and iconic local food courts.
                </p>
              </div>
            </div>

            <div className={`absolute inset-0 transition-opacity duration-1000 flex flex-col md:flex-row ${festivalMode === 'night' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}`}>
              <div className="w-full md:w-1/2 p-10 md:p-16 flex flex-col justify-center bg-black">
                <div className="flex items-center gap-3 text-fuchsia-500 mb-6">
                  <Moon size={32} /> <span className="font-black tracking-widest uppercase">The Evening Spectacle</span>
                </div>
                <h3 className="text-3xl md:text-5xl font-black uppercase text-white mb-6 leading-tight">High-Tech <br/>Halloween.</h3>
                <p className="text-zinc-400 text-lg leading-relaxed border-l-2 border-fuchsia-500/50 pl-6">
                  A jaw-dropping transition into a massive evening aesthetic. Rigged with stadium-grade intelligent lighting, immersive scenic fabrication, and monumental scale to capture a highly engaged, clear-headed audience.
                </p>
              </div>
              <div className="w-full md:w-1/2 h-64 md:h-full relative">
                <img src="https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80" alt="Nighttime" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent md:bg-gradient-to-r md:from-black md:to-transparent opacity-80 md:opacity-100" />
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* The Problem & Vision */}
      <section className="py-24 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <Reveal className="mb-16">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-1 bg-red-500"></div>
              <h2 className="text-red-500 font-black uppercase tracking-widest text-sm">The Problem</h2>
            </div>
            <h3 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-8 max-w-4xl leading-tight text-white">
              Live music has a <br/><span className="text-zinc-600 line-through decoration-red-500 decoration-8">casualty</span> problem.
            </h3>
          </Reveal>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <Reveal direction="right" delay={200} className="space-y-8">
              <p className="text-xl text-zinc-300 leading-relaxed font-medium">
                For 23 million Americans in recovery, and millions more choosing a 'sober-curious' lifestyle, the modern music festival is a hostile environment.
              </p>
              <ul className="space-y-4">
                <li className="flex gap-4 items-start bg-black/50 p-4 rounded-xl border border-zinc-800">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span className="text-zinc-400">A landscape defined by triggers, excessive intoxication, and safety risks.</span>
                </li>
                <li className="flex gap-4 items-start bg-black/50 p-4 rounded-xl border border-zinc-800">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span className="text-zinc-400">A massive, passionate demographic is excluded from cultural relevance.</span>
                </li>
                <li className="flex gap-4 items-start bg-black/50 p-4 rounded-xl border border-zinc-800">
                  <X className="text-red-500 flex-shrink-0 mt-1" />
                  <span className="text-zinc-400">Current festivals lack immersion and specific genre focus.</span>
                </li>
              </ul>
            </Reveal>
            
            <Reveal direction="left" delay={400}>
              <div className="bg-gradient-to-br from-fuchsia-900/40 to-orange-900/20 border border-fuchsia-500/30 p-10 rounded-3xl relative h-full flex flex-col justify-center">
                <div className="absolute -top-6 -right-6 text-fuchsia-500/10">
                  <Target size={120} />
                </div>
                <h4 className="text-4xl font-black uppercase tracking-tighter text-white mb-6 relative z-10">
                  Pro-Presence.
                </h4>
                <p className="text-xl text-zinc-300 leading-relaxed relative z-10">
                  We aren't anti-fun; we are <strong className="text-fuchsia-400">pro-presence</strong>. We provide the infrastructure for a safe, high-energy experience where memories are actually made. The nostalgia wave is peaking, and we are the vehicle.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* NEW: Smart Data Ecosystem with Holographic RFID Card */}
      <section className="py-32 px-6 bg-black relative border-t border-zinc-900">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-center">
          
          <Reveal direction="right" className="w-full lg:w-1/2">
            <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-4 text-white">Smart Data Ecosystem</h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              We aren't building a weekend event; we are building a year-round, loyal community database for 2027 and beyond.
            </p>
            
            <div className="space-y-4 relative">
              <div className="absolute left-8 top-10 bottom-10 w-0.5 bg-zinc-800 z-0 hidden md:block"></div>

              <div onClick={() => setActiveDataStep(1)} className={`relative z-10 p-6 rounded-2xl border transition-all duration-500 cursor-pointer flex gap-6 items-start ${activeDataStep === 1 ? 'bg-zinc-900 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.2)] scale-[1.02]' : 'bg-zinc-950/50 border-zinc-800 hover:bg-zinc-900'}`}>
                <div className={`p-4 rounded-xl transition-colors duration-500 ${activeDataStep === 1 ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/50' : 'bg-blue-500/10 text-blue-400'}`}><Camera size={24} /></div>
                <div>
                  <h4 className={`text-xl font-bold mb-2 transition-colors ${activeDataStep === 1 ? 'text-white' : 'text-zinc-500'}`}>Step 1: The Monument</h4>
                  <p className={`transition-colors ${activeDataStep === 1 ? 'text-zinc-300' : 'text-zinc-600'}`}>A giant 20' fabricated tree acts as a central hub. Attendees use our integrated Photo Booth App, generating printable memories to pin to the tree.</p>
                </div>
              </div>
              
              <div onClick={() => setActiveDataStep(2)} className={`relative z-10 p-6 rounded-2xl border transition-all duration-500 cursor-pointer flex gap-6 items-start ${activeDataStep === 2 ? 'bg-zinc-900 border-purple-500 shadow-[0_0_30px_rgba(168,85,247,0.2)] scale-[1.02]' : 'bg-zinc-950/50 border-zinc-800 hover:bg-zinc-900'}`}>
                <div className={`p-4 rounded-xl transition-colors duration-500 ${activeDataStep === 2 ? 'bg-purple-500 text-white shadow-lg shadow-purple-500/50' : 'bg-purple-500/10 text-purple-400'}`}><Wifi size={24} /></div>
                <div>
                  <h4 className={`text-xl font-bold mb-2 transition-colors ${activeDataStep === 2 ? 'text-white' : 'text-zinc-500'}`}>Step 2: Instant Profile Sync</h4>
                  <p className={`transition-colors ${activeDataStep === 2 ? 'text-zinc-300' : 'text-zinc-600'}`}>RFID wristbands link interactions to user profiles, capturing names, emails, social handles, and heartbeat data securely into a Cloud DB.</p>
                </div>
              </div>

              <div onClick={() => setActiveDataStep(3)} className={`relative z-10 p-6 rounded-2xl border transition-all duration-500 cursor-pointer flex gap-6 items-start ${activeDataStep === 3 ? 'bg-zinc-900 border-emerald-500 shadow-[0_0_30px_rgba(16,185,129,0.2)] scale-[1.02]' : 'bg-zinc-950/50 border-zinc-800 hover:bg-zinc-900'}`}>
                <div className={`p-4 rounded-xl transition-colors duration-500 ${activeDataStep === 3 ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-500/50' : 'bg-emerald-500/10 text-emerald-400'}`}><Ticket size={24} /></div>
                <div>
                  <h4 className={`text-xl font-bold mb-2 transition-colors ${activeDataStep === 3 ? 'text-white' : 'text-zinc-500'}`}>Step 3: LTV Growth</h4>
                  <p className={`transition-colors ${activeDataStep === 3 ? 'text-zinc-300' : 'text-zinc-600'}`}>Transform moments into actionable insights. Automated 2027 presale funnels and priority access invites to a highly engaged demographic.</p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal direction="left" className="w-full lg:w-1/2 flex justify-center perspective-[1500px]">
             {/* 3D Holographic Card Interactive Display */}
             <HolographicSmartPass />
          </Reveal>
        </div>
      </section>

      {/* NEW: Interactive Wellness Revenue Engine */}
      <section className="py-32 px-6 bg-zinc-950 text-center border-t border-zinc-900">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-[0_0_50px_rgba(16,185,129,0.4)]">
              <TrendingUp size={48} className="text-white" />
            </div>
            <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-8 text-white">The Wellness Model</h2>
            <p className="text-xl text-zinc-400 leading-relaxed mb-16 max-w-3xl mx-auto">
              Replacing traditional alcohol revenue with high-margin sponsorships from the booming Non-Alcoholic & Corporate Wellness sectors. Slide the toggle below to visualize the Quitter impact.
            </p>

            {/* Interactive Revenue Slider */}
            <div className="bg-black p-8 md:p-12 rounded-3xl border border-zinc-800 shadow-2xl mb-16 relative">
               
               <div className="flex justify-between text-sm font-bold uppercase tracking-widest text-zinc-500 mb-6">
                 <span className={revenueValue < 50 ? 'text-red-500 transition-colors' : 'transition-colors'}>Traditional Festival Model</span>
                 <span className={revenueValue >= 50 ? 'text-emerald-500 transition-colors' : 'transition-colors'}>Quitter Wellness Model</span>
               </div>
               
               <input 
                 type="range" 
                 min="0" 
                 max="100" 
                 value={revenueValue} 
                 onChange={(e) => setRevenueValue(e.target.value)} 
                 className="w-full h-3 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-emerald-500 mb-12" 
               />

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {/* Metric 1 */}
                  <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
                    <p className="text-xs uppercase tracking-widest font-bold text-zinc-500 mb-2">Primary Sponsor Source</p>
                    <div className="h-16 flex items-center justify-center">
                      <span className={`text-2xl md:text-3xl font-black uppercase transition-all duration-300 ${revenueValue < 50 ? 'text-red-400' : 'text-emerald-400'}`}>
                        {revenueValue < 50 ? 'Alcohol / Beer' : 'N/A Brands & Wellness'}
                      </span>
                    </div>
                  </div>
                  {/* Metric 2 */}
                  <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
                    <p className="text-xs uppercase tracking-widest font-bold text-zinc-500 mb-2">Audience Data Capture</p>
                    <div className="h-16 flex items-center justify-center">
                      <span className={`text-3xl md:text-4xl font-black font-mono transition-all duration-300 ${revenueValue < 50 ? 'text-red-400' : 'text-blue-400'}`}>
                        {revenueValue < 50 ? '< 5%' : '> 45%'}
                      </span>
                    </div>
                  </div>
                  {/* Metric 3 */}
                  <div className="bg-zinc-900/50 p-6 rounded-xl border border-zinc-800">
                    <p className="text-xs uppercase tracking-widest font-bold text-zinc-500 mb-2">Insurance Liability</p>
                    <div className="h-16 flex items-center justify-center">
                      <span className={`text-3xl md:text-4xl font-black uppercase transition-all duration-300 ${revenueValue < 50 ? 'text-red-400' : 'text-emerald-400'}`}>
                        {revenueValue < 50 ? 'Maximum' : 'Reduced'}
                      </span>
                    </div>
                  </div>
               </div>
            </div>
            
            <button onClick={() => navigate('contact')} className="group inline-flex items-center gap-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-black uppercase tracking-widest px-12 py-6 rounded-full hover:scale-105 transition-all duration-300 shadow-[0_0_30px_rgba(16,185,129,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.7)] text-lg border-2 border-white/20 hover:border-white/50">
              Sponsor The Future <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </Reveal>
        </div>
      </section>

    </div>
  );
};

const ServicesView = ({ navigate }) => {
  const allServices = [
    { icon: Hammer, title: 'Custom Fabrication', tagline: 'CNC Precision. Bespoke Builds.', desc: 'Our in-house fabrication shop houses industrial CNC routers, laser cutters, and welding stations. We design and build everything from custom staging to intricate set pieces.', feats: ['CNC routing', 'Metal fabrication', 'Custom staging', '3D modeling'], img: 'https://images.unsplash.com/photo-1671040690726-b78261eff126?auto=format&fit=crop&q=80', color: 'from-blue-500 to-cyan-500' },
    { icon: Speaker, title: 'Audio/Visual Production', tagline: 'Stadium-Grade Systems.', desc: 'We own a massive inventory of professional audio, lighting, and video gear. From intimate gatherings to 50,000+ person festivals, our equipment fleet delivers crystal-clear sound and stunning visuals.', feats: ['Line array systems', 'LED video walls', 'Intelligent lighting', 'Live streaming'], img: 'https://images.unsplash.com/photo-1724858103797-6d388eb1006a?auto=format&fit=crop&q=80', color: 'from-purple-500 to-pink-500' },
    { icon: Truck, title: 'Logistics & Transport', tagline: 'Fleet Ownership. Zero Delays.', desc: 'Our dedicated fleet of trucks and cargo vans means we control every load-in and load-out. No waiting on third-party rentals. Just seamless execution.', feats: ['Dedicated fleet', 'Warehouse storage', 'Scheduled routing', 'Inventory tracking'], img: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80', color: 'from-orange-500 to-red-500' },
    { icon: Lightbulb, title: 'Creative & Design', tagline: 'Concept to Completion.', desc: 'Our creative team brings your vision to life with 3D renderings, motion graphics, and experiential design. We handle everything from initial concept to final execution.', feats: ['3D visualization', 'Motion graphics', 'Brand activation', 'Environmental design'], img: 'https://images.unsplash.com/photo-1537228683107-df09e892bdbb?auto=format&fit=crop&q=80', color: 'from-yellow-500 to-orange-500' }
  ];

  return (
    <div className="fade-in-view pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Reveal className="text-center mb-24">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 font-bold uppercase tracking-[0.3em] text-sm">Our Arsenal</span>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">Full-Stack Production</h1>
        <p className="text-xl text-zinc-400 max-w-3xl mx-auto">Six core services. One unified team. Total vertical integration means zero markups and complete execution control.</p>
      </Reveal>
      <div className="space-y-32">
        {allServices.map((svc, i) => (
          <Reveal key={i} direction={i % 2 === 0 ? 'right' : 'left'} className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
            <div className="flex-1 space-y-6">
              <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${svc.color} flex items-center justify-center mb-6`}><svc.icon size={32} className="text-white" /></div>
              <h2 className="text-4xl md:text-5xl font-black uppercase tracking-tighter">{svc.title}</h2>
              <p className={`text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r ${svc.color}`}>{svc.tagline}</p>
              <p className="text-lg text-zinc-300 leading-relaxed">{svc.desc}</p>
              <div className="grid grid-cols-2 gap-4 py-4">
                {svc.feats.map(f => (
                  <div key={f} className="flex items-center gap-2 text-zinc-400 text-sm"><CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" /> {f}</div>
                ))}
              </div>
              <button onClick={() => navigate('contact')} className="px-6 py-3 bg-white text-black font-bold uppercase text-sm hover:bg-zinc-200 transition-colors inline-flex items-center gap-2">
                Request a Quote <ArrowRight size={16} />
              </button>
            </div>
            <div className="flex-1 w-full relative">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-zinc-800">
                <img src={svc.img} alt={svc.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

const PortfolioView = ({ navigate, logTelemetry }) => {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  
  const filtered = filter === 'All' ? PORTFOLIO_PROJECTS : PORTFOLIO_PROJECTS.filter(p => p.category === filter);

  return (
    <div className="fade-in-view pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Reveal className="text-center mb-16">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 font-bold uppercase tracking-[0.3em] text-sm">Our Work</span>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">Portfolio of Excellence</h1>
      </Reveal>
      
      <Reveal delay={100} className="flex flex-wrap justify-center gap-3 mb-12">
        {['All', 'Festival', 'Corporate', 'Wedding', 'Trade Show', 'Activation'].map(c => (
          <button key={c} onClick={() => setFilter(c)} className={`px-6 py-3 text-sm font-bold uppercase tracking-wider transition-all border ${filter === c ? 'bg-gradient-to-r from-blue-600 to-pink-600 text-white border-transparent' : 'bg-zinc-900 text-zinc-400 border-zinc-800 hover:text-white'}`}>
            {c}
          </button>
        ))}
      </Reveal>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((proj, i) => (
          <Reveal key={proj.id} delay={i * 100}>
            <div className="group cursor-pointer rounded-xl overflow-hidden relative border border-zinc-800" onClick={() => { setSelected(proj); logTelemetry(`Viewed case study: ${proj.title}`); }}>
              <div className="aspect-[4/3]"><img src={proj.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={proj.title} /></div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform">
                <span className="text-fuchsia-400 text-xs font-bold uppercase tracking-widest mb-2 block">{proj.category}</span>
                <h3 className="text-2xl font-black uppercase text-white mb-1">{proj.title}</h3>
                <p className="text-zinc-400 text-sm mb-4">{proj.client}</p>
                <div className="flex items-center gap-2 text-white font-bold text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  View Case Study <ArrowRight size={16} />
                </div>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-[100] overflow-y-auto p-4 md:p-10 fade-in-view flex items-center justify-center">
          <div className="bg-zinc-900 border border-zinc-800 max-w-4xl w-full rounded-2xl overflow-hidden relative shadow-2xl">
            <button onClick={() => setSelected(null)} className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/80 text-white p-2 rounded-full"><X size={24} /></button>
            <div className="h-64 md:h-96 relative"><img src={selected.image} className="w-full h-full object-cover" alt={selected.title} /><div className="absolute inset-0 bg-gradient-to-t from-zinc-900 to-transparent" /></div>
            <div className="p-8 md:p-12">
              <span className="px-3 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-xs font-bold uppercase tracking-wider mb-4 inline-block">{selected.category}</span>
              <h2 className="text-3xl md:text-5xl font-black uppercase tracking-tighter mb-2">{selected.title}</h2>
              <p className="text-xl text-zinc-400 mb-8">{selected.client}</p>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8 pb-8 border-b border-zinc-800">
                <div><p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Location</p><p className="text-sm font-medium">{selected.location}</p></div>
                <div><p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Date</p><p className="text-sm font-medium">{selected.date}</p></div>
                <div><p className="text-[10px] uppercase font-bold text-zinc-500 mb-1">Attendees</p><p className="text-sm font-medium">{selected.attendees}</p></div>
              </div>

              <p className="text-lg text-zinc-300 leading-relaxed mb-8">{selected.description}</p>
              
              <div className="mb-8">
                <h3 className="text-sm font-bold uppercase tracking-wider text-zinc-500 mb-4">Services Provided</h3>
                <div className="flex flex-wrap gap-2">
                  {selected.services.map(s => <span key={s} className="px-3 py-1.5 bg-zinc-950 border border-zinc-800 text-xs font-bold uppercase tracking-wide text-zinc-300 rounded">{s}</span>)}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AboutView = () => {
  const values = [
    { icon: Shield, title: 'Total Control', desc: 'We own our equipment, facilities, and vehicles. No dependencies, no excuses.' },
    { icon: Zap, title: 'Speed & Agility', desc: 'In-house everything means faster turnarounds and real-time problem solving.' },
    { icon: Heart, title: 'Partnership', desc: "We're not vendors, we're collaborators invested in your success." },
    { icon: Award, title: 'Unmatched Quality', desc: 'When you control the entire supply chain, you control the quality.' },
  ];

  return (
    <div className="fade-in-view pt-32 pb-24">
      <section className="px-6 max-w-7xl mx-auto mb-24">
        <Reveal className="text-center mb-16">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 font-bold uppercase tracking-[0.3em] text-sm">Our Story</span>
          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">The Anti-Agency</h1>
          <p className="text-xl text-zinc-400 max-w-3xl mx-auto">We're not your typical event production company. We're a vertically integrated powerhouse that owns every aspect of the supply chain—from concept to cleanup.</p>
        </Reveal>
      </section>

      <section className="bg-zinc-900 py-24 px-6 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((v, i) => (
            <Reveal key={i} delay={i*100} className="text-center bg-zinc-950 p-8 border border-zinc-800 rounded-xl">
              <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center mb-6"><v.icon size={32} className="text-white" /></div>
              <h3 className="text-xl font-black uppercase mb-3 text-white">{v.title}</h3>
              <p className="text-zinc-400 text-sm">{v.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-24 px-6 max-w-7xl mx-auto">
        <Reveal className="text-center mb-16">
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4">Meet The Team</h2>
          <p className="text-xl text-zinc-400">The people behind Atlanta's most ambitious events.</p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {TEAM_MEMBERS.map((member, i) => (
            <Reveal key={i} delay={i*100} className="group text-center">
              <div className="aspect-square rounded-xl overflow-hidden mb-4 border border-zinc-800 relative">
                <img src={member.image} alt={member.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <h3 className="text-xl font-black uppercase mb-1">{member.name}</h3>
              <p className="text-xs font-bold uppercase tracking-wider text-fuchsia-400">{member.role}</p>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
};

const ContactView = ({ onNewLead, logTelemetry }) => {
  const [formData, setFormData] = useState({ name: '', email: '', company: '', category: 'Brand Activation', budget: '$50k - $100k', message: '' });
  const [status, setStatus] = useState('idle');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    logTelemetry(`Initiated project request: ${formData.category}`);
    setTimeout(() => {
      setStatus('success');
      onNewLead(formData);
      setFormData({ name: '', email: '', company: '', category: 'Brand Activation', budget: '$50k - $100k', message: '' });
    }, 1500);
  };

  return (
    <div className="fade-in-view pt-32 pb-24 px-6 max-w-7xl mx-auto">
      <Reveal className="text-center mb-16">
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-pink-400 font-bold uppercase tracking-[0.3em] text-sm">Get In Touch</span>
        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mt-4 mb-6">Start Your Project</h1>
        <p className="text-xl text-zinc-400 max-w-2xl mx-auto">Ready to quit the ordinary? Drop your project details below and our team will build a game plan.</p>
      </Reveal>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 max-w-5xl mx-auto">
        <Reveal direction="right" className="space-y-8">
          <div>
            <h3 className="text-2xl font-black uppercase tracking-tight mb-6">Contact Info</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center"><Mail className="text-blue-400" /></div><div><p className="text-xs font-bold uppercase text-zinc-500">Email</p><p className="text-sm font-medium">hello@quittercreative.com</p></div></div>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center"><Phone className="text-purple-400" /></div><div><p className="text-xs font-bold uppercase text-zinc-500">Phone</p><p className="text-sm font-medium">(404) 555-1234</p></div></div>
              <div className="flex items-center gap-4"><div className="w-12 h-12 bg-zinc-900 rounded-full flex items-center justify-center"><MapPin className="text-pink-400" /></div><div><p className="text-xs font-bold uppercase text-zinc-500">HQ</p><p className="text-sm font-medium">Atlanta, Georgia</p></div></div>
            </div>
          </div>
          <div className="pt-8 border-t border-zinc-800">
            <h3 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-4">Follow Us</h3>
            <div className="flex gap-4">
              <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:text-fuchsia-400 cursor-pointer transition-colors"><Instagram size={18} /></div>
              <div className="w-10 h-10 bg-zinc-900 rounded-full flex items-center justify-center hover:text-fuchsia-400 cursor-pointer transition-colors"><Linkedin size={18} /></div>
            </div>
          </div>
        </Reveal>

        <Reveal direction="left" className="lg:col-span-2 bg-zinc-900 border border-zinc-800 p-8 md:p-10 rounded-2xl">
          {status === 'success' ? (
             <div className="text-center py-16">
               <div className="w-20 h-20 bg-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-6"><CheckCircle2 size={40} /></div>
               <h3 className="text-3xl font-black uppercase tracking-tight mb-4 text-white">Specs Transmitted</h3>
               <p className="text-zinc-400 mb-8 max-w-md mx-auto">Your blueprint is in our system. A project director will analyze your data and be in touch within 24 hours.</p>
               <button onClick={() => setStatus('idle')} className="text-sm font-bold uppercase text-fuchsia-400 hover:text-white transition-colors border-b-2 border-fuchsia-500 pb-1">Submit another request</button>
             </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Name *</label><input required value={formData.name} onChange={e=>setFormData({...formData, name: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none" /></div>
                <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Email *</label><input required type="email" value={formData.email} onChange={e=>setFormData({...formData, email: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none" /></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Company / Brand</label><input value={formData.company} onChange={e=>setFormData({...formData, company: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none" /></div>
                <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Budget *</label>
                  <select value={formData.budget} onChange={e=>setFormData({...formData, budget: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none">
                    <option>$0 - $50k</option><option>$50k - $100k</option><option>$100k - $250k</option><option>$250k - $500k</option><option>$500k+</option>
                  </select>
                </div>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Project Category *</label>
                <select value={formData.category} onChange={e=>setFormData({...formData, category: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none">
                  <option>Brand Activation</option><option>Concert / Festival</option><option>Trade Show</option><option>Custom Fabrication / Other</option>
                </select>
              </div>
              <div><label className="text-[10px] font-bold uppercase text-zinc-500 mb-2 block">Project Brief</label><textarea rows="4" value={formData.message} onChange={e=>setFormData({...formData, message: e.target.value})} className="w-full bg-zinc-950 border border-zinc-800 p-4 text-white focus:border-purple-500 outline-none resize-none" placeholder="Provide raw details, scale, and requirements..."></textarea></div>
              <button type="submit" disabled={status === 'sending'} className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold uppercase tracking-widest py-5 flex justify-center items-center gap-2 hover:shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-all">
                {status === 'sending' ? 'Transmitting...' : 'Transmit Specs'} {status !== 'sending' && <Send size={18} />}
              </button>
            </form>
          )}
        </Reveal>
      </div>
    </div>
  );
};


// ==========================================
// 6. MAIN APPLICATION COMPONENT
// ==========================================
export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Advanced Features State
  const [showMerchTool, setShowMerchTool] = useState(false);
  const [showCommandCenter, setShowCommandCenter] = useState(false);
  const [hudNotif, setHudNotif] = useState(null);
  const [crmDatabase, setCrmDatabase] = useState([]);
  const [telemetryLogs, setTelemetryLogs] = useState([]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    logTelemetry("Anonymous visitor landed on Quitter Creative.");
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top on page change
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'smooth' }); }, [currentPage]);

  const logTelemetry = (actionText) => {
    setTelemetryLogs(prev => [{ id: Date.now(), text: actionText, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const triggerHUDNotification = (notif) => {
    setHudNotif(notif);
    setTimeout(() => setHudNotif(null), 5500);
  };

  const handleNewLead = (leadData) => {
    setCrmDatabase(prev => [leadData, ...prev]);
    triggerHUDNotification({ title: "NEW SPECS TRANSMITTED", body: `${leadData.name} just logged a potential ${leadData.budget} project!`, type: 'lead' });
  };

  const navigate = (page) => {
    setCurrentPage(page);
    setIsMenuOpen(false);
    logTelemetry(`Mapsd to /${page}`);
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'about', label: 'About' },
    { id: 'contact', label: 'Contact' }
  ];

  return (
    <div className="min-h-screen bg-black text-zinc-50 font-sans selection:bg-fuchsia-600 selection:text-white flex flex-col relative overflow-x-hidden">
      
      {/* Global CSS to replace external tailwind-animate plugins that can cause white screens */}
      <style>{`
        html, body { background-color: #000; color: #fff; scroll-behavior: smooth; margin: 0; overflow-x: hidden; font-family: ui-sans-serif, system-ui, sans-serif; }
        ::-webkit-scrollbar { width: 8px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #ec4899; }
        
        @keyframes safeFadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-in-view {
          animation: safeFadeIn 0.5s ease-out forwards;
        }
        
        .preserve-3d {
          transform-style: preserve-3d;
        }
      `}</style>

      {/* Global Modals */}
      {showMerchTool && <MerchStudioModal onClose={() => setShowMerchTool(false)} logTelemetry={logTelemetry} />}
      {showCommandCenter && <QuitterCommandCenter crmDatabase={crmDatabase} telemetryLogs={telemetryLogs} onTriggerNotify={triggerHUDNotification} onClose={() => setShowCommandCenter(false)} />}

      {/* Floating HUD Notification */}
      {hudNotif && (
        <div className="fixed top-24 right-6 z-[100] max-w-sm w-full bg-zinc-900/95 backdrop-blur border-l-4 border-fuchsia-500 p-4 rounded shadow-2xl fade-in-view">
          <div className="flex justify-between items-start">
            <div className="flex gap-3">
              <div className="h-8 w-8 bg-purple-500/15 rounded flex items-center justify-center text-fuchsia-400"><Bell size={16} className="animate-bounce" /></div>
              <div><h5 className="text-white text-xs font-black uppercase tracking-wider">{hudNotif.title}</h5><p className="text-[11px] text-zinc-400 mt-1">{hudNotif.body}</p></div>
            </div>
            <button onClick={() => setHudNotif(null)} className="text-zinc-500 hover:text-white"><X size={14} /></button>
          </div>
        </div>
      )}

      {/* Global Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-black/95 backdrop-blur-xl border-b border-zinc-800 py-4 shadow-2xl' : 'bg-gradient-to-b from-black/80 to-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center relative">
          <button onClick={() => navigate('home')} className="outline-none"><QuitterLogo /></button>
          
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button 
                key={link.id} 
                onClick={() => navigate(link.id)} 
                className={`text-sm font-bold uppercase tracking-widest transition-colors outline-none ${currentPage === link.id ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
              >
                {link.label}
              </button>
            ))}
            
            {/* NEW: Dedicated QuitterFest Navigation Item */}
            <button 
              onClick={() => navigate('quitterfest')} 
              className={`text-sm font-bold uppercase tracking-widest transition-colors outline-none flex items-center gap-1.5 ${currentPage === 'quitterfest' ? 'text-fuchsia-400' : 'text-fuchsia-500/70 hover:text-fuchsia-400'}`}
            >
              <Music size={14} /> QuitterFest '26
            </button>

            <button onClick={() => navigate('contact')} className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-6 py-3 font-bold uppercase tracking-wider text-sm hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] transition-all">
              Initiate Build
            </button>
          </div>

          <button className="lg:hidden text-white z-50" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 w-full bg-zinc-950 border-b border-zinc-800 flex flex-col p-6 gap-4 font-bold tracking-widest uppercase shadow-2xl fade-in-view">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => navigate(link.id)} className={`text-left py-2 border-b border-zinc-800/50 ${currentPage === link.id ? 'text-white' : 'text-zinc-400'}`}>{link.label}</button>
            ))}
            <button onClick={() => navigate('quitterfest')} className={`text-left py-2 border-b border-zinc-800/50 text-fuchsia-400 flex items-center gap-2`}>
              <Music size={16}/> QuitterFest '26
            </button>
            <button onClick={() => navigate('contact')} className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-center text-white px-6 py-4 mt-4 hover:opacity-90">Initiate Build</button>
          </div>
        )}
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {currentPage === 'home' && <HomeView navigate={navigate} setShowMerchTool={setShowMerchTool} logTelemetry={logTelemetry} />}
        {currentPage === 'services' && <ServicesView navigate={navigate} logTelemetry={logTelemetry} />}
        {currentPage === 'portfolio' && <PortfolioView navigate={navigate} logTelemetry={logTelemetry} />}
        {currentPage === 'about' && <AboutView navigate={navigate} logTelemetry={logTelemetry} />}
        {currentPage === 'contact' && <ContactView onNewLead={handleNewLead} logTelemetry={logTelemetry} />}
        {currentPage === 'quitterfest' && <QuitterFestView navigate={navigate} logTelemetry={logTelemetry} />}
      </main>

      {/* Global Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-900 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="text-xl font-black tracking-tighter uppercase mb-2">Quitter <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500">Creative</span></div>
            <p className="text-zinc-500 text-sm font-bold uppercase tracking-widest mb-4">Atlanta's Anti-Agency</p>
            <p className="text-zinc-600 text-sm max-w-sm">100% vertically integrated event production. No third-party markups. Total execution control.</p>
          </div>
          <div>
            <h4 className="text-white font-black uppercase tracking-widest mb-6">Explore</h4>
            <div className="flex flex-col gap-3 font-bold uppercase tracking-wider text-xs">
              {navLinks.map(link => <button key={link.id} onClick={() => navigate(link.id)} className="text-zinc-500 hover:text-white text-left transition-colors w-max">{link.label}</button>)}
              <button onClick={() => navigate('quitterfest')} className="text-fuchsia-500 hover:text-fuchsia-400 text-left transition-colors w-max flex items-center gap-1"><Music size={12}/> QuitterFest '26</button>
            </div>
          </div>
          <div>
             <h4 className="text-white font-black uppercase tracking-widest mb-6">Connect</h4>
             <div className="flex flex-col gap-3 font-bold uppercase tracking-wider text-xs text-zinc-500">
               <span className="text-zinc-400">Atlanta, GA HQ</span>
               <a href="mailto:hello@quittercreative.com" className="hover:text-white transition-colors">hello@quittercreative.com</a>
               <div className="flex gap-4 mt-4">
                  <a href="#" className="hover:text-fuchsia-400 transition-colors"><Instagram size={20} /></a>
                  <a href="#" className="hover:text-fuchsia-400 transition-colors"><Linkedin size={20} /></a>
               </div>
             </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-bold uppercase tracking-widest text-zinc-600">
          <p>&copy; {new Date().getFullYear()} Quitter Creative. All Rights Reserved.</p>
          <p>Built for scale.</p>
        </div>
      </footer>

      {/* Floating Command Center Trigger */}
      <button onClick={() => setShowCommandCenter(true)} className="fixed bottom-6 right-6 z-40 bg-zinc-900 border border-zinc-800 text-white px-5 py-3 rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:border-purple-500 flex items-center gap-2 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
        <span className="hidden sm:inline">⚡ Command Center</span>
        <span className="sm:hidden">⚡ Admin</span>
      </button>
    </div>
  );
}
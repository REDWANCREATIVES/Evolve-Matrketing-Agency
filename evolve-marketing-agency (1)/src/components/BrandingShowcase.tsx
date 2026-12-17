import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image, HelpCircle, Sparkles, Building2, Coffee, Radio, Layers, Grid, Play, Maximize2 } from 'lucide-react';

interface ImageSlot {
  id: string;
  label: string;
  type: 'logo' | 'mockup';
  description: string;
  defaultUrl: string;
  images?: string[];
}

interface BrandingProject {
  id: string;
  title: string;
  subtitle: string;
  client: string;
  industry: string;
  description: string;
  narrative: string;
  logoCount: number;
  mockupCount: number;
  logos: ImageSlot[];
  mockups: ImageSlot[];
}

interface MockupCardProps {
  key?: any;
  mockup: ImageSlot;
  index: number;
}

function MockupCard({
  mockup,
  index
}: MockupCardProps) {
  const [activeUrl, setActiveUrl] = useState(mockup.defaultUrl);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isHovered || !mockup.images || mockup.images.length <= 1) {
      setActiveUrl(mockup.defaultUrl);
      return;
    }

    const interval = setInterval(() => {
      setActiveUrl((prev) => {
        const idx = mockup.images!.indexOf(prev);
        const nextIdx = (idx + 1) % mockup.images!.length;
        return mockup.images![nextIdx];
      });
    }, 1800);

    return () => clearInterval(interval);
  }, [isHovered, mockup.images, mockup.defaultUrl]);

  const hasVariants = mockup.images && mockup.images.length > 1;

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-2xl border border-white/5 bg-zinc-950/20 hover:bg-zinc-950/60 hover:border-brand/40 transition-all duration-500 overflow-hidden flex flex-col justify-between"
    >
      {/* Image Box */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-zinc-950/40">
        <AnimatePresence mode="wait">
          <motion.img
            key={activeUrl}
            src={activeUrl}
            alt={mockup.label}
            referrerPolicy="no-referrer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out opacity-85 group-hover:opacity-100"
          />
        </AnimatePresence>
        
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-90 pointer-events-none" />

        {/* Subtle Play / Expand Hover Overlay */}
        <div className="absolute inset-0 bg-black/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={isHovered ? { scale: 1, opacity: 1 } : { scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="bg-zinc-950/85 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full flex items-center gap-2 shadow-2xl"
          >
            {hasVariants ? (
              <>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-brand"></span>
                </span>
                <Play className="w-3 h-3 text-brand fill-brand" />
                <span className="text-[9px] font-mono font-black tracking-wider text-white">
                  PLAYING VARIANTS
                </span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3 h-3 text-brand" />
                <span className="text-[9px] font-mono font-black tracking-wider text-white">
                  EXPANDED VIEW
                </span>
              </>
            )}
          </motion.div>
        </div>

        {/* Multi-image indicator / controller at bottom-left */}
        {mockup.images && mockup.images.length > 0 && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-black/75 backdrop-blur-sm border border-white/10 px-2.5 py-1 rounded-lg z-10">
            {mockup.images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveUrl(img)}
                className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                  activeUrl === img ? 'bg-brand scale-125' : 'bg-zinc-500 hover:bg-zinc-300'
                }`}
                title={`View variant ${idx + 1}`}
              />
            ))}
            <span className="text-[8px] font-mono font-bold text-zinc-400 ml-1 uppercase">
              {mockup.images.indexOf(activeUrl) === 0 ? 'Var A' : 'Var B'}
            </span>
          </div>
        )}

        {/* Number badge on bottom right */}
        <span className="absolute bottom-3 right-3 bg-black/60 backdrop-blur-sm border border-white/5 px-2 py-0.5 rounded-full text-[9px] font-mono text-zinc-400 font-semibold">
          MOCKUP #{String(index + 1).padStart(2, '0')}
        </span>
      </div>

      {/* Metadata & Description */}
      <div className="p-4 space-y-1.5 text-left bg-zinc-950/80 border-t border-white/5 flex-1 flex flex-col justify-between">
        <div>
          <span className="text-[10px] font-mono font-bold text-brand-light block truncate">
            {mockup.label}
          </span>
          <p className="text-[10px] text-zinc-500 leading-relaxed mt-1 line-clamp-2">
            {mockup.description}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function BrandingShowcase() {
  const [activeProject, setActiveProject] = useState<'arman' | 'semu' | 'ramas'>('arman');

  const projects: Record<'arman' | 'semu' | 'ramas', BrandingProject> = {
    arman: {
      id: 'arman',
      title: 'Arman Trading',
      subtitle: 'Real Estate & Property Development Firm',
      client: 'Arman Group',
      industry: 'Luxury Real Estate',
      description: 'A sophisticated brand strategy and dynamic design language engineered for a premier real estate firm in Addis Ababa.',
      narrative: 'We built a modern, structural visual identity that communicates stability, high-end investment security, and architectural innovation. The custom asset system scales effortlessly from tiny digital mobile profiles to monumental building facades.',
      logoCount: 3,
      mockupCount: 13,
      logos: [
        {
          id: 'arman-logo-primary',
          label: 'Primary Brand Logo',
          type: 'logo',
          description: 'The hero geometric monogram used across main signage and letterheads.',
          defaultUrl: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=400&h=400'
        },
        {
          id: 'arman-logo-secondary',
          label: 'Secondary Wordmark',
          type: 'logo',
          description: 'Horizontal lockup optimized for headers, envelopes, and narrow print layouts.',
          defaultUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=400&h=400'
        },
        {
          id: 'arman-logo-submark',
          label: 'Submark / Brand Icon',
          type: 'logo',
          description: 'Compact stamp layout utilized as social media avatar, wax seal, and keychains.',
          defaultUrl: 'https://images.unsplash.com/photo-1626785774625-ddc7c82413bc?auto=format&fit=crop&q=80&w=400&h=400'
        }
      ],
      mockups: [
        {
          id: 'arman-mockup-signage',
          label: 'Outdoor Corporate Signage',
          type: 'mockup',
          description: 'Luxurious extruded glass and steel entrance signboard displaying the primary logo.',
          defaultUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-stationery',
          label: 'Premium Letterhead & Stationery',
          type: 'mockup',
          description: 'High-grade textured paper letterheads with bronze foil stamp detailing.',
          defaultUrl: 'https://images.unsplash.com/photo-1586075010923-2dd4570fb338?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-cards',
          label: 'Luxury Business Cards',
          type: 'mockup',
          description: 'Heavyweight black cotton business cards featuring edge painting and blind debossing.',
          defaultUrl: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-folder',
          label: 'Presentation Portfolio Folder',
          type: 'mockup',
          description: 'Branded presentation folders with custom pockets for client real estate proposals.',
          defaultUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-notebook',
          label: 'Executive Matte Notebook',
          type: 'mockup',
          description: 'Stitched leather notebooks with subtle branding for the internal executive board.',
          defaultUrl: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-apparel',
          label: 'Staff Professional Attire',
          type: 'mockup',
          description: 'Tailored corporate uniform polo shirts and blazers carrying custom lapel badges.',
          defaultUrl: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-giftbox',
          label: 'Exclusive Client Gift Box',
          type: 'mockup',
          description: 'High-end welcome kit for luxury home buyers, featuring bronze foil finishes.',
          defaultUrl: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-transport',
          label: 'Corporate Transport Wrap',
          type: 'mockup',
          description: 'Sleek dark vehicle livery wrap designed for staff shuttles and property tour cars.',
          defaultUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-office-wall',
          label: 'HQ Interior Lobby Logo Wall',
          type: 'mockup',
          description: 'Brushed metal dimensional lettering backlit with warm LEDs on polished marble.',
          defaultUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-envelopes',
          label: 'Branded Document Envelopes',
          type: 'mockup',
          description: 'Heavy craft paper string-and-button folders for handling deed transfer deeds.',
          defaultUrl: 'https://images.unsplash.com/photo-1512909006721-3d6018887383?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-website',
          label: 'Digital Portal/Website Layout',
          type: 'mockup',
          description: 'Spacious digital UI system with clean serif typography and grand hero structures.',
          defaultUrl: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-billboard',
          label: 'Outdoor Construction Billboard',
          type: 'mockup',
          description: 'A colossal high-impact marketing board announcing new luxury developments.',
          defaultUrl: 'https://images.unsplash.com/photo-1617396900799-f4ec2b43c7ae?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'arman-mockup-brochure',
          label: 'Premium Property Brochure',
          type: 'mockup',
          description: 'Landscape orientation luxury brochure displaying architectural layout blueprints.',
          defaultUrl: 'https://images.unsplash.com/photo-1450133064473-71024230f91b?auto=format&fit=crop&q=80&w=800&h=600'
        }
      ]
    },
    semu: {
      id: 'semu',
      title: 'Semu Coffee House',
      subtitle: 'Premium Specialty Coffee House & Roastery',
      client: 'Semira Coffee Group',
      industry: 'Specialty Coffee / Hospitality',
      description: 'A cozy, rich visual ecosystem representing specialty buna tradition blending with contemporary cafe culture.',
      narrative: 'We crafted an organic visual framework for Semu Coffee House. Using warm, earthy coffee tones, textured visual stamps, and high-quality packaging, the identity brings local coffee heritage directly to the modern urban coffee enthusiast.',
      logoCount: 2,
      mockupCount: 5,
      logos: [
        {
          id: 'semu-logo-main',
          label: 'Main Brand Logo',
          type: 'logo',
          description: 'Primary elegant brand identity stamp for Semira Coffee House.',
          defaultUrl: 'https://i.ibb.co/XZkYMdjM/SEMIRA123-01.png'
        },
        {
          id: 'semu-logo-secondary',
          label: 'Secondary Logo Wordmark',
          type: 'logo',
          description: 'Minimalist secondary stamp brand element for packaging and alternate applications.',
          defaultUrl: 'https://i.ibb.co/1G5YHKbF/SEMU-LOGO-01.png'
        }
      ],
      mockups: [
        {
          id: 'semu-mockup-mugs',
          label: 'Travel Coffee Mugs',
          type: 'mockup',
          description: 'Premium stainless steel travel coffee mugs featuring the main brand stamp (Edition A) and modern vertical brand logotypes (Edition B).',
          defaultUrl: 'https://i.ibb.co/Kprc9KrD/Travel-Mug-Mockup.jpg',
          images: [
            'https://i.ibb.co/Kprc9KrD/Travel-Mug-Mockup.jpg',
            'https://i.ibb.co/LD42kByY/Travel-Mug-Mockup.jpg'
          ]
        },
        {
          id: 'semu-mockup-signboard',
          label: 'Exterior Signboard Mockup',
          type: 'mockup',
          description: 'Illuminated nighttime signboard mockup presenting elegant entrance brand presence.',
          defaultUrl: 'https://i.ibb.co/5WNDgbB7/Night-Signboard-Mockup-2.jpg'
        },
        {
          id: 'semu-mockup-bag',
          label: 'Coffee Bean Bag Mockup',
          type: 'mockup',
          description: 'Specialty coffee bean bag packaging mockup with custom stamp and roast origin details.',
          defaultUrl: 'https://i.ibb.co/5XSP2nKD/SEMIRA-COFFEE-MOCKUP.jpg'
        },
        {
          id: 'semu-mockup-menus',
          label: 'Food Menu Layouts',
          type: 'mockup',
          description: 'Sophisticated typography, layouts, and pricing grids for in-store cafe menus (Pages 1 & 2).',
          defaultUrl: 'https://i.ibb.co/cXQ7mkgg/menu-mockup-2.jpg',
          images: [
            'https://i.ibb.co/cXQ7mkgg/menu-mockup-2.jpg',
            'https://i.ibb.co/mCVjGs9w/menu-mockup-4.jpg'
          ]
        },
        {
          id: 'semu-mockup-social-carousel',
          label: 'Social Media Carousel',
          type: 'mockup',
          description: 'Warm organic digital templates optimized for instagram storytelling and customer engagement.',
          defaultUrl: 'https://i.ibb.co/1txhHDmM/Mockup.jpg'
        }
      ]
    },
    ramas: {
      id: 'ramas',
      title: 'Ramas Media',
      subtitle: 'Modern Digital Broadcast & Production Network',
      client: 'Ramas Media Group',
      industry: 'Podcast & Content Studio',
      description: 'A sharp, future-focused high-contrast visual identity representing local media pioneers and content generators.',
      narrative: 'We designed a bold technological aesthetic optimized for high-impact screens and broadcast scenarios. Symmetrical visual locks, energetic colors, and modern sans-serif custom emblems define this premium local podcasting brand.',
      logoCount: 2,
      mockupCount: 10,
      logos: [
        {
          id: 'ramas-logo-main',
          label: 'Primary Podcast Badge',
          type: 'logo',
          description: 'A bold symmetrical visual mark designed for maximum legibility in ultra-small mobile app widgets.',
          defaultUrl: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&q=80&w=400&h=400'
        },
        {
          id: 'ramas-logo-secondary',
          label: 'Broadcast Watermark Logo',
          type: 'logo',
          description: 'A transparent minimalist overlay wordmark optimized for screen corners.',
          defaultUrl: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&q=80&w=400&h=400'
        }
      ],
      mockups: [
        {
          id: 'ramas-mockup-coverart',
          label: 'Spotify/Apple Podcast Cover Art',
          type: 'mockup',
          description: 'Digital high-contrast cover tile optimized for outstanding dark mode app appearance.',
          defaultUrl: 'https://images.unsplash.com/photo-1610116306796-6ebd30d79143?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-mic-flag',
          label: 'Studio Microphone Flag',
          type: 'mockup',
          description: 'A custom three-sided acrylic microphone flag featuring high-gloss logo prints.',
          defaultUrl: 'https://images.unsplash.com/photo-1516280440614-37939bbacd6a?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-overlay',
          label: 'Live Broadcast Video Overlay',
          type: 'mockup',
          description: 'Lower-thirds graphic plates and real-time social ticker layouts.',
          defaultUrl: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-banner',
          label: 'YouTube Channel Header Banner',
          type: 'mockup',
          description: 'A wide widescreen layout featuring host typography, schedule details, and custom glow patterns.',
          defaultUrl: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-stories',
          label: 'Instagram Stories Promo Mockup',
          type: 'mockup',
          description: 'Mobile-vertical screen teaser featuring video waveform visualizers and guest portraits.',
          defaultUrl: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-crew-apparel',
          label: 'Studio Crew Staff Hoodie',
          type: 'mockup',
          description: 'Heavyweight organic cotton pullover hoodies printed with white neon ink brand symbols.',
          defaultUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-gear-decals',
          label: 'Branded Production Gear Decals',
          type: 'mockup',
          description: 'Heavy duty matte vinyl sticker sets customized for audio mixers and travel flight cases.',
          defaultUrl: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-lanyard',
          label: 'Press Pass & Crew Lanyard',
          type: 'mockup',
          description: 'Glossy laminate guest badge attached to a heavy woven custom-branded strap.',
          defaultUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-backdrop',
          label: 'Studio Video Backdrop Banner',
          type: 'mockup',
          description: 'Tension-fabric step-and-repeat media wall displaying sponsor slots and core logo grids.',
          defaultUrl: 'https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800&h=600'
        },
        {
          id: 'ramas-mockup-mug',
          label: 'Host & Guest On-Air Mug',
          type: 'mockup',
          description: 'Minimalist matte-black ceramic coffee mugs carrying a laser-etched brand icon.',
          defaultUrl: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=800&h=600'
        }
      ]
    }
  };

  const activeData = projects[activeProject];

  return (
    <div className="w-full text-zinc-300">
      {/* Upper sub-navigation bar for projects */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between border-b border-white/5 pb-6 mb-10 gap-4">
        <div className="flex items-center gap-3">
          <Layers className="w-5 h-5 text-brand" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-500">
            ACTIVE BRAND CASES: 3 SUCCESS STORIES
          </span>
        </div>

        {/* Project Selector Tab Pills */}
        <div className="flex items-center gap-1.5 bg-zinc-950/80 border border-white/5 p-1 rounded-xl w-full md:w-auto overflow-x-auto scrollbar-none">
          {Object.entries(projects).map(([key, data]) => {
            const isSel = activeProject === key;
            return (
              <button
                key={key}
                onClick={() => setActiveProject(key as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all duration-300 shrink-0 ${
                  isSel
                    ? 'bg-brand/10 border border-brand/30 text-brand-light shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                    : 'border border-transparent text-zinc-500 hover:text-zinc-300 hover:bg-white/5'
                }`}
              >
                {key === 'arman' && <Building2 className="w-3.5 h-3.5" />}
                {key === 'semu' && <Coffee className="w-3.5 h-3.5" />}
                {key === 'ramas' && <Radio className="w-3.5 h-3.5" />}
                {data.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Active Branding Case Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeProject}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -15 }}
          transition={{ duration: 0.35 }}
          className="space-y-12"
        >
          {/* Section A: Spacious Minimalist Header Detail */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start bg-zinc-900/10 border border-white/5 rounded-3xl p-6 sm:p-8 lg:p-10">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center gap-2 text-[10px] font-mono tracking-widest text-brand-light uppercase font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Case Study Brand Identity Guide
              </div>
              <h3 className="text-3xl sm:text-4xl font-display font-black text-white tracking-tight">
                {activeData.title}
              </h3>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-2xl font-light">
                {activeData.narrative}
              </p>
            </div>

            <div className="lg:col-span-5 grid grid-cols-2 gap-4 border-t lg:border-t-0 lg:border-l border-white/5 pt-6 lg:pt-0 lg:pl-8 text-xs font-mono">
              <div className="space-y-1">
                <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">Client</span>
                <span className="text-zinc-300 font-semibold">{activeData.client}</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">Industry</span>
                <span className="text-zinc-300 font-semibold">{activeData.industry}</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">Logo Assets</span>
                <span className="text-brand-light font-bold">{activeData.logoCount} Variations</span>
              </div>
              <div className="space-y-1">
                <span className="text-zinc-600 block uppercase font-bold text-[9px] tracking-wider">Mockup Deliverables</span>
                <span className="text-accent-light font-bold">{activeData.mockupCount} Items</span>
              </div>
            </div>
          </div>

          {/* Section B: Logo Variations Grid */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Grid className="w-4 h-4 text-zinc-500" />
              <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                Logo Asset Deliverables ({activeData.logoCount} variations)
              </h4>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeData.logos.map((logo) => (
                <div
                  key={logo.id}
                  className="group relative rounded-2xl border border-white/5 bg-zinc-950/40 hover:bg-zinc-900/20 hover:border-brand/30 transition-all duration-300 p-5 flex flex-col justify-between space-y-4 overflow-hidden"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono text-zinc-500 font-semibold uppercase">
                      {logo.label}
                    </span>
                  </div>

                  <div className="relative aspect-square w-full max-w-[140px] mx-auto rounded-xl bg-zinc-900/60 border border-white/5 flex items-center justify-center p-3 overflow-hidden group-hover:scale-105 transition-transform duration-300">
                    <img
                      src={logo.defaultUrl}
                      alt={logo.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain filter brightness-95 group-hover:brightness-100 transition-all"
                    />

                    {/* Subtle Expand Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none">
                      <div className="bg-zinc-950/85 border border-white/10 p-2 rounded-full shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300 flex items-center gap-1.5 px-3 py-1.5">
                        <Maximize2 className="w-3 h-3 text-brand" />
                        <span className="text-[8px] font-mono font-black tracking-wider text-white">
                          EXPANDED
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-left space-y-1 pt-2 border-t border-white/5">
                    <p className="text-[10px] text-zinc-500 leading-relaxed line-clamp-2">
                      {logo.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section C: Symmetrical Grid of Real Mockup Deliverables */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Image className="w-4 h-4 text-zinc-500" />
                <h4 className="text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                  Stationery & Environment Mockup Grid ({activeData.mockupCount} pieces)
                </h4>
              </div>
              <span className="text-[10px] font-mono text-zinc-500 bg-zinc-900 px-3 py-1 rounded-lg border border-white/5">
                Interact with variants
              </span>
            </div>

            {/* Symmetrical grid with equal-sized, smaller compact cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeData.mockups.map((mockup, index) => (
                <MockupCard
                  key={mockup.id}
                  mockup={mockup}
                  index={index}
                />
              ))}
            </div>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

import React from 'react';
import { 
  User, Gift, Swords, 
  Trophy, ChevronRight, ChevronLeft, Box, 
  LayoutGrid, ShoppingCart, MessageSquare, Flame,
  Smartphone, Watch, Hexagon
} from 'lucide-react';

import upgradeWinsImg from './assets/upgrade-wins.png';
import logoImg from './assets/logo.png';
import openPacksImg from './assets/open-packs.png';
import battleUpgradeImg from './assets/battle-upgrade.png';
import winLuxuryImg from './assets/win-luxury.png';
import dailyFreeCaseImg from './assets/daily-free-case.png';
import battleRewardsImg from './assets/battle-rewards.png';
import depositStreakImg from './assets/deposit-streak.png';

// --- Types ---
interface MysteryBox {
  id: number;
  name: string;
  price: number;
  color: string;
}

interface Battle {
  id: number;
  mode: string;
  players: string[];
  items1: string[];
  items2: string[];
  cost: number;
  unboxed: number;
  status: 'Finished' | 'Live';
}

interface LeaderboardEntry {
  rank: number;
  user: string;
  points: number;
  amount: number;
  prize: string;
  prizeIcon: React.ReactNode;
}

// --- Mock Data ---
const FEATURED_BOXES: MysteryBox[] = [
  { id: 1, name: "Secret Stash", price: 1400, color: "from-blue-500 to-purple-500" },
  { id: 2, name: "Hidden Vault", price: 1400, color: "from-orange-500 to-red-500" },
  { id: 3, name: "Unknown Crate", price: 1400, color: "from-cyan-500 to-blue-500" },
  { id: 4, name: "Unknown Crate", price: 1400, color: "from-purple-500 to-pink-500" },
];

const TOP_BATTLES: Battle[] = [
  { id: 1, mode: "Normal Mode", players: ["p1", "p2", "p3", "p4", "p5"], items1: ["i1", "i2"], items2: ["i3", "i4"], cost: 1400, unboxed: 1400, status: 'Finished' },
  { id: 2, mode: "Normal Mode", players: ["p1", "p2", "p3", "p4", "p5"], items1: ["i1", "i2"], items2: ["i3", "i4"], cost: 1400, unboxed: 1400, status: 'Finished' },
  { id: 3, mode: "Normal Mode", players: ["p1", "p2", "p3", "p4", "p5"], items1: ["i1", "i2", "i3", "i4"], items2: ["i5", "i6"], cost: 1400, unboxed: 1400, status: 'Live' },
];

const LEADERBOARD: LeaderboardEntry[] = [
  { rank: 1, user: "Annette Black", points: 100, amount: 1400, prize: "Ferrari", prizeIcon: <Flame size={14} className="text-cyan-400" /> },
  { rank: 2, user: "Esther Howard", points: 100, amount: 1400, prize: "Luxury Watch", prizeIcon: <Watch size={14} className="text-yellow-400" /> },
  { rank: 3, user: "Brooklyn Simmons", points: 100, amount: 1400, prize: "Luxury Watch", prizeIcon: <Watch size={14} className="text-yellow-400" /> },
  { rank: 4, user: "Jenny Wilson", points: 100, amount: 1400, prize: "Gucci Bags", prizeIcon: <Box size={14} className="text-orange-400" /> },
  { rank: 5, user: "Jane Cooper", points: 100, amount: 1400, prize: "Gucci Bags", prizeIcon: <Box size={14} className="text-orange-400" /> },
  { rank: 6, user: "Jacob Jones", points: 100, amount: 1400, prize: "Ferrari", prizeIcon: <Flame size={14} className="text-cyan-400" /> },
  { rank: 7, user: "Savannah Nguyen", points: 100, amount: 1400, prize: "Luxury Watch", prizeIcon: <Watch size={14} className="text-yellow-400" /> },
  { rank: 8, user: "Ralph Edwards", points: 100, amount: 1400, prize: "iPhone 16", prizeIcon: <Smartphone size={14} className="text-gray-400" /> },
  { rank: 9, user: "Cody Fisher", points: 100, amount: 1400, prize: "iPhone 16", prizeIcon: <Smartphone size={14} className="text-gray-400" /> },
  { rank: 10, user: "Devon Lane", points: 100, amount: 1400, prize: "Ferrari", prizeIcon: <Flame size={14} className="text-cyan-400" /> },
];

const LIVE_DROPS = [
  { id: 1, item: "Watch 2.0", price: 56.00, color: "text-blue-400" },
  { id: 2, item: "Digital VR Box", price: 110.00, color: "text-purple-400" },
  { id: 3, item: "PlayStation 5 VR Set", price: 500.00, color: "text-blue-500" },
  { id: 4, item: "Jumping Sneaker", price: 50.00, color: "text-pink-400" },
  { id: 5, item: "Audi Premium Edition", price: 1400.00, color: "text-yellow-400" },
  { id: 6, item: "Harry Potter Lego", price: 10.00, color: "text-blue-400" },
  { id: 7, item: "Tom Clancy's The D...", price: 15.00, color: "text-green-400" },
  { id: 8, item: "Balenciaga Hourgl...", price: 1400.00, color: "text-purple-500" },
  { id: 9, item: "Flair & Glow", price: 80.00, color: "text-pink-500" },
  { id: 10, item: "Ferrari", price: 5400.00, color: "text-cyan-400" },
];

const CoinIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <div className={`bg-yellow-500 rounded-full flex items-center justify-center text-[10px] text-black font-bold ${className}`}>
    C
  </div>
);

// --- Icons ---
const TelegramIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M21.68 3.05C21.68 3.05 23.28 2.45 23.13 4.2C23.08 4.9 22.63 7.55 22.28 10.55L21.13 17.6C21.13 17.6 21.03 18.35 20.48 18.5C19.93 18.65 19.08 18.35 18.83 18.15L15.33 15.55L12.03 12.35L15.73 9.05C16.18 8.65 16.63 7.75 14.83 8.95L8.98 12.7L5.43 11.6C5.43 11.6 4.88 11.4 4.88 10.95C4.88 10.5 5.58 10.25 5.58 10.25L20.33 4.65C20.33 4.65 21.68 4.05 21.68 3.05Z" fill="currentColor"/>
  </svg>
);

const XIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
  </svg>
);

const DiscordIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

const Navbar = () => (
  <nav className="flex items-center justify-between px-6 py-3 bg-[#0D0F1A] border-b border-gray-800 sticky top-0 z-50">
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-2">
        <img src={logoImg} alt="Cop Them logo" className="h-8" />
      </div>
      <div className="hidden lg:flex gap-6 text-sm font-medium text-gray-400">
        <a href="#" className="flex items-center gap-2 text-blue-400 hover:text-white transition">
          <Box size={18} /> Mystery Box
        </a>
        <a href="#" className="flex items-center gap-2 hover:text-white transition">
          <Swords size={18} /> Battles
        </a>
        <div className="flex items-center gap-2 hover:text-white transition cursor-pointer">
          <LayoutGrid size={18} /> Games
          <ChevronRight size={14} className="rotate-90" />
        </div>
        <a href="#" className="flex items-center gap-2 hover:text-white transition">
          <Trophy size={18} /> Leaderboards
        </a>
        <a href="#" className="flex items-center gap-2 hover:text-white transition">
          <Gift size={18} /> Rewards
        </a>
      </div>
    </div>
    
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-2 bg-[#1A1D2B] px-3 py-1.5 rounded-lg text-sm text-white font-bold border border-gray-700">
        <div className="w-4 h-4 bg-yellow-500 rounded-full flex items-center justify-center text-[10px] text-black">C</div>
        <span>22,230.00</span>
        <button className="ml-2 bg-blue-600 text-white w-5 h-5 flex items-center justify-center rounded-md hover:bg-blue-500">+</button>
      </div>
      <div className="relative p-2 text-gray-400 hover:text-white cursor-pointer bg-[#1A1D2B] rounded-lg border border-gray-700">
        <ShoppingCart size={18} />
      </div>
      <div className="flex items-center gap-3 bg-[#1A1D2B] pl-1 pr-3 py-1 rounded-lg border border-gray-700 cursor-pointer">
        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Robert" alt="Avatar" className="w-8 h-8 rounded-lg bg-orange-400" />
        <div className="flex flex-col">
            <span className="text-xs font-bold text-white leading-none">Robert Fox</span>
            <ChevronRight size={12} className="rotate-90 text-gray-500 self-end" />
        </div>
      </div>
    </div>
  </nav>
);

const RightSidebar = () => (
  <aside className="hidden xl:flex flex-col w-72 bg-[#0D0F1A] border-l border-gray-800 h-screen sticky top-0">
    <div className="flex border-b border-gray-800">
        <button className="flex-1 py-3 text-sm font-bold text-gray-500 hover:text-white transition">Chat</button>
        <button className="flex-1 py-3 text-sm font-bold text-white border-b-2 border-blue-500 bg-[#141726]">Live Drop</button>
        <button className="p-3 text-gray-500 hover:text-white"><ChevronRight size={18} /></button>
    </div>
    <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
      {LIVE_DROPS.map((drop) => (
        <div key={drop.id} className="bg-[#141726] p-2 rounded-xl flex items-center gap-3 border border-gray-800/50 hover:border-blue-500/30 transition cursor-pointer group">
          <div className="w-12 h-12 bg-[#0D0F1A] rounded-lg flex items-center justify-center relative overflow-hidden">
             <div className={`absolute inset-0 bg-gradient-to-br ${drop.id % 2 === 0 ? 'from-blue-500/10' : 'from-purple-500/10'} opacity-50`}></div>
             <Box size={24} className="text-gray-600 group-hover:text-blue-400 transition" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[13px] font-bold text-white truncate">{drop.item}</div>
            <div className="flex items-center gap-1 mt-0.5">
               <CoinIcon className="w-3 h-3" />
               <span className="text-[11px] font-bold text-blue-400">{drop.price.toFixed(2)}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </aside>
);

export default function Homepage() {
  return (
    <div className="bg-[#08090F] min-h-screen font-sans text-gray-300 flex flex-col selection:bg-blue-500/30">
      <Navbar />
      
      <div className="flex flex-1">
        
        {/* Main Content Area */}
        <main className="flex-1 overflow-x-hidden">
          
          <div className="px-6 py-6 space-y-12">
            
            {/* Hero Section */}
            <section className="relative rounded-3xl overflow-hidden bg-[#0D0F1A] border border-blue-500/10">
              <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden pointer-events-none">
                 <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full"></div>
                 <div className="relative flex justify-center items-center h-full">
                    {/* Glowing Box Placeholder */}
                    <div className="relative w-64 h-64">
                         <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse"></div>
                         <div className="w-full h-full bg-gradient-to-br from-blue-400 to-purple-600 rounded-2xl rotate-12 shadow-2xl flex items-center justify-center">
                            <Box size={80} className="text-white -rotate-12" />
                         </div>
                         {/* Floating smaller items */}
                         <div className="absolute -top-10 -right-10 w-20 h-20 bg-purple-500/40 rounded-xl blur-sm -rotate-6"></div>
                         <div className="absolute -bottom-8 -left-8 w-16 h-16 bg-blue-400/30 rounded-lg blur-sm rotate-12"></div>
                    </div>
                 </div>
              </div>
              
              <div className="relative z-10 p-10 md:p-16 max-w-2xl">
                <h3 className="text-xl font-medium text-white mb-2">Dare to Discover</h3>
                <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
                  What's in the Box?<br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Mystery Awaits!</span>
                </h1>
                <p className="text-gray-400 text-lg mb-10 max-w-md leading-relaxed">
                  Unbox Luxury. Battle for More. Upgrade Without Limits
                </p>
                <div className="flex flex-wrap gap-4">
                  <button className="bg-blue-500 hover:bg-blue-400 text-[#08090F] font-bold py-4 px-10 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.4)] transition-all transform hover:scale-[1.02]">
                    Open Now
                  </button>
                  <button className="bg-[#1A1D2B] hover:bg-[#252a3d] text-white font-bold py-4 px-10 rounded-xl border border-gray-700 transition-all">
                    Join a Pack Battle
                  </button>
                </div>
              </div>
            </section>

            {/* Featured Boxes */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <LayoutGrid className="text-blue-500" size={24} />
                  <h2 className="text-2xl font-bold text-white">Featured Boxes</h2>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex gap-2">
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#141726] border border-gray-800 text-gray-500 hover:text-white transition"><ChevronLeft size={20} /></button>
                    <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-[#141726] border border-gray-800 text-gray-500 hover:text-white transition"><ChevronRight size={20} /></button>
                  </div>
                  <button className="text-sm font-bold text-gray-400 hover:text-white transition px-4 py-2 rounded-lg bg-[#141726] border border-gray-800">View More</button>
                </div>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {FEATURED_BOXES.map((box) => (
                  <div key={box.id} className="group bg-[#0D0F1A] border border-gray-800 hover:border-blue-500/50 rounded-2xl p-6 transition-all hover:-translate-y-2 cursor-pointer relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <div className="aspect-square bg-[#141726] rounded-2xl mb-6 flex items-center justify-center relative overflow-hidden">
                       <div className={`absolute w-32 h-32 bg-gradient-to-br ${box.color} opacity-20 blur-2xl`}></div>
                       <Gift size={64} className="text-white/20 group-hover:text-white/40 transition-all group-hover:scale-110" />
                       <div className="absolute inset-0 bg-gradient-to-t from-[#0D0F1A]/80 to-transparent"></div>
                    </div>
                    <h3 className="font-bold text-white text-lg mb-4 text-center">{box.name}</h3>
                    <div className="flex items-center justify-center gap-2">
                      <span className="text-xs text-gray-500 font-bold uppercase tracking-wider">Open for</span>
                      <div className="flex items-center gap-1.5 bg-[#141726] px-3 py-1.5 rounded-lg border border-gray-800">
                        <CoinIcon />
                        <span className="text-sm font-bold text-blue-400">{box.price}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Top Battles */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Swords className="text-blue-500" size={24} />
                  <h2 className="text-2xl font-bold text-white">Top Battles</h2>
                </div>
                <button className="text-sm font-bold text-gray-400 hover:text-white transition px-4 py-2 rounded-lg bg-[#141726] border border-gray-800">View Battles</button>
              </div>
              
              <div className="space-y-4">
                {TOP_BATTLES.map((battle) => (
                  <div key={battle.id} className="bg-[#0D0F1A] rounded-2xl p-4 flex flex-wrap lg:flex-nowrap items-center justify-between gap-6 border border-gray-800 hover:bg-[#111422] transition group">
                     <div className="flex items-center gap-6">
                        <div className="px-4 py-2 bg-[#141726] rounded-lg text-xs font-bold text-white whitespace-nowrap">
                            {battle.mode}
                        </div>
                        <div className="flex -space-x-2">
                            {[1,2,3,4,5].map((i) => (
                                <img key={i} src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${i+battle.id*10}`} alt="avatar" className="w-8 h-8 rounded-full border-2 border-[#0D0F1A] bg-gray-700" />
                            ))}
                        </div>
                     </div>

                     <div className="flex items-center gap-4 flex-1 justify-center">
                        <div className="flex gap-2">
                           <div className="w-12 h-12 bg-[#141726] rounded-lg border border-gray-800 flex items-center justify-center"><Gift size={20} className="text-blue-500/50" /></div>
                           <div className="w-12 h-12 bg-[#141726] rounded-lg border border-gray-800 flex items-center justify-center"><Gift size={20} className="text-purple-500/50" /></div>
                        </div>
                        <div className="w-px h-10 bg-gray-800 mx-2 hidden md:block"></div>
                        <div className="flex gap-2">
                           <div className="w-12 h-12 bg-[#141726] rounded-lg border border-gray-800 flex items-center justify-center"><Gift size={20} className="text-orange-500/50" /></div>
                           <div className="w-12 h-12 bg-[#141726] rounded-lg border border-gray-800 flex items-center justify-center"><Gift size={20} className="text-pink-500/50" /></div>
                        </div>
                     </div>

                     <div className="flex items-center gap-8">
                        <div className="flex items-center gap-2 bg-[#141726]/50 px-3 py-1.5 rounded-lg border border-gray-800/50">
                           <User size={14} className="text-blue-400" />
                           <span className="text-xs font-bold text-gray-300">2/15</span>
                        </div>
                        <div className="flex flex-col items-end min-w-[100px]">
                           <div className="flex items-center gap-2 text-xs font-bold text-gray-500 mb-1">
                              Battle Cost: <CoinIcon /> <span className="text-white">{battle.cost}</span>
                           </div>
                           <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                              Unboxed: <CoinIcon /> <span className="text-white">{battle.unboxed}</span>
                           </div>
                        </div>
                        <button className={`px-6 py-2.5 rounded-xl font-bold text-sm transition-all min-w-[120px] ${battle.status === 'Finished' ? 'bg-[#1A1D2B] text-white border border-gray-700 hover:bg-gray-800' : 'bg-blue-500 text-[#08090F] shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:scale-105'}`}>
                           {battle.status === 'Finished' ? (
                               <div className="flex items-center gap-2 justify-center"><Swords size={16} /> Finished</div>
                           ) : 'View Battles'}
                        </button>
                     </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Rewards Section */}
            <section>
              <div className="flex items-center gap-3 mb-8">
                <Gift className="text-blue-500" size={24} />
                <h2 className="text-2xl font-bold text-white">Rewards</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Daily Free Case */}
                <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                    <img src={dailyFreeCaseImg} alt="Daily Free Case" className="w-full h-auto object-cover" style={{ marginTop: '-2.5rem' }} />
                </div>

                {/* Battle Rewards */}
                <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                    <img src={battleRewardsImg} alt="Battle Rewards" className="w-full h-auto object-cover -mt-3.5" />
                </div>

                {/* Deposit Streak */}
                <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                    <img src={depositStreakImg} alt="Deposit Streak" className="w-full h-auto object-cover" />
                </div>

              </div>
            </section>

            {/* Leaderboard */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <Trophy className="text-blue-500" size={24} />
                  <h2 className="text-2xl font-bold text-white">Leaderboards</h2>
                </div>
                <button className="text-sm font-bold text-gray-400 hover:text-white transition px-4 py-2 rounded-lg bg-[#141726] border border-gray-800">View All</button>
              </div>
              
              <div className="bg-[#0D0F1A] rounded-3xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-[#141726] text-[11px] font-bold uppercase tracking-wider text-gray-500">
                            <tr>
                                <th className="px-8 py-5">#</th>
                                <th className="px-4 py-5">Player</th>
                                <th className="px-4 py-5">Points</th>
                                <th className="px-4 py-5">Amount</th>
                                <th className="px-4 py-5">Prize</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800/50">
                            {LEADERBOARD.map((entry) => (
                                <tr key={entry.rank} className="hover:bg-[#141726]/30 transition group">
                                    <td className="px-8 py-4 font-bold text-gray-400">{entry.rank}</td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-3">
                                            <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${entry.user}`} alt="avatar" className="w-8 h-8 rounded-lg bg-gray-800" />
                                            <span className="font-bold text-gray-200 group-hover:text-white">{entry.user}</span>
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-1.5 font-bold text-gray-300">
                                           <div className="w-4 h-4 rounded-full border border-gray-600 flex items-center justify-center text-[8px]">+</div>
                                           {entry.points}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2 font-bold text-gray-200">
                                            <CoinIcon />
                                            {entry.amount.toLocaleString()}
                                        </div>
                                    </td>
                                    <td className="px-4 py-4">
                                        <div className="flex items-center gap-2 font-bold text-gray-400">
                                            <div className="w-8 h-8 bg-[#141726] rounded-lg flex items-center justify-center border border-gray-800 group-hover:border-blue-500/30">
                                                {entry.prizeIcon}
                                            </div>
                                            <span className="text-xs">{entry.prize}</span>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
              </div>
            </section>

            {/* Upgrade Your Wins */}
            <section className="bg-gradient-to-b from-[#0D0F1A] to-[#08090F] rounded-[40px] border border-blue-500/10 p-12 text-center relative overflow-hidden">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"></div>
                <h4 className="text-blue-400 font-bold uppercase tracking-widest text-sm mb-4">Upgrade Your Wins</h4>
                <h2 className="text-4xl font-extrabold text-white mb-6">Cop Something Bigger.</h2>
                <p className="text-gray-400 mb-12 max-w-xl mx-auto leading-relaxed">
                    Trade in your unboxed items to move up tiers — from sneakers to luxury cars.
                </p>
                
                <div className="flex justify-center items-center mb-12">
                   <img src={upgradeWinsImg} alt="Upgrade Your Wins" className="max-w-full h-auto" />
                </div>
                
                <button className="bg-blue-500 hover:bg-blue-400 text-[#08090F] font-bold py-4 px-12 rounded-xl shadow-[0_0_30px_rgba(59,130,246,0.3)] transition-all transform hover:scale-105">
                    Upgrade Now
                </button>
            </section>

            {/* How It Works */}
            <section className="py-12">
              <div className="flex items-center gap-3 mb-12 justify-start">
                <MessageSquare className="text-blue-500" size={28} />
                <h2 className="text-3xl font-extrabold text-white">How it Works?</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                 
                 {/* Open Packs */}
                 <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                     <img src={openPacksImg} alt="Open Packs" className="w-full h-auto object-cover" />
                 </div>

                 {/* Battle & Upgrade */}
                 <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                     <img src={battleUpgradeImg} alt="Battle & Upgrade" className="w-full h-auto object-cover" />
                 </div>

                 {/* Win Luxury Rewards */}
                 <div className="rounded-2xl overflow-hidden cursor-pointer hover:-translate-y-2 transition-transform">
                     <img src={winLuxuryImg} alt="Win Luxury Rewards" className="w-full h-auto object-cover" />
                 </div>

              </div>
              <div className="flex justify-center">
                <button className="bg-blue-500 hover:bg-blue-400 text-[#08090F] font-bold py-4 px-12 rounded-xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                    Start Now
                </button>
              </div>
            </section>

            {/* Bottom Banner */}
            <section className="relative rounded-[40px] overflow-hidden bg-[#0D0F1A] border border-blue-500/10">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-transparent"></div>
              <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-500/10 blur-[120px] rounded-full -mr-40 -mt-40"></div>
              <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
                 <div className="flex-1">
                    <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
                        From Mystery to Luxury,<br />
                        <span className="text-blue-400">Make It Yours Today!</span>
                    </h2>
                    <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                        Every pack holds a shot at something extraordinary. Sneakers, Rolexes, even supercars — Cop Them gives you the chance to turn mystery into luxury.
                    </p>
                 </div>
                 <div className="flex gap-4 flex-wrap justify-center">
                    <button className="bg-blue-500 hover:bg-blue-400 text-[#08090F] font-bold py-4 px-10 rounded-xl transition-all shadow-lg">
                        Open a Box
                    </button>
                    <button className="bg-[#1A1D2B] hover:bg-gray-800 text-white font-bold py-4 px-10 rounded-xl border border-gray-700 transition-all">
                        Sign Up Free
                    </button>
                 </div>
              </div>
            </section>

            {/* Next Page Button */}
            <div className="flex justify-center pb-4">
               <button className="group relative flex items-center justify-center text-blue-500 hover:text-blue-400 transition-colors">
                  <Hexagon size={32} strokeWidth={1.5} className="transition-transform group-hover:scale-110" />
                  <ChevronRight size={16} className="absolute" strokeWidth={2.5} />
               </button>
            </div>

          </div>

        </main>

        {/* Right Sidebar */}
        <RightSidebar />
        
      </div>

      {/* Footer spans full width */}
      <footer className="border-t border-gray-800/50 bg-[#0D0F1A] px-12 py-20 text-center">
         <div className="max-w-7xl mx-auto flex flex-col items-center">
             <div className="grid grid-cols-1 md:grid-cols-3 gap-16 mb-20 w-full justify-items-center">
                 <div className="space-y-6 flex flex-col items-center max-w-xs">
                     <div className="flex items-center gap-2 justify-center">
                        <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
                            <Box size={24} className="text-white" />
                        </div>
                        <span className="text-2xl font-bold text-white tracking-tight uppercase">COP THEM</span>
                     </div>
                     <p className="text-gray-500 text-sm leading-relaxed">
                        Cop Them is a virtual mystery box platform where users can open digital packs containing premium rewards like designer goods, luxury watches, high-end cars, and more. With exciting features like pack battles and a customizable upgrade system, Cop Them delivers a fun and thrilling way to chase exclusive prizes.
                     </p>
                     <div className="flex gap-4 justify-center">
                         <div className="w-10 h-10 rounded-full bg-[#141726] border border-gray-800 flex items-center justify-center text-gray-500 hover:text-white transition-colors cursor-pointer" title="Telegram">
                            <TelegramIcon size={18} />
                         </div>
                         <div className="w-10 h-10 rounded-full bg-[#141726] border border-gray-800 flex items-center justify-center text-gray-500 hover:text-white transition-colors cursor-pointer" title="X">
                            <XIcon size={16} />
                         </div>
                         <div className="w-10 h-10 rounded-full bg-[#141726] border border-gray-800 flex items-center justify-center text-gray-500 hover:text-white transition-colors cursor-pointer" title="Discord">
                            <DiscordIcon size={18} />
                         </div>
                     </div>
                 </div>
                 
                 <div className="flex flex-col items-center">
                     <h4 className="text-white font-bold mb-8 text-lg">Platform</h4>
                     <ul className="space-y-4 text-gray-500 text-sm">
                         {["Mystery Box", "Battles", "Games", "Leaderboards", "Rewards", "FAQ's", "Privacy Policy"].map((link) => (
                             <li key={link}><a href="#" className="hover:text-blue-400 transition-colors">{link}</a></li>
                         ))}
                     </ul>
                 </div>
                 
                 <div className="flex flex-col items-center">
                     <h4 className="text-white font-bold mb-8 text-lg">Supported Games</h4>
                     <div className="flex gap-16 text-gray-500 text-sm justify-center">
                        <div className="flex flex-col gap-4">
                            {["Six Siege", "APEX", "DayZ", "Rust", "EFT Tarkov", "Warzone", "GTA 5", "Valorant", "Overwatch 2", "Squad"].map((game) => (
                                <a key={game} href="#" className="hover:text-blue-400 transition-colors">{game}</a>
                            ))}
                        </div>
                        <div className="flex flex-col gap-4">
                            {["EFT Tarkov", "Warzone", "GTA 5", "Valorant", "Overwatch 2", "Squad"].map((game, i) => (
                                <a key={`${game}-${i}`} href="#" className="hover:text-blue-400 transition-colors">{game}</a>
                            ))}
                        </div>
                     </div>
                 </div>
             </div>
             
             <div className="pt-10 border-t border-gray-800/50 w-full flex justify-center items-center">
                 <p className="text-gray-600 text-[13px]">Copyright © by Cop Them</p>
             </div>
         </div>
      </footer>
    </div>
  );
}

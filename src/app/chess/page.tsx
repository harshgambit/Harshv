"use client";
import { motion } from "framer-motion";
import { SiLichess, SiChessdotcom } from "react-icons/si";

export default function Chess() {
  const usernames = [
    { 
      platform: "Lichess", 
      id: "ltharsh", 
      icon: <SiLichess />, 
      color: "#ffffff",
      link: "https://lichess.org/@/ltharsh"
    },
    { 
      platform: "Chess.com", 
      id: "colharshvardhan", 
      icon: <SiChessdotcom />, 
      color: "#81b64c",
      link: "https://www.chess.com/member/colharshvardhan"
    },
  ];

  return (
    <main className="min-h-screen bg-[#080808] text-white pt-24 sm:pt-32 lg:pt-40 px-4 sm:px-6 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-14 lg:gap-20 items-start">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <h2 className="text-[#f59e0b] font-mono text-sm tracking-widest mb-6">THE STRATEGIST</h2>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black uppercase leading-[1.05] sm:leading-tight mb-8 sm:mb-12">
            Grandmaster <br />
            <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>Thinking</span>
          </h1>
          <p className="text-base sm:text-lg lg:text-xl text-gray-400 leading-relaxed mb-10 sm:mb-12 max-w-prose">
            My development philosophy is rooted in the 64 squares. 
            <strong> Pattern recognition, calculation, and positional play</strong>—these aren&apos;t just chess terms; they are how I structure algorithms.
          </p>
          
          <div className="space-y-6">
            {/* FIDE Official ID */}
            <div className="inline-block border border-[#f59e0b]/30 p-5 sm:p-6 lg:p-8 rounded-lg bg-[#f59e0b]/5 w-full md:w-auto">
              <p className="text-xs uppercase text-[#f59e0b] mb-2 tracking-widest">FIDE Official ID</p>
              <p className="text-3xl sm:text-4xl lg:text-6xl font-mono text-white break-all sm:break-normal">537048953</p>
            </div>

            {/* Platform Usernames */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-4 mt-6 sm:mt-8">
              {usernames.map((user) => (
                <a 
                  key={user.platform}
                  href={user.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 sm:gap-4 bg-white/5 border border-white/10 px-4 sm:px-6 py-3 sm:py-4 rounded-xl hover:bg-white/10 transition-all group w-full sm:w-auto"
                >
                  <div className="text-2xl group-hover:scale-110 transition-transform" style={{ color: user.color }}>
                    {user.icon}
                  </div>
                  <div>
                    <p className="text-[10px] uppercase text-zinc-500 tracking-widest">{user.platform}</p>
                    <p className="text-sm font-mono font-bold">{user.id}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="h-full flex items-center justify-center relative mt-6 md:mt-0">
          <div className="w-40 h-40 sm:w-56 sm:h-56 lg:w-64 lg:h-64 border-4 border-white/10 rotate-45 relative">
            <div className="absolute inset-0 bg-[#f59e0b] blur-[60px] sm:blur-[80px] opacity-20 animate-pulse"></div>
            <div className="absolute inset-4 border border-white/20"></div>
          </div>
        </div>
      </div>
    </main>
  );
}
// "use client";
// import { useEffect, useState } from "react";
// import { motion } from "framer-motion";
// import { Chessboard } from "react-chessboard";
// import { Chess } from "chess.js";
// import { fetchLichess, fetchChessCom } from "@/lib/chess";

// // Interfaces for Type Safety
// interface ChessPlatformData {
//   moves?: string;
//   pgn?: string;
//   status?: string;
//   players?: { black?: { user?: { name: string } } };
//   white?: { username: string };
// }

// export default function ChessPage() {
//   const [liGame, setLiGame] = useState(new Chess());
//   const [ccGame, setCcGame] = useState(new Chess());
//   const [data, setData] = useState<{ li: ChessPlatformData | null; cc: ChessPlatformData | null }>({ li: null, cc: null });

//   useEffect(() => {
//     async function init() {
//       const [li, cc] = await Promise.all([fetchLichess(), fetchChessCom()]);
//       if (li?.moves) {
//         const g = new Chess();
//         g.loadPgn(li.moves);
//         setLiGame(g);
//       }
//       if (cc?.pgn) {
//         const g = new Chess();
//         g.loadPgn(cc.pgn);
//         setCcGame(g);
//       }
//       setData({ li, cc });
//     }
//     init();
//   }, []);

//   return (
//     <main className="min-h-screen pt-40 pb-20 px-6 lg:px-24 bg-[#080808] text-white">
//       {/* SECTION 1: YOUR CUSTOM DESIGN HERO */}
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-20 mb-32">
//         <motion.div 
//           initial={{ opacity: 0, x: -30 }} 
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h2 className="text-[#f59e0b] font-mono text-sm tracking-widest mb-6 uppercase">The Strategist</h2>
//           <h1 className="text-6xl md:text-7xl font-black uppercase leading-tight mb-12">
//             Grandmaster <br/> 
//             <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,0.3)" }}>Thinking</span>
//           </h1>
//           <p className="text-xl text-gray-400 leading-relaxed mb-12 max-w-xl">
//             My development philosophy is rooted in the 64 squares. 
//             <span className="text-white"> Pattern recognition, calculation, and positional play</span>—these aren't just chess terms; they are how I structure algorithms.
//           </p>
          
//           {/* FIDE Official ID Card */}
//           <div className="inline-block border border-[#f59e0b]/30 p-8 rounded-2xl bg-[#f59e0b]/5 backdrop-blur-sm">
//             <p className="text-xs uppercase text-[#f59e0b] mb-2 tracking-widest font-bold">FIDE Official ID</p>
//             <p className="text-5xl md:text-6xl font-mono text-white tracking-tighter">537048953</p>
//           </div>
//         </motion.div>

//         {/* Abstract Visual Shape from your code */}
//         <div className="hidden md:flex items-center justify-center relative">
//           <div className="w-64 h-64 border-4 border-white/10 rotate-45 relative">
//             <div className="absolute inset-0 bg-[#f59e0b] blur-[80px] opacity-20 animate-pulse"></div>
//             <div className="absolute inset-4 border border-white/20"></div>
//           </div>
//           <div className="absolute font-mono text-[10px] text-zinc-500 uppercase tracking-[1em] rotate-90 right-0">
//             Strategic Logic
//           </div>
//         </div>
//       </div>

//       {/* SECTION 2: LIVE BOARDS (Lichess & Chess.com) */}
//       <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        
//         {/* Lichess Module */}
//         <motion.div 
//           whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }}
//           className="bg-zinc-900/20 border border-zinc-800 p-8 rounded-3xl"
//         >
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h3 className="text-xl font-bold uppercase italic">Lichess Live</h3>
//               <p className="text-xs font-mono text-zinc-500">User: ltharsh</p>
//             </div>
//             <div className="bg-emerald-500/10 text-emerald-500 text-[10px] px-3 py-1 rounded-full border border-emerald-500/20 font-bold uppercase">
//               Live Feed
//             </div>
//           </div>
//           <div className="aspect-square rounded-xl overflow-hidden border border-zinc-700 shadow-2xl">
//             <Chessboard 
//               position={liGame.fen()} 
//               arePiecesDraggable={false}
//               customDarkSquareStyle={{ backgroundColor: "#111111" }}
//               customLightSquareStyle={{ backgroundColor: "#1a1a1a" }}
//             />
//           </div>
//         </motion.div>

//         {/* Chess.com Module */}
//         <motion.div 
//           whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: 20 }}
//           className="bg-zinc-900/20 border border-zinc-800 p-8 rounded-3xl"
//         >
//           <div className="flex justify-between items-center mb-8">
//             <div>
//               <h3 className="text-xl font-bold uppercase italic text-zinc-400">Chess.com Archive</h3>
//               <p className="text-xs font-mono text-zinc-600">User: colharshvardhan</p>
//             </div>
//             <div className="bg-zinc-800 text-zinc-500 text-[10px] px-3 py-1 rounded-full border border-zinc-700 font-bold uppercase">
//               Monthly Sync
//             </div>
//           </div>
//           <div className="aspect-square rounded-xl overflow-hidden border border-zinc-800 opacity-60 grayscale hover:grayscale-0 hover:opacity-100 transition-all duration-700">
//             <Chessboard 
//               position={ccGame.fen()} 
//               arePiecesDraggable={false}
//               customDarkSquareStyle={{ backgroundColor: "#0a0a0a" }}
//               customLightSquareStyle={{ backgroundColor: "#151515" }}
//             />
//           </div>
//         </motion.div>

//       </div>
//     </main>
//   );
// }
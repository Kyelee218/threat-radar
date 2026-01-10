'use client';

import { useEffect, useState } from 'react';
import { 
  ShieldAlert, Activity, Wifi, Lock, Terminal, Radio, Cpu, Globe 
} from 'lucide-react';

const LOG_MESSAGES = [
  "ROOT_ACCESS: GRANTED",
  "INJECTING_PAYLOAD...",
  "BYPASSING_FIREWALL...",
  "DOWNLOADING: 45TB",
  "DECRYPTING_HASH...",
  "PING: 1ms // LOCALHOST",
  "TRACE_COMPLETE"
];

export default function ThreatMap() {
  const [logs, setLogs] = useState<string[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      const newLog = `[${new Date().toLocaleTimeString()}] ${LOG_MESSAGES[Math.floor(Math.random() * LOG_MESSAGES.length)]}`;
      setLogs(prev => [newLog, ...prev].slice(0, 8));
    }, 800);
    return () => clearInterval(interval);
  }, []);

  if (!mounted) return null;

  return (
    <div className="relative w-full h-screen bg-black overflow-hidden font-mono text-green-500 selection:bg-green-500 selection:text-black flex flex-col">
      
      {/* --- FONDO (GRID ANIMADO) --- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-green-900/10 to-green-900/20" />
        <div className="absolute inset-0 perspective-grid opacity-30" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.1)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] bg-[length:100%_4px,6px_100%]" />
      </div>

      {/* --- HEADER --- */}
      <header className="relative z-50 h-14 shrink-0 bg-black/90 border-b border-green-500/30 flex items-center justify-between px-4 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="border border-green-500 p-1 rounded bg-green-500/10 animate-pulse">
            <Radio size={16} className="text-green-400" />
          </div>
          <div>
            <h1 className="text-base font-bold tracking-[0.2em] text-white leading-none">
              NET<span className="text-green-500">RUNNER</span>
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-4 text-green-400">
           <div className="flex gap-3 border-l border-green-900 pl-4">
             <Wifi size={16} />
             <Lock size={16} />
           </div>
        </div>
      </header>

      {/* --- MAIN BODY (GRID FORZADO) --- */}
      {/* CAMBIO CLAVE: 'grid-cols-4' sin prefijos. Siempre será horizontal. */}
      <main className="relative z-10 flex-1 w-full grid grid-cols-4 gap-2 p-2 overflow-hidden items-center">
        
        {/* COLUMNA 1: LOGS (Izquierda - Ocupa 1 espacio) */}
        <div className="col-span-1 flex flex-col justify-center h-full pointer-events-auto">
          <div className="bg-black/70 border border-green-500/30 p-2 rounded w-full backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-2 border-b border-green-900/50 pb-1 text-green-400">
              <Terminal size={12} />
              <span className="text-[9px] font-bold tracking-widest">FEED</span>
            </div>
            <div className="space-y-1 font-mono text-[9px] leading-tight overflow-hidden">
              {logs.map((log, i) => (
                <div key={i} className="flex gap-1 truncate">
                  <span className="text-green-700 shrink-0">{'>'}</span>
                  <span className={`truncate ${i === 0 ? 'text-white font-bold' : 'text-green-600'}`}>{log}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUMNA 2 y 3: RADAR (Centro - Ocupa 2 espacios) */}
        <div className="col-span-2 h-full flex items-center justify-center relative pointer-events-none">
            {/* Círculos ajustados para que no se salgan */}
            <div className="absolute w-[220px] h-[220px] lg:w-[400px] lg:h-[400px] border border-green-500/20 rounded-full animate-spin-slow" />
            <div className="absolute w-[140px] h-[140px] lg:w-[280px] lg:h-[280px] border border-green-500/30 rounded-full" />
            <div className="absolute w-[60px] h-[60px] lg:w-[140px] lg:h-[140px] border border-green-500/50 rounded-full border-dashed flex items-center justify-center bg-green-500/5">
                <Globe size={24} className="text-white drop-shadow-[0_0_15px_rgba(0,255,0,0.8)] animate-pulse" />
            </div>
            <div className="absolute w-full h-[1px] bg-green-500/20" />
            <div className="absolute w-[1px] h-full bg-green-500/20" />
        </div>

        {/* COLUMNA 4: STATS (Derecha - Ocupa 1 espacio) */}
        <div className="col-span-1 flex flex-col justify-center items-end gap-2 h-full pointer-events-auto">
          <HUDBox label="CPU" value="98%" icon={<Cpu size={12}/>} color="text-red-500" />
          <HUDBox label="NET" value="45TB" icon={<Activity size={12}/>} color="text-green-400" />
          <HUDBox label="ALRT" value="HIGH" icon={<ShieldAlert size={12}/>} color="text-yellow-400" border="border-yellow-500/50" />
        </div>

      </main>

      {/* FOOTER */}
      <footer className="relative z-50 h-6 shrink-0 w-full flex justify-end px-4 pb-1 text-[8px] text-green-800 font-bold tracking-[0.2em] uppercase">
         <span className="animate-pulse">System Compromised</span>
      </footer>

      <style jsx global>{`
        .perspective-grid {
          background-image: 
            linear-gradient(to right, rgba(0, 255, 65, 0.1) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0, 255, 65, 0.1) 1px, transparent 1px);
          background-size: 40px 40px;
          transform: perspective(300px) rotateX(60deg) translateY(-50px) translateZ(-100px);
          animation: grid-move 10s linear infinite;
        }
        @keyframes grid-move {
          0% { background-position: 0 0; }
          100% { background-position: 0 40px; }
        }
        .animate-spin-slow {
            animation: spin 20s linear infinite;
        }
        @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

const HUDBox = ({ label, value, icon, color, border = "border-green-500/30" }: any) => (
  <div className={`bg-black/60 backdrop-blur border ${border} p-1.5 rounded flex justify-between items-center w-full max-w-[140px] shadow-lg`}>
    <div>
      <p className="text-[8px] text-gray-500 tracking-wider mb-0.5">{label}</p>
      <p className={`text-xs font-bold ${color} tracking-widest`}>{value}</p>
    </div>
    <div className={`p-1 bg-white/5 rounded ${color} opacity-80`}>
        {icon}
    </div>
  </div>
);
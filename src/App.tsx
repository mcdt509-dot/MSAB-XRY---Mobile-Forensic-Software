import React, { useState, useEffect, useRef } from 'react';
import { 
  Smartphone, 
  ShieldCheck, 
  Zap, 
  Search, 
  Settings, 
  Menu, 
  ChevronRight, 
  LayoutDashboard, 
  Database, 
  FileText, 
  Lock,
  Wifi,
  Battery,
  AlertTriangle,
  HardDrive,
  Users,
  MessageSquare,
  Clock,
  MoreVertical,
  Download,
  Activity,
  Cpu,
  Fingerprint
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- High Density UI Components ---

const Navbar = () => (
  <nav className="h-14 bg-white border-b border-app-border flex items-center justify-between px-6 shrink-0 sticky top-0 z-50">
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 bg-brand-primary rounded flex items-center justify-center text-white">
          <Fingerprint size={20} />
        </div>
        <span className="font-bold text-lg tracking-tight text-text-main">XRY <span className="text-brand-primary uppercase italic">Forensic</span></span>
      </div>
      <div className="hidden md:flex items-center gap-4 text-sm font-medium">
        <a href="#" className="nav-link nav-link-active">Dashboard</a>
        <a href="#" className="nav-link">Extraction</a>
        <a href="#" className="nav-link">Analysis</a>
        <a href="#" className="nav-link">Reporting</a>
      </div>
    </div>
    <div className="flex items-center gap-4">
      <div className="px-3 py-1 bg-brand-accent/10 text-brand-accent text-xs font-bold rounded-full border border-brand-accent/20">LIVE SCAN ACTIVE</div>
      <div className="w-8 h-8 bg-slate-100 rounded-full border border-app-border flex items-center justify-center text-text-muted">
        <Users size={16} />
      </div>
    </div>
  </nav>
);

const Sidebar = () => (
  <aside className="w-68 bg-white border border-app-border rounded-xl flex flex-col overflow-hidden shrink-0">
    <div className="p-4 border-b border-slate-50">
      <h2 className="mono-label mb-3">Analysis Modules</h2>
      <div className="space-y-1">
        <SidebarItem label="File System Dump" progress="100" active />
        <SidebarItem label="Network Forensics" progress="42" />
        <SidebarItem label="Cloud Artifacts" progress="18" />
        <SidebarItem label="Memory Forensics" progress="0" />
      </div>
    </div>
    <div className="p-4">
      <h2 className="mono-label mb-3">Critical Alerts</h2>
      <div className="space-y-3">
        <AlertItem color="bg-red-400" title="Corrupt SQLite" desc="Table: messages.db" />
        <AlertItem color="bg-green-400" title="Key Recovered" desc="Master Key #F20" />
      </div>
    </div>
    <div className="mt-auto p-4 bg-slate-50 border-t border-app-border">
      <div className="flex items-center justify-between text-[11px] mb-1 font-bold text-text-muted">
        <span>GLOBAL EXTRACTION</span>
        <span>64%</span>
      </div>
      <div className="w-full h-1.5 bg-slate-200 rounded-full">
        <div className="w-[64%] h-full bg-brand-primary rounded-full"></div>
      </div>
    </div>
  </aside>
);

const SidebarItem = ({ label, progress, active = false }: { label: string, progress: string, active?: boolean }) => (
  <div className={`p-2 rounded text-sm font-semibold flex justify-between items-center transition-colors ${active ? 'bg-indigo-50 border-l-4 border-brand-primary text-brand-primary' : 'text-slate-600 hover:bg-slate-50 hover:text-text-main cursor-pointer'}`}>
    <span>{label}</span>
    <span className="text-[10px] text-text-muted font-mono">{progress}%</span>
  </div>
);

const AlertItem = ({ color, title, desc }: { color: string, title: string, desc: string }) => (
  <div className="flex gap-3 items-start">
    <div className={`w-1 h-10 ${color} rounded-full`}></div>
    <div>
      <div className="text-xs font-bold text-text-main">{title}</div>
      <div className="text-[10px] text-text-muted font-medium">{desc}</div>
    </div>
  </div>
);

const MetricCard = ({ label, value, subtext, trendColor = 'text-text-muted' }: { label: string, value: string, subtext: string, trendColor?: string }) => (
  <div className="bg-white p-4 rounded-xl border border-app-border shadow-sm flex flex-col justify-between">
    <div className="mono-label mb-1">{label}</div>
    <div className="text-2xl font-mono font-bold text-text-main">{value}</div>
    <div className={`text-[10px] ${trendColor} mt-1 font-medium`}>{subtext}</div>
  </div>
);

const ArtifactsTable = () => {
  const [selected, setSelected] = useState(0);
  const data = [
    { id: 'T-482', type: 'Messages', team: 'M. Rodriguez', priority: 'Critical', status: 'In Progress', color: 'bg-blue-500' },
    { id: 'T-485', type: 'Call Logs', team: 'S. Thompson', priority: 'Medium', status: 'Queue', color: 'bg-slate-300' },
    { id: 'T-489', type: 'Browser', team: 'A. Chen', priority: 'High', status: 'Complete', color: 'bg-green-500' },
    { id: 'T-491', type: 'GeoData', team: 'J. Blake', priority: 'Low', status: 'Queue', color: 'bg-slate-300' },
    { id: 'T-495', type: 'Keychains', team: 'K. Müller', priority: 'High', status: 'In Progress', color: 'bg-blue-500' },
  ];

  return (
    <div className="col-span-2 bg-white rounded-xl border border-app-border flex flex-col shadow-sm">
      <div className="p-3 border-b border-app-border flex justify-between items-center bg-slate-50/50">
        <h3 className="mono-label">Active Extraction Matrix</h3>
        <div className="flex gap-2">
          <button className="px-3 py-1 text-[10px] font-bold bg-white border border-app-border rounded shadow-sm hover:bg-slate-50">FILTER</button>
          <button className="px-3 py-1 text-[10px] font-bold bg-brand-primary text-white rounded shadow-sm hover:bg-indigo-700">NEW TASK</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-[10px] text-text-muted uppercase font-bold border-b border-app-border">
            <tr>
              <th className="p-3">UID</th>
              <th className="p-3">Assignment</th>
              <th className="p-3">Operator</th>
              <th className="p-3">Priority</th>
              <th className="p-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-app-border">
            {data.map((row, idx) => (
              <tr 
                key={row.id} 
                className={`transition-colors cursor-pointer ${selected === idx ? 'bg-indigo-50/50' : 'hover:bg-slate-50/50'}`}
                onClick={() => setSelected(idx)}
              >
                <td className="p-3 font-mono text-[11px] font-bold text-brand-primary">{row.id}</td>
                <td className="p-3 text-xs font-semibold text-text-main">{row.type} extraction dump</td>
                <td className="p-3 text-xs text-text-muted">{row.team}</td>
                <td className="p-3">
                  <span className={`px-2 py-0.5 text-[9px] font-bold rounded-sm uppercase ${
                    row.priority === 'Critical' ? 'bg-red-100 text-red-600' :
                    row.priority === 'High' ? 'bg-indigo-100 text-indigo-600' :
                    row.priority === 'Medium' ? 'bg-slate-100 text-slate-600' :
                    'bg-amber-100 text-amber-600'
                  }`}>
                    {row.priority}
                  </span>
                </td>
                <td className="p-3 text-xs flex items-center gap-2 font-medium">
                  <div className={`w-2 h-2 rounded-full ${row.color}`}></div> {row.status}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const TelemetryLog = () => {
  const [logs, setLogs] = useState([
    { id: 1, time: '09:42 AM', content: 'Extraction Engine #3 load verification failed. Binary mismatch detected on block #042.' },
    { id: 2, time: '10:15 AM', content: 'Device connection confirmed: Samsung SM-G998B (Android 13). Handshake established.' },
    { id: 3, time: '11:02 AM', content: 'SECURITY ALERT: Dictionary attack mitigation active. Pattern recognition engaged on vault.', highlight: true },
  ]);
  
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      const newLogs = [
        "Analyzing partition header for encrypted volume...",
        "Decryption seed found in memory block 0xFFFF.",
        "System telemetry synced with regional headquarters.",
        "Integrity check passed for core forensic module.",
        "Metadata extraction initiated for cloud artifacts.",
        "Node latency spike detected - adjusting buffer size.",
        "User profile 'ADMIN' accessed forensic database.",
      ];
      
      const randomLog = newLogs[Math.floor(Math.random() * newLogs.length)];
      const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      
      setLogs(prev => [
        ...prev.slice(-15), // Keep last 15 logs
        { id: Date.now(), time: currentTime, content: randomLog }
      ]);
    }, 30000); // 30 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  return (
    <div className="bg-white rounded-xl border border-app-border flex flex-col shadow-sm overflow-hidden">
      <div className="p-3 border-b border-app-border bg-slate-50/50 flex justify-between items-center">
        <h3 className="mono-label">System Telemetry</h3>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[9px] font-bold text-text-muted uppercase">Live Feed</span>
        </div>
      </div>
      <div ref={scrollRef} className="flex-1 p-3 space-y-4 overflow-y-auto max-h-[400px] scroll-smooth">
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[11px] leading-relaxed"
            >
              <span className="text-brand-primary font-bold">{log.time}</span>
              <p className={`font-medium ${log.highlight ? 'text-text-main font-semibold' : 'text-text-muted'}`}>
                {log.content}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="text-[11px] border-l-2 border-app-border pl-3 mt-4 italic text-text-muted bg-slate-50 py-1 font-medium">
          Syncing with Forensic Node...
        </div>
      </div>
      <div className="p-3 border-t border-app-border bg-slate-50">
        <div className="h-24 bg-slate-900 rounded-lg flex flex-col items-center justify-center p-2 border border-slate-800">
          <div className="text-indigo-400 text-[10px] font-mono animate-pulse uppercase tracking-wider font-bold">ANALYZING SIGNAL: NODE-04</div>
          <div className="text-white/20 text-[8px] uppercase tracking-[0.3em] font-black mt-1 italic">ENCRYPTED_STREAM</div>
        </div>
      </div>
    </div>
  );
};

const Footer = () => (
  <footer className="h-8 bg-slate-900 text-slate-400 flex items-center px-4 justify-between text-[10px] font-mono shrink-0">
    <div className="flex gap-6">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
        <span className="font-bold">XRY ENGINE: STABLE</span>
      </div>
      <div className="flex items-center gap-1"><Activity size={10} className="text-indigo-400" /> LATENCY: 12ms</div>
      <div className="flex items-center gap-1"><Cpu size={10} className="text-indigo-400" /> Uptime: 99.98%</div>
    </div>
    <div className="flex gap-4">
      <span className="opacity-50">NODE_AUTH:VERIFIED_X02</span>
      <span className="text-slate-200">{new Date().toISOString().replace('T', ' ').split('.')[0]} UTC</span>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="h-screen bg-app-bg flex flex-col font-sans overflow-hidden text-text-main">
      <Navbar />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden p-4 gap-4">
        <Sidebar />

        <main className="flex-1 flex flex-col gap-4 overflow-y-auto">
          {/* Top Metrics Row */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 shrink-0">
            <MetricCard label="Total Artifacts" value="45,204" subtext="+2.4% vs Baseline" trendColor="text-green-500" />
            <MetricCard label="Extraction Rate" value="1.2 GB/s" subtext="Across 12 Active Nodes" />
            <MetricCard label="Integrity Score" value="99.9" subtext="Hash: SHA-256 Verified" />
            <MetricCard label="Time Elapsed" value="04:22:15" subtext="-12s from Forecast" trendColor="text-red-500" />
          </div>

          {/* Core Dashboard Grid */}
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-4 min-h-0">
            <ArtifactsTable />
            <TelemetryLog />
          </div>
        </main>
      </div>

      <Footer />
    </div>
  );
}

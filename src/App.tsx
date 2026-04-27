import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Plus, 
  RotateCcw, 
  Trash2, 
  Globe, 
  LayoutDashboard,
  ArrowLeft,
  AlertCircle,
  X,
  PlusCircle,
  Calendar,
  ChevronDown
} from "lucide-react";

interface SiteConfig {
  id: string;
  ontop: string;
  url: string;
  keyword: string;
  date: string;
  status: string; // Live, Dead, Issues
  workingStatus: string;
  selectedDetailedStatus: string[];
}

interface SiteBlockProps {
  site: SiteConfig; 
  availableLabels: string[];
  availableStatuses: string[];
  onUpdate: (id: string, data: Partial<SiteConfig>) => void;
  onDelete: (id: string) => void;
  onDeleteLabel: (label: string) => void;
  onAddLabel: (label: string) => void;
  onAddStatus: (status: string) => void;
  onDeleteStatus: (status: string) => void;
}

const SiteBlock = ({ 
  site, 
  availableLabels,
  availableStatuses,
  onUpdate, 
  onDelete,
  onDeleteLabel,
  onAddLabel,
  onAddStatus,
  onDeleteStatus
}: SiteBlockProps) => {
  const [newLabelInput, setNewLabelInput] = useState("");
  const [newStatusInput, setNewStatusInput] = useState("");

  const toggleTag = (tag: string) => {
    const newTags = site.selectedDetailedStatus.includes(tag)
      ? site.selectedDetailedStatus.filter(t => t !== tag)
      : [...site.selectedDetailedStatus, tag];
    onUpdate(site.id, { selectedDetailedStatus: newTags });
  };

  const handleAddNewLabel = () => {
    if (newLabelInput.trim()) {
      onAddLabel(newLabelInput.trim());
      setNewLabelInput("");
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 mb-6 relative group"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
        {/* Row 1 */}
        <div className="md:col-span-1 space-y-1.5">
          <label className="text-[10px] font-black uppercase text-slate-400 px-1">Ontop</label>
          <input 
            type="text" 
            value={site.ontop}
            onChange={(e) => onUpdate(site.id, { ontop: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-2 py-2 text-sm font-bold text-slate-800 outline-none text-center focus:border-blue-500"
            placeholder="-"
          />
        </div>

        <div className="md:col-span-4 space-y-1.5">
          <label className="text-[10px] font-black uppercase text-slate-400 px-1">Target URL</label>
          <input 
            type="text" 
            value={site.url}
            onChange={(e) => onUpdate(site.id, { url: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 outline-none focus:border-blue-500"
            placeholder="Nhập URL..."
          />
        </div>

        <div className="md:col-span-3 space-y-1.5">
          <label className="text-[10px] font-black uppercase text-slate-400 px-1">Từ khóa</label>
          <input 
            type="text" 
            value={site.keyword}
            onChange={(e) => onUpdate(site.id, { keyword: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-800 outline-none focus:border-blue-500"
            placeholder="Keyword..."
          />
        </div>

        <div className="md:col-span-2 space-y-1.5">
          <label className="text-[10px] font-black uppercase text-slate-400 px-1">Ngày (DD.MM.YY)</label>
          <input 
            type="text" 
            value={site.date}
            onChange={(e) => onUpdate(site.id, { date: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 outline-none focus:border-blue-500"
            placeholder="26.04.26"
          />
        </div>

        <div className="md:col-span-1 flex items-end justify-end pb-1">
           <button 
              onClick={() => onDelete(site.id)}
              className="p-2.5 rounded-lg text-slate-300 hover:bg-red-50 hover:text-red-500 transition-all"
            >
              <Trash2 size={18} />
            </button>
        </div>

        {/* Status Section */}
        <div className="md:col-span-12 space-y-3 pt-4 border-t border-slate-50">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
             <div className="flex flex-col md:flex-row md:items-center gap-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest min-w-[120px]">Trạng thái Site:</span>
                <div className="flex flex-wrap gap-2 items-center">
                  {availableStatuses.map(s => (
                    <div key={s} className="flex h-7 items-center">
                      <button
                        onClick={() => onUpdate(site.id, { status: s })}
                        className={`h-full px-3 rounded-l-md text-[10px] font-black uppercase transition-all border-y border-l ${
                          site.status === s 
                            ? "bg-emerald-500 text-white border-emerald-500" 
                            : "bg-white border-slate-200 text-slate-400 hover:border-emerald-300"
                        }`}
                      >
                        {s}
                      </button>
                      <button 
                        onClick={() => onDeleteStatus(s)}
                        className={`h-full px-1.5 rounded-r-md border-y border-r transition-all ${
                          site.status === s 
                          ? "bg-emerald-500 text-white/70 border-emerald-500"
                          : "bg-white text-slate-200 border-slate-200 hover:text-red-500 hover:border-red-300"
                        }`}
                      >
                        <X size={8} />
                      </button>
                    </div>
                  ))}
                  
                  <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
                    <input 
                      type="text" 
                      value={newStatusInput}
                      onChange={(e) => setNewStatusInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && (onAddStatus(newStatusInput), setNewStatusInput(""))}
                      className="bg-slate-50 border border-slate-100 rounded px-2 py-1 text-[9px] font-bold outline-none w-24"
                      placeholder="Thêm mới..."
                    />
                    <button 
                       onClick={() => (onAddStatus(newStatusInput), setNewStatusInput(""))}
                       className="p-1 bg-slate-200 text-slate-500 rounded hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                    >
                       <Plus size={12} />
                    </button>
                  </div>
                </div>
             </div>
             
             <div className="flex flex-col md:flex-row md:items-center gap-4">
                <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Đang thực hiện:</span>
                <div className="flex flex-wrap gap-2 items-center">
                   {["Pentest 24/7", "Chạy 24/7", "Stop", "DDOS"].map(opt => (
                     <button
                       key={opt}
                       onClick={() => onUpdate(site.id, { workingStatus: opt })}
                       className={`px-3 py-1 rounded-md text-[10px] font-black uppercase transition-all border ${
                         site.workingStatus === opt 
                           ? "bg-blue-600 text-white border-blue-600 shadow-sm" 
                           : "bg-white border-slate-200 text-slate-400 hover:border-blue-300"
                       }`}
                     >
                       {opt}
                     </button>
                   ))}
                   <input 
                     type="text" 
                     value={site.workingStatus}
                     onChange={(e) => onUpdate(site.id, { workingStatus: e.target.value })}
                     className="bg-transparent border-b border-slate-200 px-1 py-1 outline-none text-[10px] font-bold text-slate-800 placeholder:text-slate-300 min-w-[100px]"
                     placeholder="Tự nhập..."
                   />
                </div>
             </div>
          </div>
        </div>

        {/* Detailed Status Options */}
        <div className="md:col-span-12 space-y-4 pt-4 border-t border-slate-50">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <h4 className="text-[10px] font-black text-red-600 uppercase tracking-[0.2em] flex items-center gap-2">
              Trạng thái chi tiết (Detailed Status):
            </h4>
            <div className="flex items-center gap-2">
              <input 
                type="text" 
                value={newLabelInput}
                onChange={(e) => setNewLabelInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAddNewLabel()}
                className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-[10px] font-bold outline-none focus:bg-white w-48"
                placeholder="Thêm tùy chọn mới..."
              />
              <button 
                onClick={handleAddNewLabel}
                className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-all"
              >
                <Plus size={14} />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
             {availableLabels.map((tag, i) => (
                <div key={i} className="flex h-8 items-center">
                   <button
                    onClick={() => toggleTag(tag)}
                    className={`h-full px-3 rounded-l-lg text-[10px] font-bold uppercase transition-all border-y border-l ${
                      site.selectedDetailedStatus.includes(tag)
                        ? "bg-red-600 text-white border-red-600 shadow-md"
                        : "bg-white text-slate-500 border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    {tag}
                  </button>
                  <button 
                    onClick={() => onDeleteLabel(tag)}
                    className={`h-full px-2 rounded-r-lg border-y border-r transition-all ${
                      site.selectedDetailedStatus.includes(tag)
                      ? "bg-red-600 text-white/70 border-red-600"
                      : "bg-white text-slate-300 border-slate-200 hover:text-red-500"
                    }`}
                  >
                    <X size={10} />
                  </button>
                </div>
             ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default function App() {
  // Initialize state directly from localStorage to prevent initial empty state overwrite
  const [sites, setSites] = useState<SiteConfig[]>(() => {
    const saved = localStorage.getItem("site_vfinal_sites");
    return saved ? JSON.parse(saved) : [];
  });
  
  const [availableLabels, setAvailableLabels] = useState<string[]>(() => {
    const saved = localStorage.getItem("site_vfinal_labels");
    return saved ? JSON.parse(saved) : [
      "SITE LAGGING - BLOCK IP PROXY",
      "THỜI GIAN CHẾT CHƯA LÂU, NHƯNG TREO ĐƯỢC NHIỀU ĐỢT",
      "HTTP 1015 - THỜI GIAN NGẮN",
      "GIÁM SÁT KỸ"
    ];
  });

  const [availableStatuses, setAvailableStatuses] = useState<string[]>(() => {
    // We update the key to ensure new defaults for the user
    const saved = localStorage.getItem("site_vfinal_statuses_v2");
    return saved ? JSON.parse(saved) : ["LIVE", "DOWN", "FLAG"];
  });

  const [showReport, setShowReport] = useState(false);

  // Persistence Effect
  useEffect(() => {
    localStorage.setItem("site_vfinal_sites", JSON.stringify(sites));
  }, [sites]);

  useEffect(() => {
    localStorage.setItem("site_vfinal_labels", JSON.stringify(availableLabels));
  }, [availableLabels]);

  useEffect(() => {
    localStorage.setItem("site_vfinal_statuses_v2", JSON.stringify(availableStatuses));
  }, [availableStatuses]);

  const addEmptySite = () => {
    const newSite: SiteConfig = {
      id: Date.now().toString(),
      ontop: "",
      url: "",
      keyword: "",
      date: new Date().toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit', year: '2-digit' }),
      status: availableStatuses[0] || "LIVE",
      workingStatus: "DDOS",
      selectedDetailedStatus: []
    };
    // Append at the bottom (nằm dưới site đã có)
    setSites(prev => [...prev, newSite]);
  };

  const updateSite = (id: string, data: Partial<SiteConfig>) => {
    setSites(prev => prev.map(s => s.id === id ? { ...s, ...data } : s));
  };

  const deleteSite = (id: string) => {
    if (confirm("Xóa trang này?")) setSites(prev => prev.filter(s => s.id !== id));
  };

  const addLabel = (label: string) => {
    if (!availableLabels.includes(label)) setAvailableLabels([...availableLabels, label]);
  };

  const deleteLabel = (label: string) => {
    if (confirm(`Xóa nhãn này khỏi danh sách?`)) {
      setAvailableLabels(prev => prev.filter(l => l !== label));
      setSites(prev => prev.map(s => ({...s, selectedDetailedStatus: s.selectedDetailedStatus.filter(t => t !== label)})));
    }
  };

  // Adjusted to use light background and bold text for better readability as requested
  const getOntopStyles = (ontop: string) => {
    const val = parseInt(ontop);
    if (val === 2) return "bg-[#fff9db] text-[#fab005] border-[#ffe066]"; // Light Yellow
    if (val === 13) return "bg-[#fff4e6] text-[#fd7e14] border-[#ffd8a8]"; // Light Orange
    if (val === 9 || val === 1 || val === 4) return "bg-[#f1f3f5] text-[#1e293b] border-[#dee2e6]"; // Light Grey/Dark-blue
    return "bg-slate-50 text-slate-400 border-slate-200"; 
  };

  if (showReport) {
    return (
      <div className="min-h-screen bg-white p-4 font-mono">
        <div className="max-w-[1200px] mx-auto space-y-4">
          <div className="flex items-center gap-2 mb-2">
             <div className="w-4 h-0.5 bg-black" />
             <h2 className="text-[12px] font-black uppercase tracking-widest">CHI TIẾT TRẠNG THÁI MỤC TIÊU</h2>
          </div>

          <div className="border border-[#e2e8f0] rounded-lg overflow-hidden shadow-sm">
             <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#101828] text-white text-[10px] font-bold uppercase">
                    <th className="px-4 py-3">ONTOP</th>
                    <th className="px-4 py-3">NGÀY</th>
                    <th className="px-4 py-3">KEYWORD</th>
                    <th className="px-4 py-3">TARGET URL</th>
                    <th className="px-4 py-3">STATUS</th>
                    <th className="px-4 py-3 text-right">ĐANG THỰC HIỆN</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {sites.map((s) => (
                    <tr key={s.id} className="text-[11px] font-bold text-slate-800">
                      <td className="px-4 py-5">
                         <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[11px] font-black border shadow-sm ${getOntopStyles(s.ontop)}`}>
                            {s.ontop}
                         </div>
                      </td>
                      <td className="px-4 py-5 text-[#212529] font-black">{s.date}</td>
                      <td className="px-4 py-5 text-center leading-tight max-w-[100px]">{s.keyword}</td>
                      <td className="px-4 py-5 font-black text-slate-900 break-all">{s.url}</td>
                      <td className="px-4 py-5 space-y-2">
                         <span className={`inline-block px-3 py-1 rounded-full text-[9px] font-black text-white ${
                           s.status === 'LIVE' ? 'bg-[#10b981]' : s.status === 'DOWN' ? 'bg-[#dc3545]' : 'bg-[#fab005]'
                         }`}>
                           {s.status}
                         </span>
                         <div className="space-y-1">
                            {s.selectedDetailedStatus.map((t, idx) => (
                               <div key={idx} className="text-[#dc3545] font-black flex items-start gap-1 leading-tight uppercase text-[10px]">
                                  <span className="text-[14px] leading-[0.8]">(</span>
                                  <span className="tracking-tight">{t}</span>
                               </div>
                            ))}
                         </div>
                      </td>
                      <td className="px-4 py-5 text-right">
                         <span className="px-3 py-1 bg-[#dbeafe] text-[#1d4ed8] rounded text-[10px] font-black uppercase shadow-sm">
                            {s.workingStatus}
                         </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
             </table>
          </div>

          <div className="flex justify-start mt-8">
             <button onClick={() => setShowReport(false)} className="flex items-center gap-2 px-6 py-2 bg-slate-100 rounded-lg text-[10px] font-black uppercase hover:bg-slate-200">
                <ArrowLeft size={14} /> Trở về cấu hình
             </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 p-6 font-sans">
      <div className="max-w-6xl mx-auto space-y-6">
        <header className="flex items-center justify-between p-6 bg-white rounded-2xl shadow-sm border border-slate-200">
           <div className="flex items-center gap-4">
              <Globe size={24} className="text-slate-900" />
              <div>
                 <h1 className="text-sm font-black uppercase tracking-widest">Admin Site Pentest</h1>
                 <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">Nhập thông tin mục tiêu vận hành</p>
              </div>
           </div>
           <div className="flex gap-3">
              <button 
                onClick={() => { if(confirm("Xóa hết?")) setSites([]); }}
                className="px-4 py-2 bg-slate-100 rounded-xl text-[10px] font-black uppercase"
              >
                Làm mới bảng
              </button>
              <button 
                onClick={addEmptySite}
                className="px-6 py-2 bg-blue-600 text-white rounded-xl text-[10px] font-black uppercase hover:bg-blue-700 shadow-lg shadow-blue-100 transition-all"
              >
                + Thêm trang rỗng
              </button>
           </div>
        </header>

        <div className="space-y-6">
           <AnimatePresence initial={false}>
              {sites.map(s => (
                <SiteBlock 
                  key={s.id} 
                  site={s} 
                  availableLabels={availableLabels}
                  availableStatuses={availableStatuses}
                  onUpdate={updateSite}
                  onDelete={deleteSite}
                  onDeleteLabel={deleteLabel}
                  onAddLabel={addLabel}
                  onAddStatus={(status) => {
                    const val = status.trim().toUpperCase();
                    if (val && !availableStatuses.includes(val)) {
                      setAvailableStatuses([...availableStatuses, val]);
                    }
                  }}
                  onDeleteStatus={(status) => {
                    if (confirm(`Xóa vĩnh viễn trạng thái: "${status}"?`)) {
                      setAvailableStatuses(prev => prev.filter(st => st !== status));
                    }
                  }}
                />
              ))}
           </AnimatePresence>
        </div>

        {sites.length > 0 && (
          <div className="flex justify-center pb-20">
             <button 
               onClick={() => setShowReport(true)}
               className="px-12 py-5 bg-[#101828] text-white rounded-full font-black uppercase tracking-[0.2em] text-[11px] shadow-2xl hover:scale-105 transition-all flex items-center gap-4"
             >
               <LayoutDashboard size={18} /> Xem Kết Quả Báo Cáo Thật
             </button>
          </div>
        )}
      </div>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&family=JetBrains+Mono:wght@700;800&display=swap');
        body { font-family: 'Plus Jakarta Sans', sans-serif; }
        .font-mono { font-family: 'JetBrains Mono', monospace; }
      `}</style>
    </div>
  );
}

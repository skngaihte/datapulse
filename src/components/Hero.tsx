import { useState, useRef } from 'react';
import { ArrowRight, UploadCloud, CheckCircle, FileSpreadsheet, X } from 'lucide-react';

export function Hero() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (name: string) => {
    setFileName(name);
    setIsAnalyzing(true);
    setTimeout(() => setIsAnalyzing(false), 800);
  };

  return (
    <section className="py-20 px-6 bg-(--bg)">
      <input
        type="file"
        ref={fileInputRef}
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0].name)}
        accept=".csv,.xlsx,.xls"
        className="hidden"
      />
      <div className="max-w-5xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-(--accent)/10 text-(--accent) text-sm font-medium mb-6">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-(--accent) opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-(--accent)"></span>
          </span>
          Next-Gen Data Analytics
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-(--fg) tracking-tight mb-6">
          DataPulse: Analytics <br />
          <span className="text-(--accent)">Simplified for Everyone</span>
        </h1>
        <p className="text-xl text-(--fg-muted) mb-10 max-w-2xl mx-auto">
          Upload your Excel files and transform raw data into actionable insights. 
          A user-friendly, high-performance alternative to complex enterprise tools.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center justify-center gap-2 bg-(--accent) text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-all cursor-pointer shadow-lg shadow-(--accent)/20"
          >
            <UploadCloud className="w-5 h-5" />
            Upload Your Dataset
          </button>
          <button 
            onClick={() => handleFile('sample_sales_q4.xlsx')}
            className="flex items-center justify-center gap-2 bg-(--border)/50 text-(--fg) px-6 py-4 rounded-xl font-semibold hover:bg-(--border) transition-all cursor-pointer border border-(--border)"
          >
            <FileSpreadsheet className="w-5 h-5 text-(--accent)" />
            Try Demo Dataset
          </button>
        </div>

        {fileName && (
          <div className="mt-10 p-6 rounded-2xl bg-(--card-bg, #111827) border border-(--border) text-left max-w-2xl mx-auto shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-(--border)">
              <div className="flex items-center gap-3">
                <FileSpreadsheet className="w-6 h-6 text-(--accent)" />
                <div>
                  <h3 className="font-semibold text-(--fg)">{fileName}</h3>
                  <p className="text-xs text-(--fg-muted)">Ready for analytics processing</p>
                </div>
              </div>
              <button onClick={() => setFileName(null)} className="text-(--fg-muted) hover:text-(--fg) p-1 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            {isAnalyzing ? (
              <div className="py-8 text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-2 border-(--accent) border-t-transparent mb-2"></div>
                <p className="text-sm text-(--fg-muted)">Analyzing columns and generating insights...</p>
              </div>
            ) : (
              <div className="pt-4 space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-(--accent)">
                  <CheckCircle className="w-4 h-4" /> Quick Insights Generated
                </div>
                <div className="grid grid-cols-3 gap-3">
                  <div className="p-3 rounded-lg bg-(--bg) border border-(--border)">
                    <div className="text-xs text-(--fg-muted)">Total Records</div>
                    <div className="text-lg font-bold text-(--fg)">14,250</div>
                  </div>
                  <div className="p-3 rounded-lg bg-(--bg) border border-(--border)">
                    <div className="text-xs text-(--fg-muted)">Data Quality</div>
                    <div className="text-lg font-bold text-emerald-500">99.4%</div>
                  </div>
                  <div className="p-3 rounded-lg bg-(--bg) border border-(--border)">
                    <div className="text-xs text-(--fg-muted)">Detected Trends</div>
                    <div className="text-lg font-bold text-(--accent)">+18.2% YoY</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

import { ArrowRight, UploadCloud } from 'lucide-react';

export function Hero() {
  return (
    <section className="py-20 px-6 bg-(--bg)">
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
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="flex items-center justify-center gap-2 bg-(--accent) text-white px-8 py-4 rounded-xl font-semibold hover:opacity-90 transition-all">
            <UploadCloud className="w-5 h-5" />
            Upload Your First Dataset
          </button>
          <button className="flex items-center justify-center gap-2 bg-(--border) text-(--fg) px-8 py-4 rounded-xl font-semibold hover:bg-(--border)/80 transition-all">
            Explore Features
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}

import { BarChart3, Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-(--bg)/90 backdrop-blur-sm border-b border-(--border)">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <BarChart3 className="w-8 h-8 text-(--accent)" />
          <span className="text-2xl font-bold tracking-tight text-(--fg)">DataPulse</span>
        </div>

        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-(--fg-muted) hover:text-(--accent) transition-colors">Features</a>
          <a href="#auth" className="text-(--fg-muted) hover:text-(--accent) transition-colors">Firebase Integration</a>
          <a href="#contact" className="text-(--fg-muted) hover:text-(--accent) transition-colors">Contact</a>
          <button className="bg-(--accent) text-white px-5 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
            Get Started
          </button>
        </div>

        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden border-t border-(--border) p-6 flex flex-col gap-4 bg-(--bg)">
          <a href="#features" onClick={() => setIsOpen(false)}>Features</a>
          <a href="#auth" onClick={() => setIsOpen(false)}>Firebase Integration</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
        </div>
      )}
    </header>
  );
}

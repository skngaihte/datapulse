export function Footer() {
  return (
    <footer className="py-12 px-6 bg-(--bg) border-t border-(--border)">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="text-xl font-bold text-(--fg)">DataPulse</span>
          <span className="text-(--fg-muted)">© 2024 All rights reserved.</span>
        </div>
        <div className="flex gap-8 text-sm text-(--fg-muted)">
          <a href="#" className="hover:text-(--accent)">Privacy Policy</a>
          <a href="#" className="hover:text-(--accent)">Terms of Service</a>
          <a href="#" className="hover:text-(--accent)">Documentation</a>
        </div>
      </div>
    </footer>
  );
}

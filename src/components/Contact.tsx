import { Mail, MessageSquare, Phone } from 'lucide-react';

export function Contact() {
  return (
    <section id="contact" className="py-20 px-6 bg-(--bg-alt)">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-(--fg) mb-4">Get in Touch</h2>
          <p className="text-(--fg-muted)">
            Have questions about DataPulse or need help with your integration? We're here to assist.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <div className="flex flex-col items-center p-6 bg-(--bg) rounded-2xl border border-(--border)">
            <Mail className="w-8 h-8 text-(--accent) mb-4" />
            <h3 className="font-semibold mb-1">Email</h3>
            <p className="text-(--fg-muted) text-sm">support@datapulse.example</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-(--bg) rounded-2xl border border-(--border)">
            <Phone className="w-8 h-8 text-(--accent) mb-4" />
            <h3 className="font-semibold mb-1">Phone</h3>
            <p className="text-(--fg-muted) text-sm">+1 (555) 012-3456</p>
          </div>
          <div className="flex flex-col items-center p-6 bg-(--bg) rounded-2xl border border-(--border)">
            <MessageSquare className="w-8 h-8 text-(--accent) mb-4" />
            <h3 className="font-semibold mb-1">Support</h3>
            <p className="text-(--fg-muted) text-sm">24/7 Priority Access</p>
          </div>
        </div>

        <form className="bg-(--bg) p-8 rounded-3xl border border-(--border) shadow-sm" onSubmit={(e) => e.preventDefault()}>
          <div className="grid md:grid-cols-2 gap-6 mb-6">
            <input type="text" placeholder="Your Name" className="w-full p-4 rounded-xl border border-(--border) bg-(--bg-alt) focus:ring-2 focus:ring-(--accent) outline-none" />
            <input type="email" placeholder="Your Email" className="w-full p-4 rounded-xl border border-(--border) bg-(--bg-alt) focus:ring-2 focus:ring-(--accent) outline-none" />
          </div>
          <textarea placeholder="How can we help you with DataPulse?" rows={4} className="w-full p-4 rounded-xl border border-(--border) bg-(--bg-alt) mb-6 focus:ring-2 focus:ring-(--accent) outline-none"></textarea>
          <button className="w-full bg-(--accent) text-white py-4 rounded-xl font-semibold hover:opacity-90 transition-opacity">
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

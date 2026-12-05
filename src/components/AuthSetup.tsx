import { Lock, Database, Smartphone, Mail, Globe } from 'lucide-react';

export function AuthSetup() {
  return (
    <section id="auth" className="py-20 px-6 bg-(--bg)">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-(--fg) mb-6">Built on Firebase</h2>
            <p className="text-lg text-(--fg-muted) mb-8">
              DataPulse leverages the full power of the Firebase ecosystem to provide a secure, 
              scalable, and lightning-fast experience. Your data is protected by industry-standard 
              authentication and stored in high-performance Firestore databases.
            </p>
            <div className="space-y-6">
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-(--accent)/10 h-fit">
                  <Lock className="w-6 h-6 text-(--accent)" />
                </div>
                <div>
                  <h4 className="font-semibold text-(--fg)">Secure Authentication</h4>
                  <p className="text-(--fg-muted)">Multi-method support including Email/Password, Google Sign-in, and Phone Authentication.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="p-3 rounded-lg bg-(--accent)/10 h-fit">
                  <Database className="w-6 h-6 text-(--accent)" />
                </div>
                <div>
                  <h4 className="font-semibold text-(--fg)">Firestore Database</h4>
                  <p className="text-(--fg-muted)">Real-time data synchronization for your Excel uploads and analytical insights.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-(--bg-alt) p-8 rounded-3xl border border-(--border)">
            <h3 className="text-2xl font-bold mb-6">Supported Auth Providers</h3>
            <div className="grid grid-cols-1 gap-4">
              <div className="flex items-center gap-4 p-4 bg-(--bg) rounded-xl border border-(--border)">
                <Mail className="text-(--accent)" />
                <span className="font-medium">Email & Password</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-(--bg) rounded-xl border border-(--border)">
                <Globe className="text-(--accent)" />
                <span className="font-medium">Google Sign-In</span>
              </div>
              <div className="flex items-center gap-4 p-4 bg-(--bg) rounded-xl border border-(--border)">
                <Smartphone className="text-(--accent)" />
                <span className="font-medium">Phone Authentication</span>
              </div>
            </div>
            <p className="mt-8 text-sm text-(--fg-muted) italic">
              Project ID: data-visuanalysis
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

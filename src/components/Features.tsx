import { Database, Zap, ShieldCheck, FileSpreadsheet, BarChart4, Users } from 'lucide-react';

export function Features() {
  const features = [
    {
      icon: <FileSpreadsheet className="w-8 h-8 text-(--accent)" />,
      title: "Seamless Excel Integration",
      description: "Upload your spreadsheets instantly. DataPulse parses complex formats and prepares them for immediate analysis."
    },
    {
      icon: <BarChart4 className="w-8 h-8 text-(--accent)" />,
      title: "Intuitive Visualization",
      description: "Create stunning, interactive dashboards without the steep learning curve of traditional BI tools."
    },
    {
      icon: <Zap className="w-8 h-8 text-(--accent)" />,
      title: "Real-time Processing",
      description: "Powered by Firebase, your data updates in real-time, ensuring your insights are always current."
    },
    {
      icon: <Database className="w-8 h-8 text-(--accent)" />,
      title: "Cloud-Native Storage",
      description: "Securely store and manage your datasets in Firestore, accessible from anywhere in the world."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-(--accent)" />,
      title: "Enterprise Security",
      description: "Built-in Firebase Authentication ensures your data remains private and protected at all times."
    },
    {
      icon: <Users className="w-8 h-8 text-(--accent)" />,
      title: "Collaborative Workspace",
      description: "Share your findings with your team effortlessly through secure, role-based access controls."
    }
  ];

  return (
    <section id="features" className="py-20 px-6 bg-(--bg-alt)">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-(--fg) mb-4">Why Choose DataPulse?</h2>
          <p className="text-(--fg-muted) max-w-2xl mx-auto">
            We've stripped away the complexity of legacy software to provide a clean, 
            modern environment for your data analysis needs.
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="p-8 rounded-2xl bg-(--bg) border border-(--border) hover:border-(--accent) transition-colors">
              <div className="mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-(--fg) mb-2">{feature.title}</h3>
              <p className="text-(--fg-muted)">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

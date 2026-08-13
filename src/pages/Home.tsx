import { Link } from 'react-router-dom';
import { Truck, Users, ReceiptText, ShieldCheck, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-slate-900 overflow-hidden min-h-screen flex items-center justify-center pt-16 pb-24">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="absolute top-0 right-0 -mr-40 -mt-40 w-96 h-96 rounded-full bg-primary-600 blur-[128px] opacity-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 -ml-40 -mb-40 w-96 h-96 rounded-full bg-primary-400 blur-[128px] opacity-20 pointer-events-none"></div>
        
        <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-300 text-sm font-medium border border-primary-500/20 mb-8 tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500 shadow-sm"></span>
            </span>
            Built for Multi-Tenant Operations
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-7xl font-display font-extrabold text-white tracking-tight mb-8">
            Next-Generation <br />
            <span className="text-primary-400">
              Inventory & Billing
            </span>
          </h1>
          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-300 mb-10 leading-relaxed">
            Duro Tracker is the definitive B2B inventory management, delivery tracking, and billing system designed for cylinder delivery businesses and specialized distributors.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/policy" className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-base font-semibold rounded-xl text-slate-900 bg-white hover:bg-slate-50 transition-all shadow-[0_4px_14px_0_rgba(255,255,255,0.2)] hover:shadow-[0_6px_20px_rgba(255,255,255,0.23)] hover:-translate-y-0.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 focus-visible:ring-white">
              Read the Privacy Policy
              <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-bold text-slate-900 tracking-tight">Enterprise-Grade Operations</h2>
            <p className="mt-4 text-lg text-slate-600 max-w-2xl mx-auto">Everything you need to run your delivery fleet, manage tenant data, and process payments securely.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Delivery Tracking",
                description: "Live logs, thermal receipt printing via Bluetooth, and route management for drivers.",
                icon: Truck,
                color: "text-blue-600",
                bg: "bg-blue-50",
                borderColor: "border-blue-100"
              },
              {
                title: "Multi-Tenant Silos",
                description: "Complete data isolation ensuring your records and buyers remain strictly yours.",
                icon: Users,
                color: "text-indigo-600",
                bg: "bg-indigo-50",
                borderColor: "border-indigo-100"
              },
              {
                title: "Instant Billing",
                description: "On-the-spot receipt generation and PDF financial report exports.",
                icon: ReceiptText,
                color: "text-emerald-600",
                bg: "bg-emerald-50",
                borderColor: "border-emerald-100"
              },
              {
                title: "Secure & Encrypted",
                description: "Industry-standard HTTPS/TLS encryption and tokenized JWT authentication.",
                icon: ShieldCheck,
                color: "text-slate-700",
                bg: "bg-slate-100",
                borderColor: "border-slate-200"
              }
            ].map((feature, idx) => (
              <div key={idx} className="p-8 rounded-2xl border border-slate-100 bg-white shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-1">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 shrink-0 ${feature.bg} rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform duration-300 border ${feature.borderColor}`}>
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-slate-900">{feature.title}</h3>
                </div>
                <p className="text-slate-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

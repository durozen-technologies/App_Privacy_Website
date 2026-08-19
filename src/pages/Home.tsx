import { Link } from 'react-router-dom';
import { Shield } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-50 w-full">
      {/* Hero Section */}
      <section className="relative h-[60vh] min-h-[500px] flex items-end justify-center pb-16 overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 z-0" 
          style={{
            backgroundImage: 'url("https://durozen.in/images/company_building.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent"></div>
        </div>
        
        {/* Text content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
            Your Trusted Digital Transformation Partner.
          </h1>
        </div>
      </section>

      {/* Policy Links Section */}
      <section className="py-24 bg-white relative z-20 -mt-4">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-500/10 text-primary-600 text-sm font-medium border border-primary-500/20 mb-6 tracking-wide">
            <span className="relative flex h-2 w-2">
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary-500 shadow-sm"></span>
            </span>
            Privacy & Trust
          </span>
          <h2 className="text-3xl font-display font-extrabold text-slate-900 tracking-tight mb-4">
            App Privacy Policies
          </h2>
          <p className="text-lg text-slate-600 mb-12">
            Select one of our applications below to view its privacy policy.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link
              to="/durotracker/privacy"
              className="inline-flex items-center justify-center px-8 py-5 rounded-xl font-semibold transition-all bg-slate-50 text-slate-900 border border-slate-200 hover:bg-white hover:border-primary-300 hover:text-primary-700 shadow-sm hover:shadow-lg hover:-translate-y-1"
            >
              <Shield className="w-5 h-5 mr-2 text-primary-500" />
              Duro Tracker
            </Link>
            <Link
              to="/broliertrader/privacy"
              className="inline-flex items-center justify-center px-8 py-5 rounded-xl font-semibold transition-all bg-slate-50 text-slate-900 border border-slate-200 hover:bg-white hover:border-primary-300 hover:text-primary-700 shadow-sm hover:shadow-lg hover:-translate-y-1"
            >
              <Shield className="w-5 h-5 mr-2 text-primary-500" />
              Broiler Wholesale
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

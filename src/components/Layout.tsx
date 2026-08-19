import { Outlet, Link } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-200 selection:text-primary-900">
      <header className="sticky top-0 z-50 w-full bg-white border-b border-slate-200 text-slate-800 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg">
            <img src="https://durozen.in/logo.png" alt="Durozen Logo" className="h-10 w-auto" />
            <span className="font-display font-bold text-xl tracking-tight text-slate-900">Durozen</span>
          </Link>
          <nav className="flex items-center gap-6">
            <Link 
              to="/" 
              className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/durotracker/privacy" 
              className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors"
            >
              Duro Tracker
            </Link>
            <Link 
              to="/broliertrader/privacy" 
              className="text-sm font-semibold text-slate-600 hover:text-primary-600 transition-colors"
            >
              Broiler Wholesale
            </Link>
          </nav>
        </div>
      </header>
      <main className="flex-grow">
        <Outlet />
      </main>
      <footer className="bg-slate-900 text-slate-400 py-8 text-center text-sm border-t border-slate-800 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} Durozen Technologies. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

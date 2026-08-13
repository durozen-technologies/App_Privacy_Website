import { Outlet, Link, useLocation } from 'react-router-dom';
import { Package } from 'lucide-react';

export default function Layout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  
  return (
    <div className="min-h-screen flex flex-col selection:bg-primary-200 selection:text-primary-900">
      <header className={`top-0 z-50 transition-colors duration-300 w-full ${isHome ? 'absolute bg-transparent text-white' : 'sticky bg-white/80 backdrop-blur-md border-b border-slate-200 text-slate-800'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-lg pr-2">
            <div className={`p-2 rounded-lg transition-colors shrink-0 ${isHome ? 'bg-white/10 group-hover:bg-white/20' : 'bg-primary-50 text-primary-600 group-hover:bg-primary-100'}`}>
               <Package className="w-5 h-5" />
            </div>
            <span className="font-display font-semibold text-lg tracking-tight">Duro Tracker</span>
          </Link>
          <nav>
            <Link 
              to="/policy" 
              className={`text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 rounded-md px-3 py-2 -mr-3 ${isHome ? 'text-white/80 hover:text-white' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Privacy Policy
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

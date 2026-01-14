import { Package, Mail, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 mt-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-primary rounded-lg p-2">
                <Package className="h-5 w-5 text-white" />
              </div>
              <span className="text-xl font-bold text-white">EcoTrack</span>
            </div>
            <p className="text-sm">
              Sustainable delivery tracking for a greener future. Reducing carbon footprint, one delivery at a time.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="/track" className="hover:text-primary transition">Track Package</a></li>
              <li><a href="/route" className="hover:text-primary transition">Route Optimizer</a></li>
              <li><a href="/support" className="hover:text-primary transition">Support</a></li>
              <li><a href="/login" className="hover:text-primary transition">Login</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                support@ecotrack.lk
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-8 pt-6 text-center text-sm">
          <p>&copy; 2026 EcoTrack Logistics. Student Prototype - Not for Production Use.</p>
        </div>
      </div>
    </footer>
  );
};

import { Mail, MapPin, Phone, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-white/5 pt-20 pb-8 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent-orange to-secondary-sky flex items-center justify-center font-bold text-white shadow-md">
                KT
              </div>
              <span className="font-extrabold text-lg tracking-tight text-white">
                SAFIRA <span className="text-secondary-sky">MANGESTI</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              Wadah resmi perjuangan kepemudaan untuk berkontribusi secara nyata bagi kemajuan sosial dan kemandirian warga Perumahan Safira Mangesti Raya.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors" aria-label="Instagram">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white transition-colors" aria-label="LinkedIn">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Tautan Cepat</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Program Kerja</a></li>
              <li><a href="#agenda" className="hover:text-white transition-colors">Agenda Terdekat</a></li>
              <li><a href="#gallery" className="hover:text-white transition-colors">Galeri Foto</a></li>
              <li><a href="#pengurus" className="hover:text-white transition-colors">Struktur Pengurus</a></li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Hubungi Kami</h3>
            <ul className="space-y-3.5 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-secondary-sky shrink-0" />
                <span>+62 812-3456-7890</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-secondary-sky shrink-0" />
                <span>karangtaruna@safiramangesti.org</span>
              </li>
            </ul>
          </div>

          {/* Address Column */}
          <div className="space-y-4">
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-6">Alamat Sekretariat</h3>
            <li className="flex items-start gap-3 text-sm list-none">
              <MapPin className="w-5 h-5 text-accent-orange shrink-0" />
              <span className="leading-relaxed">
                Balai Pertemuan Warga, Perumahan Safira Mangesti Raya Blok A-1, Sukoharjo, Jawa Tengah, Indonesia.
              </span>
            </li>
          </div>

        </div>

        {/* Copyright Bottom */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
          <p>&copy; {new Date().getFullYear()} Karang Taruna Safira Mangesti Raya. Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1">
            Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> untuk kebersamaan pemuda.
          </p>
        </div>
      </div>
    </footer>
  );
}

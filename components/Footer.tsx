import { MapPin, Phone, Clock, CalendarDays } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#E5E7EB] pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <img src="/jaclogo.png" alt="Jacinto's" className="h-20 md:h-24 w-auto object-contain drop-shadow-sm" />
            </div>
            <p className="text-[#8DA18E] font-medium leading-relaxed max-w-sm mb-6">
              Expert lawn care and general services dedicated to keeping Champaign-Urbana beautiful, one yard at a time.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#2D3436] mb-6 uppercase tracking-tight">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-[#2D3436]/80 font-medium">
                <MapPin className="w-5 h-5 text-[#3A5A40] shrink-0 mt-0.5" />
                <span>Serving Champaign-Urbana,<br/>Illinois Area</span>
              </li>
              <li className="flex items-center gap-3 text-[#2D3436]/80 font-medium">
                <Phone className="w-5 h-5 text-[#3A5A40] shrink-0" />
                <a href="tel:2179749302" className="hover:text-[#3A5A40] transition-colors">(217) 974-9302</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold text-[#2D3436] mb-6 uppercase tracking-tight">Business Hours</h4>
            <ul className="space-y-3">
              <li className="flex items-center justify-between text-[#2D3436]/80 font-medium">
                <span className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-[#3A5A40]"/> Monday - Saturday</span>
                <span className="font-bold text-[#2D3436]">7:00 AM - 5:00 PM</span>
              </li>
              <li className="flex items-center justify-between text-[#2D3436]/80 font-medium">
                <span className="flex items-center gap-2"><CalendarDays className="w-4 h-4 text-[#CAD4CB]"/> Sunday</span>
                <span className="font-bold text-red-500 uppercase tracking-widest text-xs">CLOSED</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-[#E5E7EB] pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] font-bold text-[#8DA18E] tracking-widest uppercase">
            &copy; {new Date().getFullYear()} Jacinto's Lawn Fresh Cuts General Service. All rights reserved.
          </p>
          <div className="flex space-x-4">
            <span className="text-[10px] font-bold uppercase text-[#2D3436]">Facebook</span>
            <span className="text-[10px] font-bold uppercase text-[#2D3436]">Instagram</span>
            <span className="text-[10px] font-bold uppercase text-[#2D3436]">Nextdoor</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

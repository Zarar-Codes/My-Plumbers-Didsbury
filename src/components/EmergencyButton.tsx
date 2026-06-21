import { Phone } from 'lucide-react';

export default function EmergencyButton() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 p-4 bg-gradient-to-t from-[#F4F1FA] via-[#F4F1FA]/95 to-transparent pt-10">
      <a
        href="tel:+441614102470"
        className="block w-full bg-gradient-to-br from-red-500 to-red-600 text-white rounded-[20px] py-4 font-display font-bold text-base text-center shadow-clay-button transition-all duration-200 active:scale-[0.92] active:shadow-clay-pressed flex items-center justify-center gap-3"
        style={{ animation: 'glow-pulse 2s ease-in-out infinite' }}
      >
        <Phone size={20} />
        Emergency Call: 0161 410 2470
      </a>
    </div>
  );
}

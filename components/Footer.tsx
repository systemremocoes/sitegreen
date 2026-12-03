import React from 'react';
import { Facebook, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Page } from '../App';

interface FooterProps {
  navigate: (page: Page, serviceId?: string) => void;
}

const WHATSAPP_URL =
  'https://wa.me/5519998049901?text=Ol%C3%A1!%20Encontrei%20a%20Green%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento%20de%20ambul%C3%A2ncia.';

const links: Array<{ label: string; page: Page; id?: string }> = [
  { label: 'Início', page: 'home' },
  { label: 'Quem Somos', page: 'about' },
  { label: 'Ambulância UTI', page: 'service-detail', id: 'uti' },
  { label: 'Cobertura de Eventos', page: 'service-detail', id: 'eventos' },
  { label: 'Área Protegida', page: 'service-detail', id: 'area-protegida' },
  { label: 'Política de Privacidade', page: 'privacy' },
  { label: 'Termos de Uso', page: 'terms' }
];

const Footer: React.FC<FooterProps> = ({ navigate }) => (
  <footer className="relative bg-[#00351f] text-white">
    {/* Onda de entrada: transparente em cima, serve para qualquer página */}
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 90"
      preserveAspectRatio="none"
      className="absolute bottom-[calc(100%-1px)] left-0 w-full h-10 md:h-16 pointer-events-none"
    >
      <path d="M0,28 C360,-20 620,76 940,66 C1180,58 1320,30 1440,0 V90 H0Z" fill="#6fd08f" />
      <path d="M0,28 C360,-20 620,80 940,78 C1180,76 1320,62 1440,40 V90 H0Z" fill="#00351f" />
    </svg>
    <svg aria-hidden="true" viewBox="0 0 600 200" preserveAspectRatio="none" className="absolute bottom-0 right-0 w-2/5 h-36 pointer-events-none">
      <path d="M0,200 C260,190 420,120 600,0 V200Z" fill="#0b8a47" opacity="0.45" />
      <path d="M180,200 C380,180 500,130 600,60 V200Z" fill="#00512d" />
    </svg>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-8">
      <div className="grid md:grid-cols-[1.1fr_1.6fr_0.6fr] gap-8 md:gap-0 md:divide-x divide-white/30 items-center">
        <button onClick={() => navigate('home')} className="flex items-center gap-4 text-left">
          <img src="/logo-green.svg" alt="" className="w-20 h-20 rounded-full shrink-0" />
          <span className="leading-tight">
            <span className="block font-display text-3xl font-extrabold">Green</span>
            <span className="block text-base font-medium">Emergências Médicas</span>
          </span>
        </button>

        <ul className="space-y-3 md:px-10 text-base md:text-lg font-medium">
          <li>
            <a href="tel:1937923947" className="inline-flex items-center gap-3 hover:text-emerald-300"><Phone size={20} className="shrink-0" /> (19) 3792-3947</a>
          </li>
          <li>
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 hover:text-emerald-300">
              <MessageCircle size={20} className="shrink-0" /> (19) 99804-9901
            </a>
          </li>
          <li>
            <a href="mailto:atendimento@greenemergencias.com.br" className="inline-flex items-center gap-3 hover:text-emerald-300 text-sm sm:text-base md:text-lg">
              <Mail size={20} className="shrink-0" /> atendimento@greenemergencias.com.br
            </a>
          </li>
        </ul>

        <div className="md:pl-10">
          <p className="font-semibold mb-3">Siga-nos</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="hover:text-emerald-300"><Facebook size={28} /></a>
            <a href="#" aria-label="Instagram" className="hover:text-emerald-300"><Instagram size={28} /></a>
          </div>
        </div>
      </div>

      <p className="flex items-start md:items-center md:justify-center gap-3 mt-9 text-sm md:text-base">
        <MapPin size={20} className="shrink-0" /> R. José da Silva Gonçalo, 28 - Jardim Boa Esperança, Limeira - SP
      </p>

      <div className="mt-7 pt-6 border-t border-white/15 pr-20 md:px-20 text-xs text-emerald-50/80 md:text-center">
        <nav aria-label="Links do rodapé" className="flex flex-wrap md:justify-center gap-x-5 gap-y-2 mb-4">
          {links.map((l) => (
            <button key={l.label} onClick={() => navigate(l.page, l.id)} className="hover:text-white hover:underline">{l.label}</button>
          ))}
        </nav>
        © 2026 Green Emergências Médicas. Todos os direitos reservados.
      </div>
    </div>
  </footer>
);

export default Footer;

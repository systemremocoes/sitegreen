import React from 'react';
import { MessageCircle, Activity, CalendarClock } from 'lucide-react';
import { Page } from '../App';

interface HeroProps {
  onNavigate?: (page: Page, serviceId?: string) => void;
  onOpenRequestModal?: () => void;
}

const WHATSAPP_URL =
  'https://wa.me/5519998049901?text=Ol%C3%A1!%20Encontrei%20a%20Green%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento%20de%20ambul%C3%A2ncia.';

const Hero: React.FC<HeroProps> = ({ onNavigate, onOpenRequestModal }) => {
  return (
    <div className="relative overflow-hidden bg-white lg:min-h-[max(100vh,53vw)] flex items-start lg:items-center">
      {/* Ambulância e ondas da base: mesmas coordenadas, para o encaixe valer em qualquer largura */}
      <svg
        role="img"
        aria-label="Ambulância Green Emergências Médicas"
        viewBox="0 160 1487 840"
        className="absolute bottom-0 right-0 w-[170%] lg:w-full max-w-none pointer-events-none"
      >
        <defs>
          <linearGradient id="heroFadeX" x1="0" x2="1">
            <stop offset="0" stopColor="#000" />
            <stop offset="0.2" stopColor="#fff" />
          </linearGradient>
          <linearGradient id="heroFadeY" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0.02" stopColor="#000" />
            <stop offset="0.16" stopColor="#000" stopOpacity="0" />
          </linearGradient>
          <mask id="heroMask">
            <rect x="875" y="150" width="612" height="780" fill="url(#heroFadeX)" />
            <rect x="875" y="150" width="612" height="780" fill="url(#heroFadeY)" />
          </mask>
          <linearGradient id="heroPale" x1="0" x2="1">
            <stop offset="0" stopColor="#8fd3ab" />
            <stop offset="0.45" stopColor="#c9ead6" />
            <stop offset="1" stopColor="#7cc29b" />
          </linearGradient>
          <linearGradient id="heroGreen" x1="0" x2="1">
            <stop offset="0" stopColor="#2fae66" />
            <stop offset="0.4" stopColor="#0b8a47" />
            <stop offset="1" stopColor="#007a3d" />
          </linearGradient>
          <linearGradient id="heroDark" x1="0" x2="1">
            <stop offset="0" stopColor="#003d26" />
            <stop offset="1" stopColor="#00592f" />
          </linearGradient>
        </defs>
        <image href="/hero-ambulancia.jpg" x="875" y="150" width="614" height="780" preserveAspectRatio="none" mask="url(#heroMask)" />
        <path d="M0,560 C30,760 130,960 600,950 C830,945 990,930 1110,896 C1240,850 1320,745 1487,710 V1000 H0 Z" fill="url(#heroPale)" />
        <path d="M0,690 C70,850 240,980 640,978 C900,976 1040,940 1180,878 C1300,820 1400,778 1487,762 V1000 H0 Z" fill="url(#heroGreen)" />
        <path d="M0,810 C130,930 330,990 700,992 C1050,994 1220,925 1487,900 V1001 H0 Z" fill="url(#heroDark)" />
      </svg>

      {/* Ondas do topo */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1487 290"
        className="absolute top-0 right-0 w-[200%] lg:w-full max-w-none pointer-events-none"
      >
        <defs>
          <linearGradient id="heroTop" x1="0" x2="1">
            <stop offset="0" stopColor="#86cfa5" stopOpacity="0" />
            <stop offset="0.45" stopColor="#7acca0" stopOpacity="0.7" />
            <stop offset="1" stopColor="#a7dcbd" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="heroLines" gradientUnits="userSpaceOnUse" x1="560" x2="1400" y1="0" y2="0">
            <stop offset="0" stopColor="#2f9e63" stopOpacity="0" />
            <stop offset="0.35" stopColor="#2f9e63" />
            <stop offset="1" stopColor="#2f9e63" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="heroLinesLeft" gradientUnits="userSpaceOnUse" x1="0" x2="140" y1="0" y2="0">
            <stop offset="0" stopColor="#2f9e63" />
            <stop offset="1" stopColor="#2f9e63" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M420,40 C600,20 700,92 850,88 C1020,84 1110,14 1340,0 H560 Z" fill="url(#heroTop)" />
        <path d="M640,0 C760,70 900,70 1080,0 Z" fill="#3fa56d" opacity="0.2" />
        <g fill="none" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path
              key={i}
              stroke="url(#heroLines)"
              opacity={0.2 + i * 0.1}
              d={`M560,${50 + i * 4} C700,${62 + i * 8} 780,${105 + i * 10} 900,${98 + i * 11} C1040,${88 + i * 10} 1130,${20 + i * 8} ${1345 + i * 14},0`}
            />
          ))}
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <path key={`e${i}`} stroke="url(#heroLinesLeft)" opacity={0.2 + i * 0.08} d={`M0,${245 + i * 7} C30,${215 + i * 5} 70,${190 + i * 3} 150,${178 + i * 2}`} />
          ))}
        </g>
      </svg>

      <div className="relative z-10 w-full px-5 sm:px-8 lg:px-[5.2vw] pt-32 pb-[88vw] sm:pb-[76vw] lg:pt-32 lg:pb-[9vw]">
        <div className="max-w-xl lg:max-w-[54vw]">
          <div className="inline-flex items-center gap-2.5 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-2 rounded-full mb-5">
            <Activity size={18} className="shrink-0" />
            <span className="text-[11px] sm:text-sm font-semibold uppercase tracking-wide">Excelência em Remoções e Emergências</span>
          </div>

          <h1 className="text-[clamp(2.4rem,5.2vw,6rem)] font-extrabold leading-[1.04] mb-5 tracking-tight text-[#003b26]">
            Sua Vida em
            <span className="block bg-gradient-to-r from-[#00833f] to-[#06a552] bg-clip-text text-transparent pb-[0.12em]">
              Primeiro Lugar.
            </span>
          </h1>

          <p className="text-base lg:text-[clamp(1.05rem,1.45vw,1.6rem)] text-[#0f3a29] mb-7 leading-relaxed max-w-xl lg:max-w-[44vw]">
            Segurança, conforto e agilidade no transporte de pacientes.
            Frota moderna de UTI e Suporte Básico com equipe especializada para atender Limeira e região com excelência.
          </p>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 whitespace-nowrap">
            {(onOpenRequestModal || onNavigate) && (
              <button
                type="button"
                onClick={() => (onOpenRequestModal ? onOpenRequestModal() : onNavigate?.('schedule'))}
                className="cta-pulse sm:order-last flex items-center justify-center gap-3 bg-gradient-to-b from-[#06914a] to-[#00753a] hover:to-[#005f2f] text-white px-8 py-5 rounded-2xl text-xl font-bold transition-colors"
              >
                <CalendarClock size={26} className="shrink-0" />
                <span>Solicitar Remoção</span>
              </button>
            )}

            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp (19) 99804-9901"
              className="flex items-center justify-center gap-3 bg-white hover:bg-emerald-50 text-[#003b26] px-7 py-4 rounded-2xl text-lg font-semibold transition-colors shadow-lg shadow-emerald-900/10 border border-emerald-200"
            >
              <MessageCircle size={22} className="text-emerald-700 shrink-0" />
              <span>(19) 99804-9901</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;

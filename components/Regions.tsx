import React, { useState } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';

interface RegionsProps {
  onOpenRequestModal?: () => void;
}

const regions = [
  'Limeira (Sede)', 'Cordeirópolis', 'Iracemápolis', 'Americana', "Santa Bárbara d'Oeste",
  'Piracicaba', 'Araras', 'Rio Claro', 'Sumaré', 'Campinas e Região', 'Grande São Paulo', 'Litoral Paulista'
];

const SP_OUTLINE =
  'M62,325 95,292 140,262 172,208 182,172 208,132 240,114 252,93 278,87 325,97 372,103 392,128 440,116 490,108 528,114 542,130 540,150 556,175 546,200 575,238 610,246 648,208 665,160 690,140 718,132 745,150 778,152 800,182 802,215 830,238 828,262 845,308 935,290 965,312 935,336 850,372 830,385 765,432 745,464 688,447 665,462 625,467 545,506 515,510 480,548 455,530 408,520 418,490 388,462 380,405 345,365 255,357 230,335 190,330 130,322Z';

const Regions: React.FC<RegionsProps> = ({ onOpenRequestModal }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative py-12 overflow-hidden">
      {/* Ondas claras de fundo */}
      <svg aria-hidden="true" viewBox="0 0 1440 400" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
        <path d="M0,40 C300,0 420,160 720,150 C1020,140 1200,10 1440,0 V290 C1150,250 1000,330 700,320 C380,310 220,340 0,390Z" fill="#e3f5ea" />
        <path d="M0,170 C260,190 420,290 720,270 C1020,250 1220,130 1440,120 V290 C1150,250 1000,330 700,320 C380,310 220,340 0,390Z" fill="#c9ead6" />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#005a32] to-[#00351f] text-white shadow-xl p-7 md:p-10">
          <div className="grid md:grid-cols-[1.2fr_1fr] gap-8 items-center">
            <div className="flex items-start gap-5">
              <MapPin size={52} fill="#fff" stroke="#00512d" strokeWidth={1.5} className="shrink-0 hidden sm:block" aria-hidden="true" />
              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-2">Área de Atendimento</h2>
                <p className="text-emerald-50/90 text-sm md:text-lg leading-relaxed mb-5 max-w-md">
                  Atendemos Limeira e toda a região, garantindo agilidade e suporte onde você precisar.
                </p>
                <button
                  type="button"
                  onClick={() => setOpen(!open)}
                  aria-expanded={open}
                  aria-controls="cidades-atendidas"
                  className="inline-flex items-center gap-2 bg-[#0b8a47] hover:bg-[#0a9d50] px-5 py-2.5 rounded-full text-sm font-semibold transition-colors"
                >
                  {open ? 'Ocultar cidades' : 'Ver Área de Atendimento'}
                  <ArrowRight size={16} className={`transition-transform ${open ? '-rotate-90' : ''}`} />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-center gap-5 md:border-l border-white/30 md:pl-8">
              <svg viewBox="40 60 950 510" className="w-44 sm:w-56 lg:w-72 shrink-0" role="img" aria-label="Mapa do estado de São Paulo com Limeira marcada">
                <path d={SP_OUTLINE} fill="rgba(255,255,255,0.06)" stroke="#fff" strokeWidth="7" strokeLinejoin="round" />
                <path d="M638,345 C605,290 575,262 575,222 a63,63 0 0 1 126,0 C701,262 671,290 638,345Z" fill="#fff" stroke="#12b064" strokeWidth="16" />
                <circle cx="638" cy="222" r="23" fill="#12b064" />
              </svg>
              <p className="font-semibold text-sm md:text-lg leading-snug">Limeira - SP<br />e Região</p>
            </div>
          </div>

          {open && (
            <div id="cidades-atendidas" className="mt-8 pt-6 border-t border-white/20 animate-fadeIn">
              <ul className="flex flex-wrap gap-2.5">
                {regions.map((region) => (
                  <li key={region} className="px-4 py-2 rounded-full bg-white/10 border border-white/15 text-sm font-medium">{region}</li>
                ))}
              </ul>
              {onOpenRequestModal && (
                <button type="button" onClick={onOpenRequestModal} className="mt-6 bg-white text-[#003b26] hover:bg-emerald-50 px-6 py-3 rounded-full text-sm font-bold transition-colors">
                  Solicitar Remoção Agora
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Regions;

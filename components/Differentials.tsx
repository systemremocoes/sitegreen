import React from 'react';
import { Ambulance, Clock, MapPin, ShieldCheck } from 'lucide-react';
import SectionTitle from './SectionTitle';

const diffs = [
  { title: 'Equipe Especializada', desc: 'Profissionais treinados e experientes.', icon: ShieldCheck },
  { title: 'Frota Moderna', desc: 'Ambulâncias equipadas para cada necessidade.', icon: Ambulance },
  { title: 'Atendimento 24h', desc: 'Assistência a qualquer hora do dia.', icon: Clock },
  { title: 'Atendimento Regional', desc: 'Limeira e região.', icon: MapPin }
];

const Differentials: React.FC = () => (
  <div className="py-16 bg-white overflow-hidden">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.45fr_1fr] gap-10 items-center">
      <div>
        <SectionTitle title="Por que escolher a" highlight="Green?" subtitle="Compromisso com a vida, em todos os momentos." />
        <div className="grid grid-cols-2 gap-4 mt-8">
          {diffs.map(({ title, desc, icon: Icon }) => (
            <div
              key={title}
              className="flex flex-col items-center text-center bg-white rounded-2xl px-3 py-6 border border-slate-100 shadow-[0_4px_20px_rgba(0,59,38,0.08)]"
            >
              <Icon size={40} strokeWidth={1.8} className="text-[#0b8a47] mb-3" aria-hidden="true" />
              <h3 className="font-bold text-sm md:text-base text-[#003b26] mb-1">{title}</h3>
              <p className="text-xs md:text-sm text-slate-600 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>

      <img
        src="/equipe-green.jpg"
        alt="Socorrista da Green com a maca ao lado da ambulância"
        loading="lazy"
        className="w-full aspect-[16/10] lg:aspect-auto lg:h-[380px] object-cover object-left rounded-3xl border-2 border-emerald-500 shadow-xl"
      />
    </div>
  </div>
);

export default Differentials;

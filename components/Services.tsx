import React from 'react';
import {
  Ambulance,
  ArrowRight,
  BriefcaseMedical,
  HeartPulse,
  Hospital,
  LucideIcon,
  ShieldCheck,
  Siren,
  Stethoscope,
  Users
} from 'lucide-react';
import { Page } from '../App';
import SectionTitle from './SectionTitle';

interface ServicesProps {
  onNavigate: (page: Page, serviceId?: string) => void;
}

const services: Array<{ title: string; desc: string; icon: LucideIcon; id?: string }> = [
  { title: 'Remoções Médicas', desc: 'Transporte seguro e humanizado.', icon: Ambulance, id: 'remocoes' },
  { title: 'UTI Móvel', desc: 'Suporte avançado durante o transporte.', icon: HeartPulse, id: 'uti' },
  { title: 'Suporte Intermediário', desc: 'Enfermeiro a bordo durante o trajeto.', icon: Stethoscope, id: 'siv' },
  { title: 'Suporte Básico', desc: 'Atendimento ágil e eficiente.', icon: BriefcaseMedical, id: 'basico' },
  { title: 'Cobertura de Eventos', desc: 'Segurança médica em qualquer evento.', icon: Users, id: 'eventos' },
  { title: 'Transferências Hospitalares', desc: 'Remoções entre unidades com total segurança.', icon: Hospital, id: 'remocoes' },
  { title: 'Área Protegida', desc: 'Para empresas, escolas e condomínios.', icon: ShieldCheck, id: 'area-protegida' },
  { title: 'Atendimento 24h', desc: 'Sempre prontos para atender você.', icon: Siren }
];

const cardClass =
  'group flex flex-col items-center text-center bg-white rounded-2xl px-3 py-6 md:px-5 md:py-8 border border-slate-100 shadow-[0_4px_20px_rgba(0,59,38,0.08)] hover:shadow-[0_8px_28px_rgba(0,59,38,0.16)] hover:border-emerald-300 transition-all';

const Services: React.FC<ServicesProps> = ({ onNavigate }) => (
  <div className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-9">
        <SectionTitle title="Nossos" highlight="Serviços" subtitle="Atendimento completo para todas as suas necessidades:" />
        <button
          onClick={() => onNavigate('ambulances')}
          className="inline-flex items-center gap-2 text-sm font-bold text-emerald-700 hover:text-emerald-900 text-left"
        >
          Ver tipos de ambulâncias <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {services.map(({ title, desc, icon: Icon, id }) => {
          const content = (
            <>
              <Icon size={46} strokeWidth={1.8} className="text-[#0b8a47] mb-4 group-hover:scale-110 transition-transform" aria-hidden="true" />
              <span className="font-display font-bold text-sm md:text-lg leading-tight text-[#003b26] mb-2">{title}</span>
              <span className="text-xs md:text-sm text-slate-600 leading-relaxed max-w-[200px]">{desc}</span>
            </>
          );
          return id ? (
            <button key={title} type="button" onClick={() => onNavigate('service-detail', id)} className={cardClass}>
              {content}
            </button>
          ) : (
            <a key={title} href="tel:1937923947" className={cardClass}>
              {content}
            </a>
          );
        })}
      </div>
    </div>
  </div>
);

export default Services;

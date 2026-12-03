import React from 'react';
import SectionTitle from './SectionTitle';

const partners = [
  { name: 'Saúde Caixa', color: '#005ca9' },
  { name: 'Hapvida', color: '#d9580d' },
  { name: 'Unimed', color: '#00804e' },
  { name: 'PRONEP', color: '#1d4f9c' },
  { name: 'HFC Saúde', color: '#1769aa' }
];

const Partners: React.FC = () => (
  <div className="pt-14 pb-32 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <SectionTitle center title="Atendemos Todos os Convênios" subtitle="Trabalhamos com os principais planos de saúde do mercado." />
      <ul className="flex flex-wrap justify-center gap-4 md:gap-5 mt-8">
        {partners.map((p) => (
          <li
            key={p.name}
            style={{ color: p.color }}
            className="font-display flex items-center justify-center min-w-[150px] md:min-w-[200px] h-16 px-6 rounded-full bg-white border border-slate-100 shadow-[0_4px_18px_rgba(0,59,38,0.10)] text-lg md:text-xl font-bold"
          >
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  </div>
);

export default Partners;

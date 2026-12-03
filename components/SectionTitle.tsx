import React from 'react';
import { Activity } from 'lucide-react';

interface SectionTitleProps {
  title: string;
  highlight?: string;
  subtitle: string;
  center?: boolean;
}

/** Título padrão das seções da página inicial: batimento, título em dois tons e subtítulo. */
const SectionTitle: React.FC<SectionTitleProps> = ({ title, highlight, subtitle, center }) => (
  <div className={center ? 'text-center' : ''}>
    <h2 className={`flex items-center gap-3 text-2xl md:text-4xl font-extrabold tracking-tight text-[#003b26] ${center ? 'justify-center' : ''}`}>
      <Activity className="text-[#0b9a50] shrink-0 w-7 h-7 md:w-9 md:h-9" aria-hidden="true" />
      <span>
        {title}
        {highlight && <span className="text-[#0b8a47]"> {highlight}</span>}
      </span>
    </h2>
    <p className="mt-2 text-sm md:text-lg text-slate-600">{subtitle}</p>
  </div>
);

export default SectionTitle;

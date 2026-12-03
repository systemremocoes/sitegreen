import React from 'react';
import { MessageCircle } from 'lucide-react';

/** Fica logo acima do botão do assistente virtual (ChatBot). */
const WhatsAppButton: React.FC = () => {
  return (
    <a
      href="https://wa.me/5519998049901?text=Ol%C3%A1!%20Encontrei%20a%20Green%20no%20Google%20e%20gostaria%20de%20um%20or%C3%A7amento%20de%20ambul%C3%A2ncia."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-[6.5rem] right-7 z-[60] w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-2xl transition-colors"
      aria-label="Falar no WhatsApp com a Green Emergências"
    >
      <MessageCircle size={28} />
    </a>
  );
};

export default WhatsAppButton;

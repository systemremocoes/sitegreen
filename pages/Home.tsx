import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import PlansPromo from '../components/PlansPromo';
import Differentials from '../components/Differentials';
import Partners from '../components/Partners';
import Regions from '../components/Regions';
import HomePopup from '../components/HomePopup';
import { Page } from '../App';

interface HomeProps {
  onNavigate: (page: Page, serviceId?: string) => void;
  onOpenRequestModal: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, onOpenRequestModal }) => {
  return (
    <>
      <Hero onNavigate={onNavigate} onOpenRequestModal={onOpenRequestModal} />
      <section id="servicos">
        <Services onNavigate={onNavigate} onOpenRequestModal={onOpenRequestModal} />
      </section>
      <section id="planos">
        <PlansPromo onNavigate={onNavigate} />
      </section>
      <section id="diferenciais">
        <Differentials />
      </section>
      <section id="regioes">
        <Regions onOpenRequestModal={onOpenRequestModal} />
      </section>
      <section id="convenios">
        <Partners />
      </section>
      <HomePopup onOpenRequestModal={onOpenRequestModal} />
    </>
  );
};

export default Home;

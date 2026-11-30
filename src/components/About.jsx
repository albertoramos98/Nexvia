import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Award, Handshake, MapPin } from './Icons';
import { useSiteContent } from '../context/SiteContentContext';

const iconMap = {
  Award: Award,
  MapPin: MapPin,
  Handshake: Handshake
};

export function About() {
  const { content } = useSiteContent();
  const { about } = content;

  return (
    <section id="quem-somos" className="py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow={about.eyebrow}
          title={
            <>
              {about.titlePart1}
              <span className="text-gradient-brand">{about.titleHighlight}</span>
              {about.titleEnd}
            </>
          }
          text={about.text}
        />

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {about.cards.map((card, idx) => {
            const IconComponent = iconMap[card.icon] || Award;
            return (
              <div
                key={card.title}
                className="reveal bg-card-gradient rounded-3xl border border-border p-6"
                style={{ '--reveal-delay': `${idx * 80}ms` }}
              >
                <div className="bg-brand-gradient shadow-glow grid size-12 place-items-center rounded-2xl text-navy">
                  <IconComponent className="size-6" />
                </div>
                <h3 className="font-brand mt-5 text-lg leading-tight">{card.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{card.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

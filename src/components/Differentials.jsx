import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Award, Handshake, MapPin, Package, Palette } from './Icons';
import { useSiteContent } from '../context/SiteContentContext';

const iconMap = {
  Palette: Palette,
  Award: Award,
  Package: Package,
  Handshake: Handshake,
  MapPin: MapPin
};

export function Differentials() {
  const { content } = useSiteContent();
  const { differentials } = content;

  return (
    <section id="diferenciais" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <SectionHeader
          eyebrow={differentials.eyebrow}
          title={
            <>
              {differentials.titlePart1}
              <span className="text-gradient-brand">{differentials.titleHighlight}</span>
            </>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {differentials.cards.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || Award;
            return (
              <div
                key={item.title}
                className="reveal bg-card-gradient rounded-3xl border border-border p-6 transition-colors hover:border-cyan/50"
                style={{ '--reveal-delay': `${idx * 80}ms` }}
              >
                <div className="bg-brand-gradient shadow-glow grid size-12 place-items-center rounded-2xl text-navy">
                  <IconComponent className="size-6" />
                </div>
                <h3 className="font-brand mt-5 text-lg leading-tight">{item.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{item.text}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { SectionHeader } from './SectionHeader';
import { Award, Handshake, MapPin, ShieldCheck } from './Icons';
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

        {/* Missão, Visão e Propósito */}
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
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{card.text}</p>
              </div>
            );
          })}
        </div>

        {/* Princípios e Relacionamentos: Nossos Valores + Nosso Compromisso */}
        {Array.isArray(about.values) && about.values.length > 0 && (
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <div
              className="reveal bg-card-gradient rounded-3xl border border-border p-6"
              style={{ '--reveal-delay': '160ms' }}
            >
              <p className="eyebrow">Princípios e relacionamentos</p>
              <h3 className="font-brand mt-2 text-xl text-gradient-brand">
                {about.valuesTitle || 'Nossos Valores'}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                {about.values.map((val, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-cyan" />
                    <span>{val}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="reveal bg-card-gradient flex flex-col justify-between rounded-3xl border border-cyan/40 p-6"
              style={{ '--reveal-delay': '240ms' }}
            >
              <div>
                <p className="eyebrow">Relacionamento de longo prazo</p>
                <h3 className="font-brand mt-2 text-xl text-gradient-brand">
                  {about.commitmentTitle || 'Nosso Compromisso'}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {about.commitmentText}
                </p>
              </div>

              {about.commitmentTagline && (
                <div className="mt-6 border-t border-border pt-4">
                  <p className="font-brand text-lg text-cyan">{about.commitmentTagline}</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}

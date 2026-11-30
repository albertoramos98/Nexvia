import React from 'react';
import { SectionHeader } from './SectionHeader';
import { CalendarClock, Package, Palette, Truck } from './Icons';
import { useSiteContent } from '../context/SiteContentContext';

const iconMap = {
  Palette: Palette,
  Package: Package,
  Truck: Truck
};

export function Deadlines() {
  const { content } = useSiteContent();
  const { deadlines } = content;

  return (
    <section id="prazos" className="relative overflow-hidden border-y border-border bg-navy-soft/40 py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader
          eyebrow={deadlines.eyebrow}
          title={
            <>
              {deadlines.titlePart1}
              <span className="text-gradient-brand">{deadlines.titleHighlight}</span>
            </>
          }
        />

        <ol className="mt-12 grid gap-4 md:grid-cols-3">
          {deadlines.steps.map((step, idx) => {
            const IconComponent = iconMap[step.icon] || Package;
            return (
              <li
                key={step.title}
                className="reveal relative rounded-3xl border border-border bg-background/60 p-6"
                style={{ '--reveal-delay': `${idx * 100}ms` }}
              >
                <div className="flex items-center justify-between">
                  <span className="eyebrow">Etapa {idx + 1}</span>
                  <IconComponent className="size-5 text-cyan" />
                </div>
                <p className="font-brand mt-4 text-5xl text-gradient-brand">{step.value}</p>
                <p className="text-sm font-semibold uppercase tracking-wider text-silver">{step.unit}</p>
                <h3 className="font-brand mt-4 text-lg">{step.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{step.text}</p>
              </li>
            );
          })}
        </ol>

        <p className="reveal mt-6 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">
          <CalendarClock className="size-4 text-cyan" /> Prazos contados em dias úteis.
        </p>
      </div>
    </section>
  );
}

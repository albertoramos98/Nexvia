import React from 'react';
import { trackConversion } from '../utils/analytics';
import { useSiteContent } from '../context/SiteContentContext';

export function Footer({ onOpenPrivacy, onNavigateAdmin }) {
  const { content, getWhatsAppUrl } = useSiteContent();
  const { contact, footer, branding } = content;

  const handleWhatsAppFooter = () => {
    trackConversion('whatsapp_click_footer', { label: 'Rodapé' });
  };

  return (
    <footer className="border-t border-border pb-28 pt-12 sm:pb-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 text-center sm:px-6">
        <img
          src={branding.logoMain}
          alt="Logo Nexvia Kapazi Cooperkap"
          loading="lazy"
          width={1600}
          height={800}
          className="logo-fade w-56 sm:w-64"
        />

        <p className="font-brand text-gradient-brand text-2xl">{footer.slogan}</p>

        <div className="flex flex-col gap-2 text-sm text-muted-foreground sm:flex-row sm:flex-wrap sm:justify-center sm:gap-6">
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleWhatsAppFooter}
            className="hover:text-cyan transition-colors"
          >
            WhatsApp {contact.phoneFormatted}
          </a>
          <a
            href={`mailto:${contact.email}`}
            className="hover:text-cyan transition-colors"
          >
            {contact.email}
          </a>
          {contact.cnpj && (
            <span>CNPJ: {contact.cnpj}</span>
          )}
          {contact.website && (
            <a
              href={`https://${contact.website.replace(/^https?:\/\//, '')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cyan hover:underline"
            >
              {contact.website}
            </a>
          )}
        </div>

        {/* Links Institucionais, LGPD e Acesso Admin */}
        <div className="flex flex-wrap justify-center gap-4 text-xs text-muted-foreground/80">
          <button
            type="button"
            onClick={onOpenPrivacy}
            className="hover:text-cyan underline underline-offset-4 cursor-pointer transition-colors"
          >
            Política de Privacidade e LGPD
          </button>
          <span>·</span>
          <span>Recife, Região Metropolitana e Pernambuco</span>
          <span>·</span>
          <button
            type="button"
            onClick={onNavigateAdmin}
            className="hover:text-cyan underline underline-offset-4 cursor-pointer text-muted-foreground/60 transition-colors"
            title="Acesso à página /admin"
          >
            Painel Admin
          </button>
        </div>

        <p className="text-xs text-muted-foreground/70">
          © {new Date().getFullYear()} {footer.copyright}
        </p>
      </div>
    </footer>
  );
}

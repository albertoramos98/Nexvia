/**
 * Módulo de Rastreamento de Conversões para Google Ads & Google Analytics
 * Configurado com a conta oficial do Google Ads: AW-18600283275
 * Evento de conversão oficial: ads_conversion_Solicitar_cota_o_1
 */

export const GOOGLE_ADS_ID =
  (typeof window !== 'undefined' && window.GOOGLE_ADS_ID) ||
  import.meta.env.VITE_GOOGLE_ADS_ID ||
  'AW-18600283275';

export const GOOGLE_ADS_CONVERSION_EVENT =
  (typeof window !== 'undefined' && window.GOOGLE_ADS_CONVERSION_EVENT) ||
  'ads_conversion_Solicitar_cota_o_1';

/**
 * Dispara evento de conversão/lead para o Google Ads e GA4
 * @param {string} action Nome da ação (ex: 'whatsapp_click', 'form_submit')
 * @param {object} params Parâmetros extras (produto, empresa, origem)
 */
export function trackConversion(action, params = {}) {
  try {
    const eventPayload = {
      event_category: 'Conversao_Nexvia',
      event_label: params.product || params.label || action,
      value: 1.0,
      currency: 'BRL',
      ...params
    };

    // 1. Envia via dataLayer (compatível com Google Tag Manager)
    if (typeof window !== 'undefined') {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({
        event: GOOGLE_ADS_CONVERSION_EVENT,
        action: action,
        ...eventPayload
      });
      window.dataLayer.push({
        event: 'generate_lead',
        action: action,
        ...eventPayload
      });
    }

    // 2. Envia via gtag (Google Ads direto)
    if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
      // Dispara a conversão oficial configurada no Google Ads: "Solicitar cotação 1"
      window.gtag('event', GOOGLE_ADS_CONVERSION_EVENT, eventPayload);

      // Evento de Lead padrão do GA4
      window.gtag('event', 'generate_lead', eventPayload);

      // Evento com a ação detalhada (ex: whatsapp_click_hero, whatsapp_click_product)
      window.gtag('event', action, eventPayload);

      console.log(`[Google Ads] Conversão registrada: ${GOOGLE_ADS_CONVERSION_EVENT} (${action})`, eventPayload);
    }
  } catch (err) {
    console.warn('[Tracking Error]', err);
  }
}

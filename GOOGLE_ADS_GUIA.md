# Guia de Google Ads – Nexvia Kapazi Cooperkap

Este documento documenta a configuração do Google Ads já **ativa e integrada** no site da Nexvia.

---

## 1. Dados da Conta Configurada

- **ID da Tag Global (gtag.js)**: `AW-18600283275`
- **Nome do Evento de Conversão Ativo**: `ads_conversion_Solicitar_cota_o_1`
- **Ação de Conversão Correspondente no Google Ads**: `Solicitar cotação 1`

---

## 2. Como Funciona o Rastreamento Automático

Cada vez que um visitante interage com o site para pedir um orçamento, o sistema dispara a conversão **`ads_conversion_Solicitar_cota_o_1`** diretamente para o Google Ads.

### Ações que disparam a conversão:
1. **Clique no botão "Falar no WhatsApp" do Hero** (topo da página).
2. **Clique no botão flutuante do WhatsApp** (canto inferior direito).
3. **Clique em "Pedir orçamento" em qualquer um dos 30 produtos** (envia o nome e categoria do produto).
4. **Clique em "Pedir orçamento" nas sugestões do Assistente de IA**.
5. **Clique em "Falar com um consultor" no Assistente de IA**.
6. **Envio do Formulário de Orçamento via WhatsApp**.
7. **Envio do Formulário de Orçamento via E-mail**.
8. **Clique nos cards de contato direto** (WhatsApp e E-mail no formulário e rodapé).

---

## 3. Onde os Códigos Estão Localizados

- **Carregamento da Tag (`index.html`)**:
  ```html
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18600283275"></script>
  <script>
    window.GOOGLE_ADS_ID = "AW-18600283275";
    window.GOOGLE_ADS_CONVERSION_EVENT = "ads_conversion_Solicitar_cota_o_1";
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'AW-18600283275');
  </script>
  ```

- **Módulo de Disparo (`src/utils/analytics.js`)**:
  Dispara `gtag('event', 'ads_conversion_Solicitar_cota_o_1', { ... })` e popula o `dataLayer` para GTM simultaneamente.

---

## 4. Próximos Passos no Painel do Google Ads

1. Acesse sua conta do Google Ads em [ads.google.com](https://ads.google.com).
2. Vá em **Metas > Conversões > Resumo**.
3. A conversão **"Solicitar cotação 1"** aparecerá com o status *"Nenhuma conversão recente"* ou *"Ativa"*.
4. Assim que você ou um cliente clicar em um dos botões do WhatsApp no site publicado, o Google Ads registrará a primeira conversão em até algumas horas.
5. Em sua campanha, defina como meta principal a ação **"Solicitar cotação 1"**.

import React, { createContext, useContext, useState, useEffect } from 'react';
import { defaultSiteContent } from '../data/defaultSiteContent';

const STORAGE_KEY = 'nexvia_site_content_v2';

const SiteContentContext = createContext(null);

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Garante mesclagem segura para não quebrar caso novas propriedades sejam adicionadas
        return {
          ...defaultSiteContent,
          ...parsed,
          contact: { ...defaultSiteContent.contact, ...(parsed.contact || {}) },
          branding: { ...defaultSiteContent.branding, ...(parsed.branding || {}) },
          hero: { ...defaultSiteContent.hero, ...(parsed.hero || {}) },
          about: { ...defaultSiteContent.about, ...(parsed.about || {}) },
          categories: parsed.categories || defaultSiteContent.categories,
          products: parsed.products || defaultSiteContent.products,
          differentials: { ...defaultSiteContent.differentials, ...(parsed.differentials || {}) },
          deadlines: { ...defaultSiteContent.deadlines, ...(parsed.deadlines || {}) },
          cnpj: { ...defaultSiteContent.cnpj, ...(parsed.cnpj || {}) },
          footer: { ...defaultSiteContent.footer, ...(parsed.footer || {}) }
        };
      }
    } catch (e) {
      console.warn('Erro ao carregar conteúdo do localStorage:', e);
    }
    return defaultSiteContent;
  });

  // Salva no localStorage sempre que o conteúdo mudar
  const saveContent = (newContent) => {
    setContent(newContent);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newContent));
    } catch (e) {
      console.error('Erro ao salvar no localStorage:', e);
    }
  };

  // Atualizar uma seção específica (ex: 'hero', 'contact', 'about')
  const updateSection = (sectionName, data) => {
    saveContent({
      ...content,
      [sectionName]: {
        ...content[sectionName],
        ...data
      }
    });
  };

  // Atualizar um produto existente
  const updateProduct = (slug, updatedFields) => {
    const updatedProducts = content.products.map((p) =>
      p.slug === slug ? { ...p, ...updatedFields } : p
    );
    saveContent({ ...content, products: updatedProducts });
  };

  // Adicionar novo produto
  const addProduct = (newProduct) => {
    const newSlug =
      newProduct.slug ||
      newProduct.name
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]/g, '-')
        .replace(/-+/g, '-');

    const productToAdd = {
      ...newProduct,
      slug: newSlug,
      origin: newProduct.origin || 'Nacional',
      warranty: newProduct.warranty || '1 ano',
      spec: newProduct.spec || 'Sob medida',
      image: newProduct.image || '/assets/cleankap-BzrHMsYl.webp'
    };

    saveContent({
      ...content,
      products: [...content.products, productToAdd]
    });
  };

  // Excluir produto
  const deleteProduct = (slug) => {
    const filtered = content.products.filter((p) => p.slug !== slug);
    saveContent({ ...content, products: filtered });
  };

  // Atualizar uma categoria
  const updateCategory = (id, updatedFields) => {
    const updatedCategories = content.categories.map((c) =>
      c.id === id ? { ...c, ...updatedFields } : c
    );
    saveContent({ ...content, categories: updatedCategories });
  };

  // Restaurar dados originais de fábrica
  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setContent(defaultSiteContent);
  };

  // Exportar JSON de backup
  const exportJSON = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(content, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `nexvia-conteudo-${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Importar JSON
  const importJSON = (jsonString) => {
    try {
      const parsed = JSON.parse(jsonString);
      saveContent(parsed);
      return { success: true };
    } catch (err) {
      return { success: false, error: err.message };
    }
  };

  // Utilitário para pegar URL do WhatsApp
  const getWhatsAppUrl = (customText) => {
    const text = customText || content.contact.defaultMessage;
    return `https://wa.me/${content.contact.phoneRaw}?text=${encodeURIComponent(text)}`;
  };

  const getProductWhatsAppUrl = (productName) => {
    return getWhatsAppUrl(
      `Olá! Vim pelo site da Nexvia – Kapazi Cooperkap e gostaria de um orçamento do produto ${productName}.`
    );
  };

  return (
    <SiteContentContext.Provider
      value={{
        content,
        updateSection,
        updateProduct,
        addProduct,
        deleteProduct,
        updateCategory,
        resetToDefaults,
        exportJSON,
        importJSON,
        getWhatsAppUrl,
        getProductWhatsAppUrl
      }}
    >
      {children}
    </SiteContentContext.Provider>
  );
}

export function useSiteContent() {
  const context = useContext(SiteContentContext);
  if (!context) {
    throw new Error('useSiteContent must be used within a SiteContentProvider');
  }
  return context;
}

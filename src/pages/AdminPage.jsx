import React, { useState, useMemo, useEffect } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import { getProductImage } from '../data/products';
import '../styles/admin.css';
import {
  ArrowRight,
  ArrowLeft,
  Package,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
  Search,
  Plus,
  Pencil,
  Trash2,
  Check,
  Copy,
  RotateCcw,
  Download,
  Upload,
  ExternalLink,
  Layers,
  FileText,
  Activity,
  LogOut,
  Settings,
  ImageIcon,
  CheckCircle2,
  AlertCircle,
  X,
  WhatsAppIcon,
  Building2,
  Sparkles
} from '../components/Icons';

const NAV_ITEMS = [
  { id: 'overview', label: 'Visão Geral', shortLabel: 'Início', icon: Sparkles },
  { id: 'produtos', label: 'Catálogo de Produtos', shortLabel: 'Produtos', icon: Package },
  { id: 'categorias', label: 'Linhas & Categorias', shortLabel: 'Linhas', icon: Layers },
  { id: 'textos', label: 'Textos & Contato', shortLabel: 'Conteúdo', icon: FileText },
  { id: 'sistema', label: 'Ads & Backup', shortLabel: 'Sistema', icon: Settings }
];

const CONTENT_SECTIONS = [
  { id: 'hero', label: 'Topo (Hero)' },
  { id: 'contact', label: 'Contato & CNPJ' },
  { id: 'about', label: 'Quem Somos & Valores' },
  { id: 'differentials', label: 'Diferenciais' },
  { id: 'deadlines', label: 'Prazos' }
];

export function AdminPage({ onNavigateHome }) {
  const {
    content,
    updateSection,
    updateProduct,
    addProduct,
    deleteProduct,
    updateCategory,
    resetToDefaults,
    exportJSON,
    importJSON
  } = useSiteContent();

  // Autenticação
  const [isAuthenticated, setIsAuthenticated] = useState(
    () => sessionStorage.getItem('nexvia_admin_auth') === 'true'
  );
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Navegação e feedback (Heurística 1: Visibilidade do status)
  const [activeTab, setActiveTab] = useState('overview');
  const [activeContentTab, setActiveContentTab] = useState('hero');
  const [toast, setToast] = useState(null);
  const [lastSavedAt, setLastSavedAt] = useState(null);
  const [copiedKey, setCopiedKey] = useState('');

  // Filtros de produtos
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('todos');

  // Modal de produto e validação inline (Heurística 5: Prevenção de erros)
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [productFormError, setProductFormError] = useState('');

  // Modal de confirmação próprio (Heurística 3: Controle e liberdade, sem window.confirm)
  const [confirmDialog, setConfirmDialog] = useState(null);

  const notify = (message) => {
    setToast(message);
    setLastSavedAt(
      new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
    );
  };

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Fechar modais com ESC (Heurística 3 e 7)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (confirmDialog) setConfirmDialog(null);
        else if (editingProduct) setEditingProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmDialog, editingProduct]);

  const handleLogin = (e) => {
    e.preventDefault();
    if (passwordInput.trim() === 'Alu241179*') {
      setIsAuthenticated(true);
      sessionStorage.setItem('nexvia_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Senha incorreta. Confira maiúsculas, minúsculas e caracteres especiais.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('nexvia_admin_auth');
    setPasswordInput('');
  };

  const copyToClipboard = (text, key, label) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    notify(`${label} copiado para a área de transferência.`);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  const resolveCategoryCover = (coverSlugOrUrl) => {
    if (!coverSlugOrUrl) return '/assets/cleankap-BzrHMsYl.webp';
    if (
      coverSlugOrUrl.startsWith('/') ||
      coverSlugOrUrl.startsWith('http') ||
      coverSlugOrUrl.startsWith('data:')
    ) {
      return coverSlugOrUrl;
    }
    const found = content.products.find((p) => p.slug === coverSlugOrUrl);
    return found?.image || getProductImage(coverSlugOrUrl);
  };

  const filteredProducts = useMemo(() => {
    const q = productSearch.toLowerCase().trim();
    return content.products.filter((p) => {
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        (p.spec && p.spec.toLowerCase().includes(q)) ||
        (p.origin && p.origin.toLowerCase().includes(q));
      const matchCat = productCategoryFilter === 'todos' || p.category === productCategoryFilter;
      return matchSearch && matchCat;
    });
  }, [content.products, productSearch, productCategoryFilter]);

  const openNewProductModal = () => {
    setProductFormError('');
    setEditingProduct({
      name: '',
      slug: '',
      category: content.categories[0]?.id || 'entrada',
      description: '',
      spec: '8 mm',
      warranty: '1 ano',
      origin: 'Nacional',
      image: '/assets/cleankap-BzrHMsYl.webp'
    });
    setIsNewProduct(true);
  };

  const openEditProductModal = (product) => {
    setProductFormError('');
    setEditingProduct({ ...product });
    setIsNewProduct(false);
  };

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 2.5 * 1024 * 1024) {
      setProductFormError('Imagem maior que 2,5 MB. Use uma imagem otimizada para manter o site rápido.');
      return;
    }
    setProductFormError('');
    const reader = new FileReader();
    reader.onloadend = () => {
      setEditingProduct((prev) => ({ ...prev, image: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct.name.trim()) {
      setProductFormError('Informe o nome do produto antes de salvar.');
      return;
    }
    if (!editingProduct.description.trim()) {
      setProductFormError('Informe uma descrição comercial para o produto.');
      return;
    }

    if (isNewProduct) {
      addProduct(editingProduct);
      notify(`Produto "${editingProduct.name.trim()}" adicionado ao catálogo.`);
    } else {
      updateProduct(editingProduct.slug, editingProduct);
      notify(`Produto "${editingProduct.name.trim()}" atualizado.`);
    }
    setEditingProduct(null);
    setProductFormError('');
  };

  const requestDeleteProduct = (product) => {
    setConfirmDialog({
      title: `Excluir "${product.name}"?`,
      description:
        'Este produto será removido do catálogo público imediatamente. Você poderá restaurar os dados originais de fábrica na aba Sistema se precisar.',
      confirmLabel: 'Sim, excluir produto',
      onConfirm: () => {
        deleteProduct(product.slug);
        setConfirmDialog(null);
        notify(`Produto "${product.name}" removido do catálogo.`);
      }
    });
  };

  const requestResetDefaults = () => {
    setConfirmDialog({
      title: 'Restaurar dados originais?',
      description:
        'Todas as edições salvas neste navegador serão substituídas pelo portfólio oficial atual (31 produtos, 6 linhas e dados de contato do PDF).',
      confirmLabel: 'Restaurar padrões',
      onConfirm: () => {
        resetToDefaults();
        setConfirmDialog(null);
        notify('Portfólio original restaurado com sucesso.');
      }
    });
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const res = importJSON(event.target.result);
      if (res.success) {
        notify('Backup importado com sucesso.');
      } else {
        notify(`Não foi possível importar: ${res.error}`);
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleTestAdsConversion = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'ads_conversion_Solicitar_cota_o_1', {
        event_category: 'test',
        event_label: 'Painel Admin'
      });
      notify('Evento de teste "ads_conversion_Solicitar_cota_o_1" disparado para AW-18600283275.');
    } else {
      notify('Tag AW-18600283275 pronta — ambiente local sem gtag ativo.');
    }
  };

  // =========================================================================
  // TELA DE LOGIN (MOBILE-FIRST, LIMPA E PADRONIZADA)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="adm-root adm-login-page">
        <div className="adm-login-card">
          <div className="adm-login-brand">
            <img
              src={content.branding.logoWide}
              alt="Nexvia Kapazi Cooperkap"
              className="adm-login-logo"
            />
            <span className="adm-login-pill">
              <span className="adm-dot-live" />
              Painel Administrativo
            </span>
            <h1 className="adm-login-title">Entrar na gestão</h1>
            <p className="adm-login-subtitle">
              Gerencie os {content.products.length} produtos, {content.categories.length} linhas,
              textos institucionais e contatos do site.
            </p>
          </div>

          <form onSubmit={handleLogin} className="adm-form-stack" noValidate>
            <div className="adm-field">
              <div className="adm-label-row">
                <label htmlFor="adm-pass" className="adm-label">
                  Senha de acesso
                </label>
                <span className="adm-hint">Uso restrito</span>
              </div>

              <div className="adm-input-wrap">
                <span className="adm-input-icon-left" aria-hidden="true">
                  <Lock className="size-4" />
                </span>
                <input
                  id="adm-pass"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Digite a senha do painel"
                  autoComplete="current-password"
                  autoFocus
                  className={`adm-input adm-input-has-left adm-input-has-right ${
                    authError ? 'adm-input-error' : ''
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="adm-input-action-right"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>

              {authError && (
                <div className="adm-alert adm-alert-danger" role="alert" style={{ marginTop: 8 }}>
                  <AlertCircle className="size-4 shrink-0" style={{ marginTop: 2 }} />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button type="submit" className="adm-btn adm-btn-primary adm-btn-full">
              <span>Acessar painel</span>
              <ArrowRight className="size-4" />
            </button>
          </form>

          <div className="adm-login-footer">
            <button
              type="button"
              onClick={onNavigateHome}
              className="adm-btn adm-btn-ghost adm-btn-sm"
            >
              <ArrowLeft className="size-3.5" />
              <span>Voltar ao site</span>
            </button>

            <span
              className="adm-hint"
              style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
            >
              <ShieldCheck className="size-4" style={{ color: 'var(--adm-cyan)' }} />
              Sessão protegida
            </span>
          </div>
        </div>
      </div>
    );
  }

  const currentNav = NAV_ITEMS.find((i) => i.id === activeTab) || NAV_ITEMS[0];

  // =========================================================================
  // PAINEL AUTENTICADO (MOBILE-FIRST + SIDEBAR DESKTOP)
  // =========================================================================
  return (
    <div className="adm-root adm-shell">
      {/* Toast Acessível */}
      {toast && (
        <div className="adm-toast" role="status" aria-live="polite">
          <CheckCircle2 className="size-5 shrink-0" style={{ color: 'var(--adm-cyan)' }} />
          <span>{toast}</span>
        </div>
      )}

      {/* TOPBAR MOBILE (< 1024px) */}
      <header className="adm-mobile-topbar">
        <div className="adm-mobile-topbar-left">
          <img
            src={content.branding.logoWide}
            alt="Nexvia"
            className="adm-mobile-topbar-logo"
          />
          <span className="adm-mobile-topbar-divider" aria-hidden="true" />
          <span className="adm-mobile-topbar-title">{currentNav.shortLabel}</span>
        </div>

        <div className="adm-mobile-topbar-actions">
          <button
            type="button"
            onClick={onNavigateHome}
            className="adm-icon-btn"
            aria-label="Abrir site público"
            title="Ver site público"
          >
            <ExternalLink className="size-4" />
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="adm-icon-btn adm-icon-btn-danger"
            aria-label="Sair do painel"
            title="Sair"
          >
            <LogOut className="size-4" />
          </button>
        </div>
      </header>

      {/* SIDEBAR DESKTOP (>= 1024px) */}
      <aside className="adm-sidebar" aria-label="Navegação administrativa">
        <div>
          <div className="adm-sidebar-header">
            <img
              src={content.branding.logoWide}
              alt="Nexvia Kapazi Cooperkap"
              className="adm-sidebar-logo"
              onClick={onNavigateHome}
            />
            <div className="adm-sidebar-status">
              <span className="adm-dot-live" />
              <span>Gestão Oficial Nexvia</span>
            </div>
          </div>

          <nav className="adm-sidebar-nav">
            <span className="adm-sidebar-group-label">Menu principal</span>
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              const badge =
                item.id === 'produtos'
                  ? content.products.length
                  : item.id === 'categorias'
                    ? content.categories.length
                    : item.id === 'sistema'
                      ? 'Ads ON'
                      : null;

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className="adm-sidebar-link"
                >
                  <span className="adm-sidebar-link-main">
                    <Icon className="size-4 shrink-0" />
                    <span>{item.label}</span>
                  </span>
                  {badge && <span className="adm-sidebar-badge">{badge}</span>}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="adm-sidebar-footer">
          {lastSavedAt && (
            <div className="adm-autosave-pill" style={{ justifyContent: 'center' }}>
              <Check className="size-3.5" />
              <span>Salvo às {lastSavedAt}</span>
            </div>
          )}

          <button
            type="button"
            onClick={onNavigateHome}
            className="adm-btn adm-btn-ghost adm-btn-sm adm-btn-full"
          >
            <ExternalLink className="size-3.5" />
            <span>Ver site público</span>
          </button>

          <button
            type="button"
            onClick={handleLogout}
            className="adm-btn adm-btn-danger adm-btn-sm adm-btn-full"
          >
            <LogOut className="size-3.5" />
            <span>Sair do painel</span>
          </button>
        </div>
      </aside>

      {/* CONTEÚDO PRINCIPAL */}
      <main className="adm-main">
        <div className="adm-container">
          {/* =============================================================== */}
          {/* 1. VISÃO GERAL (DASHBOARD INICIAL — HEURÍSTICA 1 E 7)           */}
          {/* =============================================================== */}
          {activeTab === 'overview' && (
            <>
              <div className="adm-page-header">
                <div>
                  <p className="adm-page-eyebrow">Painel de Controle</p>
                  <h1 className="adm-page-title">Visão Geral</h1>
                  <p className="adm-page-desc">
                    Resumo do portfólio ativo no site. Todas as alterações feitas aqui atualizam o
                    site imediatamente.
                  </p>
                </div>

                <div className="adm-page-actions">
                  <span className="adm-autosave-pill">
                    <Check className="size-3.5" />
                    Salvamento automático ativo
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveTab('produtos');
                      openNewProductModal();
                    }}
                    className="adm-btn adm-btn-primary"
                  >
                    <Plus className="size-4" />
                    <span>Novo produto</span>
                  </button>
                </div>
              </div>

              {/* KPIs principais */}
              <div className="adm-kpi-grid">
                <div className="adm-kpi-card">
                  <div className="adm-kpi-top">
                    <span className="adm-kpi-label">Soluções no catálogo</span>
                    <Package className="size-4" style={{ color: 'var(--adm-cyan)' }} />
                  </div>
                  <div className="adm-kpi-value">{content.products.length}</div>
                  <span className="adm-kpi-meta">Inclui linha automotiva Tapkar</span>
                </div>

                <div className="adm-kpi-card">
                  <div className="adm-kpi-top">
                    <span className="adm-kpi-label">Linhas de produto</span>
                    <Layers className="size-4" style={{ color: 'var(--adm-cyan)' }} />
                  </div>
                  <div className="adm-kpi-value">{content.categories.length}</div>
                  <span className="adm-kpi-meta">Categorias ativas no menu</span>
                </div>

                <div className="adm-kpi-card">
                  <div className="adm-kpi-top">
                    <span className="adm-kpi-label">WhatsApp comercial</span>
                    <WhatsAppIcon className="size-4" style={{ color: 'var(--adm-success)' }} />
                  </div>
                  <div className="adm-kpi-value" style={{ fontSize: 18 }}>
                    {content.contact.phoneFormatted}
                  </div>
                  <span className="adm-kpi-meta">{content.contact.email}</span>
                </div>

                <div className="adm-kpi-card">
                  <div className="adm-kpi-top">
                    <span className="adm-kpi-label">Google Ads</span>
                    <Activity className="size-4" style={{ color: 'var(--adm-success)' }} />
                  </div>
                  <div className="adm-kpi-value" style={{ fontSize: 18 }}>
                    Ativo
                  </div>
                  <span className="adm-kpi-meta adm-mono">AW-18600283275</span>
                </div>
              </div>

              {/* Atalhos Rápidos + Dados Institucionais */}
              <div className="adm-grid-2">
                <section className="adm-card">
                  <div className="adm-card-header">
                    <h2 className="adm-card-title">Ações rápidas</h2>
                    <p className="adm-card-subtitle">
                      Acesse diretamente o que você altera com mais frequência.
                    </p>
                  </div>

                  <div className="adm-form-stack" style={{ gap: 10 }}>
                    <button
                      type="button"
                      onClick={() => setActiveTab('produtos')}
                      className="adm-quick-action"
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Package className="size-5" style={{ color: 'var(--adm-cyan)' }} />
                        <span>
                          <strong style={{ display: 'block', fontSize: 14 }}>
                            Gerenciar produtos ({content.products.length})
                          </strong>
                          <span className="adm-hint">
                            Editar fotos, medidas, garantias ou criar novos itens
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="size-4" style={{ color: 'var(--adm-text-muted)' }} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('textos');
                        setActiveContentTab('contact');
                      }}
                      className="adm-quick-action"
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Building2 className="size-5" style={{ color: 'var(--adm-cyan)' }} />
                        <span>
                          <strong style={{ display: 'block', fontSize: 14 }}>
                            WhatsApp, E-mail e CNPJ
                          </strong>
                          <span className="adm-hint">
                            {content.contact.phoneFormatted} · CNPJ {content.contact.cnpj}
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="size-4" style={{ color: 'var(--adm-text-muted)' }} />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('textos');
                        setActiveContentTab('about');
                      }}
                      className="adm-quick-action"
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <FileText className="size-5" style={{ color: 'var(--adm-cyan)' }} />
                        <span>
                          <strong style={{ display: 'block', fontSize: 14 }}>
                            Quem Somos, Missão, Visão e Valores
                          </strong>
                          <span className="adm-hint">
                            Textos institucionais e compromissos da empresa
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="size-4" style={{ color: 'var(--adm-text-muted)' }} />
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab('sistema')}
                      className="adm-quick-action"
                    >
                      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                        <Activity className="size-5" style={{ color: 'var(--adm-success)' }} />
                        <span>
                          <strong style={{ display: 'block', fontSize: 14 }}>
                            Google Ads & Backup JSON
                          </strong>
                          <span className="adm-hint">
                            Testar conversão de lead ou exportar cópia de segurança
                          </span>
                        </span>
                      </span>
                      <ArrowRight className="size-4" style={{ color: 'var(--adm-text-muted)' }} />
                    </button>
                  </div>
                </section>

                <section className="adm-card">
                  <div className="adm-card-header">
                    <h2 className="adm-card-title">Resumo institucional ativo</h2>
                    <p className="adm-card-subtitle">
                      Dados oficiais sincronizados com o portfólio Nexvia.
                    </p>
                  </div>

                  <div className="adm-form-stack" style={{ gap: 12 }}>
                    <div className="adm-subcard">
                      <span className="adm-spec-label">CNPJ Oficial</span>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          gap: 8
                        }}
                      >
                        <strong className="adm-mono" style={{ fontSize: 14 }}>
                          {content.contact.cnpj || '70.397.458/0001-01'}
                        </strong>
                        <button
                          type="button"
                          onClick={() =>
                            copyToClipboard(
                              content.contact.cnpj || '70.397.458/0001-01',
                              'cnpj',
                              'CNPJ'
                            )
                          }
                          className="adm-icon-btn"
                          title="Copiar CNPJ"
                        >
                          {copiedKey === 'cnpj' ? (
                            <Check className="size-4" style={{ color: 'var(--adm-success)' }} />
                          ) : (
                            <Copy className="size-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="adm-subcard">
                      <span className="adm-spec-label">Site oficial</span>
                      <strong style={{ fontSize: 14, color: 'var(--adm-cyan)' }}>
                        {content.contact.website || 'www.nexviakapazi.com.br'}
                      </strong>
                    </div>

                    <div className="adm-subcard">
                      <span className="adm-spec-label">Cobertura de atendimento</span>
                      <span style={{ fontSize: 13.5, color: 'var(--adm-text-secondary)' }}>
                        Recife, Região Metropolitana e todo o estado de Pernambuco
                      </span>
                    </div>
                  </div>
                </section>
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* 2. CATÁLOGO DE PRODUTOS                                         */}
          {/* =============================================================== */}
          {activeTab === 'produtos' && (
            <>
              <div className="adm-page-header">
                <div>
                  <p className="adm-page-eyebrow">Catálogo</p>
                  <h1 className="adm-page-title">Produtos ({content.products.length})</h1>
                  <p className="adm-page-desc">
                    Busque por nome ou filtre por linha para editar fotos, medidas e descrições.
                  </p>
                </div>

                <div className="adm-page-actions">
                  <button
                    type="button"
                    onClick={openNewProductModal}
                    className="adm-btn adm-btn-primary"
                  >
                    <Plus className="size-4" />
                    <span>Novo produto</span>
                  </button>
                </div>
              </div>

              {/* Barra de Busca + Chips de Categoria (Mobile-First) */}
              <div className="adm-card" style={{ padding: 16 }}>
                <div className="adm-form-stack" style={{ gap: 14 }}>
                  <div className="adm-input-wrap">
                    <span className="adm-input-icon-left" aria-hidden="true">
                      <Search className="size-4" />
                    </span>
                    <input
                      type="search"
                      value={productSearch}
                      onChange={(e) => setProductSearch(e.target.value)}
                      placeholder="Buscar produto por nome, medida ou descrição..."
                      aria-label="Buscar produtos"
                      className="adm-input adm-input-has-left adm-input-has-right"
                    />
                    {productSearch && (
                      <button
                        type="button"
                        onClick={() => setProductSearch('')}
                        className="adm-input-action-right"
                        aria-label="Limpar busca"
                      >
                        <X className="size-4" />
                      </button>
                    )}
                  </div>

                  {/* Chips horizontais roláveis */}
                  <div className="adm-chips-scroll" role="group" aria-label="Filtrar por linha">
                    <button
                      type="button"
                      aria-pressed={productCategoryFilter === 'todos'}
                      onClick={() => setProductCategoryFilter('todos')}
                      className="adm-chip"
                    >
                      <span>Todos</span>
                      <span className="adm-chip-count">{content.products.length}</span>
                    </button>

                    {content.categories.map((cat) => {
                      const count = content.products.filter((p) => p.category === cat.id).length;
                      return (
                        <button
                          key={cat.id}
                          type="button"
                          aria-pressed={productCategoryFilter === cat.id}
                          onClick={() => setProductCategoryFilter(cat.id)}
                          className="adm-chip"
                        >
                          <span>{cat.name}</span>
                          <span className="adm-chip-count">{count}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Status da listagem */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                  flexWrap: 'wrap'
                }}
              >
                <span className="adm-hint">
                  Exibindo <strong style={{ color: 'var(--adm-text)' }}>{filteredProducts.length}</strong>{' '}
                  de <strong style={{ color: 'var(--adm-text)' }}>{content.products.length}</strong>{' '}
                  produtos
                </span>

                {(productSearch || productCategoryFilter !== 'todos') && (
                  <button
                    type="button"
                    onClick={() => {
                      setProductSearch('');
                      setProductCategoryFilter('todos');
                    }}
                    className="adm-btn adm-btn-ghost adm-btn-sm"
                  >
                    Limpar filtros
                  </button>
                )}
              </div>

              {/* Grid de Produtos */}
              {filteredProducts.length === 0 ? (
                <div className="adm-empty-state">
                  <Package className="size-10" style={{ color: 'var(--adm-text-muted)' }} />
                  <strong style={{ fontSize: 16 }}>Nenhum produto encontrado</strong>
                  <p className="adm-hint">
                    Nenhum item corresponde a "{productSearch}". Tente outro termo ou limpe os filtros.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setProductSearch('');
                      setProductCategoryFilter('todos');
                    }}
                    className="adm-btn adm-btn-secondary adm-btn-sm"
                  >
                    Ver todos os produtos
                  </button>
                </div>
              ) : (
                <div className="adm-grid-3">
                  {filteredProducts.map((p) => {
                    const catName =
                      content.categories.find((c) => c.id === p.category)?.name || p.category;
                    return (
                      <article key={p.slug} className="adm-product-card">
                        <div className="adm-product-media">
                          <img src={p.image} alt={p.name} loading="lazy" />
                          <div className="adm-product-badges">
                            <span className="adm-badge adm-badge-dark">{catName}</span>
                            <span className="adm-badge adm-badge-muted">{p.origin}</span>
                          </div>
                        </div>

                        <div className="adm-product-body">
                          <h3 className="adm-product-name">{p.name}</h3>
                          <p className="adm-product-desc">{p.description}</p>

                          <div className="adm-product-specs">
                            <div className="adm-spec-box">
                              <span className="adm-spec-label">Especificação</span>
                              <span className="adm-spec-val">{p.spec}</span>
                            </div>
                            <div className="adm-spec-box">
                              <span className="adm-spec-label">
                                {/personaliz/i.test(p.warranty) ? 'Acabamento' : 'Garantia'}
                              </span>
                              <span className="adm-spec-val">{p.warranty}</span>
                            </div>
                          </div>
                        </div>

                        <div className="adm-product-footer">
                          <button
                            type="button"
                            onClick={() => openEditProductModal(p)}
                            className="adm-btn adm-btn-secondary adm-btn-sm"
                            style={{ flex: 1 }}
                          >
                            <Pencil className="size-3.5" />
                            <span>Editar</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => requestDeleteProduct(p)}
                            className="adm-icon-btn adm-icon-btn-danger"
                            aria-label={`Excluir ${p.name}`}
                            title={`Excluir ${p.name}`}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* =============================================================== */}
          {/* 3. LINHAS & CATEGORIAS                                          */}
          {/* =============================================================== */}
          {activeTab === 'categorias' && (
            <>
              <div className="adm-page-header">
                <div>
                  <p className="adm-page-eyebrow">Estrutura do Catálogo</p>
                  <h1 className="adm-page-title">
                    Linhas de Produto ({content.categories.length})
                  </h1>
                  <p className="adm-page-desc">
                    Edite o nome, o resumo e a imagem de capa de cada linha exibida na página inicial.
                  </p>
                </div>
              </div>

              <div className="adm-form-stack">
                {content.categories.map((cat, idx) => {
                  const countInCat = content.products.filter((p) => p.category === cat.id).length;
                  const coverSrc = resolveCategoryCover(cat.cover);
                  return (
                    <section key={cat.id} className="adm-category-card">
                      <div className="adm-category-thumb">
                        <img src={coverSrc} alt={cat.name} loading="lazy" />
                        <span
                          className="adm-badge adm-badge-dark"
                          style={{ position: 'absolute', left: 8, bottom: 8 }}
                        >
                          Linha {idx + 1} · {countInCat} {countInCat === 1 ? 'item' : 'itens'}
                        </span>
                      </div>

                      <div className="adm-form-stack" style={{ flex: 1, gap: 14 }}>
                        <div className="adm-grid-2" style={{ gap: 14 }}>
                          <div className="adm-field">
                            <label className="adm-label">Nome da linha</label>
                            <input
                              type="text"
                              value={cat.name}
                              onChange={(e) => updateCategory(cat.id, { name: e.target.value })}
                              className="adm-input"
                            />
                          </div>

                          <div className="adm-field">
                            <label className="adm-label">Produto / imagem de capa</label>
                            <select
                              value={cat.cover}
                              onChange={(e) => updateCategory(cat.id, { cover: e.target.value })}
                              className="adm-select"
                            >
                              {content.products.map((p) => (
                                <option key={p.slug} value={p.slug}>
                                  {p.name}
                                </option>
                              ))}
                            </select>
                          </div>
                        </div>

                        <div className="adm-field">
                          <label className="adm-label">Descrição curta</label>
                          <input
                            type="text"
                            value={cat.summary}
                            onChange={(e) => updateCategory(cat.id, { summary: e.target.value })}
                            className="adm-input"
                          />
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                          <button
                            type="button"
                            onClick={() => notify(`Linha "${cat.name}" salva.`)}
                            className="adm-btn adm-btn-secondary adm-btn-sm"
                          >
                            <Check className="size-4" />
                            <span>Confirmar alteração</span>
                          </button>
                        </div>
                      </div>
                    </section>
                  );
                })}
              </div>
            </>
          )}

          {/* =============================================================== */}
          {/* 4. TEXTOS & CONTATO (SUB-ABAS EM CHIPS ROLÁVEIS)                */}
          {/* =============================================================== */}
          {activeTab === 'textos' && (
            <>
              <div className="adm-page-header">
                <div>
                  <p className="adm-page-eyebrow">Conteúdo do Site</p>
                  <h1 className="adm-page-title">Textos & Contato</h1>
                  <p className="adm-page-desc">
                    Escolha a seção abaixo para atualizar textos, valores, prazos ou dados de contato.
                  </p>
                </div>
              </div>

              {/* Sub-navegação em chips */}
              <div className="adm-chips-scroll" role="tablist" aria-label="Seções de conteúdo">
                {CONTENT_SECTIONS.map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    role="tab"
                    aria-selected={activeContentTab === sec.id}
                    onClick={() => setActiveContentTab(sec.id)}
                    className="adm-chip"
                  >
                    {sec.label}
                  </button>
                ))}
              </div>

              {/* SUB: HERO */}
              {activeContentTab === 'hero' && (
                <section className="adm-card">
                  <div className="adm-card-header">
                    <h2 className="adm-card-title">Seção Inicial (Topo do Site)</h2>
                    <p className="adm-card-subtitle">
                      Primeira mensagem vista pelos visitantes ao abrir o site.
                    </p>
                  </div>

                  <div className="adm-form-stack">
                    <div className="adm-grid-2">
                      <div className="adm-field">
                        <label className="adm-label">Texto de destaque acima do título</label>
                        <input
                          type="text"
                          value={content.hero.eyebrow}
                          onChange={(e) => updateSection('hero', { eyebrow: e.target.value })}
                          className="adm-input"
                        />
                      </div>

                      <div className="adm-field">
                        <label className="adm-label">Slogan da marca</label>
                        <input
                          type="text"
                          value={content.hero.slogan}
                          onChange={(e) => updateSection('hero', { slogan: e.target.value })}
                          className="adm-input"
                        />
                      </div>
                    </div>

                    <div className="adm-field">
                      <label className="adm-label">Subtítulo principal</label>
                      <textarea
                        rows={3}
                        value={content.hero.subtitle}
                        onChange={(e) => updateSection('hero', { subtitle: e.target.value })}
                        className="adm-textarea"
                      />
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => notify('Textos do topo salvos com sucesso.')}
                        className="adm-btn adm-btn-primary"
                      >
                        <Check className="size-4" />
                        <span>Salvar topo</span>
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* SUB: CONTATO & CNPJ */}
              {activeContentTab === 'contact' && (
                <div className="adm-form-stack">
                  <section className="adm-card">
                    <div className="adm-card-header">
                      <h2 className="adm-card-title">Canais de Atendimento</h2>
                      <p className="adm-card-subtitle">
                        Usados nos botões de WhatsApp, formulário de orçamento e rodapé.
                      </p>
                    </div>

                    <div className="adm-form-stack">
                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label className="adm-label">WhatsApp para link (somente números)</label>
                          <input
                            type="text"
                            value={content.contact.phoneRaw}
                            onChange={(e) => updateSection('contact', { phoneRaw: e.target.value })}
                            placeholder="5581992232804"
                            className="adm-input adm-mono"
                          />
                          <p className="adm-hint">Formato: 55 + DDD + número (sem espaços).</p>
                        </div>

                        <div className="adm-field">
                          <label className="adm-label">WhatsApp formatado (exibição)</label>
                          <input
                            type="text"
                            value={content.contact.phoneFormatted}
                            onChange={(e) =>
                              updateSection('contact', { phoneFormatted: e.target.value })
                            }
                            placeholder="(81) 99223-2804"
                            className="adm-input"
                          />
                          <p className="adm-hint">Como o telefone aparece escrito na tela.</p>
                        </div>
                      </div>

                      <div className="adm-grid-3">
                        <div className="adm-field">
                          <label className="adm-label">E-mail comercial</label>
                          <input
                            type="email"
                            value={content.contact.email}
                            onChange={(e) => updateSection('contact', { email: e.target.value })}
                            placeholder="nexviakapazirec@gmail.com"
                            className="adm-input"
                          />
                        </div>

                        <div className="adm-field">
                          <label className="adm-label">CNPJ</label>
                          <input
                            type="text"
                            value={content.contact.cnpj || ''}
                            onChange={(e) => updateSection('contact', { cnpj: e.target.value })}
                            placeholder="70.397.458/0001-01"
                            className="adm-input adm-mono"
                          />
                        </div>

                        <div className="adm-field">
                          <label className="adm-label">Site / domínio</label>
                          <input
                            type="text"
                            value={content.contact.website || ''}
                            onChange={(e) => updateSection('contact', { website: e.target.value })}
                            placeholder="www.nexviakapazi.com.br"
                            className="adm-input"
                          />
                        </div>
                      </div>

                      <div className="adm-field">
                        <label className="adm-label">Mensagem padrão do WhatsApp</label>
                        <input
                          type="text"
                          value={content.contact.defaultMessage}
                          onChange={(e) =>
                            updateSection('contact', { defaultMessage: e.target.value })
                          }
                          className="adm-input"
                        />
                      </div>

                      <div className="adm-alert adm-alert-info">
                        <WhatsAppIcon className="size-5 shrink-0" style={{ color: 'var(--adm-success)' }} />
                        <div style={{ minWidth: 0, flex: 1 }}>
                          <strong style={{ display: 'block', marginBottom: 2 }}>
                            Link ativo de conversão:
                          </strong>
                          <span
                            className="adm-mono"
                            style={{ fontSize: 12, wordBreak: 'break-all', color: 'var(--adm-cyan)' }}
                          >
                            https://wa.me/{content.contact.phoneRaw}
                          </span>
                        </div>
                        <a
                          href={`https://wa.me/${content.contact.phoneRaw}?text=${encodeURIComponent(
                            content.contact.defaultMessage
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="adm-btn adm-btn-secondary adm-btn-sm"
                        >
                          Testar
                        </a>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          onClick={() => notify('Dados de contato atualizados.')}
                          className="adm-btn adm-btn-primary"
                        >
                          <Check className="size-4" />
                          <span>Salvar contato</span>
                        </button>
                      </div>
                    </div>
                  </section>

                  <section className="adm-card">
                    <div className="adm-card-header">
                      <h2 className="adm-card-title">Faixa de Aviso CNPJ</h2>
                      <p className="adm-card-subtitle">
                        Destaque exibido antes do formulário de orçamento.
                      </p>
                    </div>

                    <div className="adm-form-stack">
                      <div className="adm-field">
                        <label className="adm-label">Título do aviso</label>
                        <input
                          type="text"
                          value={content.cnpj.title}
                          onChange={(e) => updateSection('cnpj', { title: e.target.value })}
                          className="adm-input"
                        />
                      </div>

                      <div className="adm-field">
                        <label className="adm-label">Descrição do aviso</label>
                        <textarea
                          rows={2}
                          value={content.cnpj.text}
                          onChange={(e) => updateSection('cnpj', { text: e.target.value })}
                          className="adm-textarea"
                        />
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          onClick={() => notify('Aviso CNPJ salvo.')}
                          className="adm-btn adm-btn-secondary"
                        >
                          <Check className="size-4" />
                          <span>Salvar aviso</span>
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* SUB: QUEM SOMOS, MISSÃO, VISÃO, PROPÓSITO E VALORES */}
              {activeContentTab === 'about' && (
                <div className="adm-form-stack">
                  <section className="adm-card">
                    <div className="adm-card-header">
                      <h2 className="adm-card-title">Apresentação Institucional</h2>
                      <p className="adm-card-subtitle">
                        Texto Quem Somos e os 3 pilares: Missão, Visão e Propósito.
                      </p>
                    </div>

                    <div className="adm-form-stack">
                      <div className="adm-field">
                        <label className="adm-label">Texto Quem Somos</label>
                        <textarea
                          rows={3}
                          value={content.about.text}
                          onChange={(e) => updateSection('about', { text: e.target.value })}
                          className="adm-textarea"
                        />
                      </div>

                      <div className="adm-grid-3">
                        {content.about.cards.map((card, i) => (
                          <div key={i} className="adm-subcard">
                            <span className="adm-spec-label">Pilar {i + 1}</span>
                            <div className="adm-field">
                              <label className="adm-label">Título</label>
                              <input
                                type="text"
                                value={card.title}
                                onChange={(e) => {
                                  const next = content.about.cards.map((c, idx) =>
                                    idx === i ? { ...c, title: e.target.value } : c
                                  );
                                  updateSection('about', { cards: next });
                                }}
                                className="adm-input"
                              />
                            </div>
                            <div className="adm-field">
                              <label className="adm-label">Texto</label>
                              <textarea
                                rows={3}
                                value={card.text}
                                onChange={(e) => {
                                  const next = content.about.cards.map((c, idx) =>
                                    idx === i ? { ...c, text: e.target.value } : c
                                  );
                                  updateSection('about', { cards: next });
                                }}
                                className="adm-textarea"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </section>

                  <section className="adm-card">
                    <div className="adm-card-header">
                      <h2 className="adm-card-title">Nossos Valores & Compromisso</h2>
                      <p className="adm-card-subtitle">
                        Princípios e relacionamentos exibidos na seção institucional.
                      </p>
                    </div>

                    <div className="adm-form-stack">
                      <div className="adm-field">
                        <label className="adm-label">Lista de valores</label>
                        <div className="adm-form-stack" style={{ gap: 10 }}>
                          {(content.about.values || []).map((val, idx) => (
                            <div key={idx} className="adm-value-row">
                              <input
                                type="text"
                                value={val}
                                onChange={(e) => {
                                  const next = [...(content.about.values || [])];
                                  next[idx] = e.target.value;
                                  updateSection('about', { values: next });
                                }}
                                className="adm-input"
                              />
                              <button
                                type="button"
                                onClick={() => {
                                  const next = (content.about.values || []).filter((_, i) => i !== idx);
                                  updateSection('about', { values: next });
                                }}
                                className="adm-icon-btn adm-icon-btn-danger"
                                aria-label="Remover valor"
                              >
                                <Trash2 className="size-4" />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div style={{ marginTop: 8 }}>
                          <button
                            type="button"
                            onClick={() =>
                              updateSection('about', {
                                values: [...(content.about.values || []), 'Novo valor']
                              })
                            }
                            className="adm-btn adm-btn-ghost adm-btn-sm"
                          >
                            <Plus className="size-3.5" />
                            <span>Adicionar valor</span>
                          </button>
                        </div>
                      </div>

                      <div className="adm-divider" />

                      <div className="adm-grid-2">
                        <div className="adm-field">
                          <label className="adm-label">Nosso Compromisso</label>
                          <textarea
                            rows={2}
                            value={content.about.commitmentText || ''}
                            onChange={(e) =>
                              updateSection('about', { commitmentText: e.target.value })
                            }
                            className="adm-textarea"
                          />
                        </div>

                        <div className="adm-field">
                          <label className="adm-label">Frase de destaque</label>
                          <input
                            type="text"
                            value={content.about.commitmentTagline || ''}
                            onChange={(e) =>
                              updateSection('about', { commitmentTagline: e.target.value })
                            }
                            className="adm-input"
                          />
                        </div>
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          onClick={() => notify('Textos institucionais salvos.')}
                          className="adm-btn adm-btn-primary"
                        >
                          <Check className="size-4" />
                          <span>Salvar institucional</span>
                        </button>
                      </div>
                    </div>
                  </section>
                </div>
              )}

              {/* SUB: DIFERENCIAIS */}
              {activeContentTab === 'differentials' && (
                <section className="adm-card">
                  <div className="adm-card-header">
                    <h2 className="adm-card-title">Nossos Diferenciais</h2>
                    <p className="adm-card-subtitle">
                      Os 4 diferenciais competitivos exibidos abaixo do catálogo.
                    </p>
                  </div>

                  <div className="adm-form-stack">
                    <div className="adm-grid-2">
                      {content.differentials.cards.map((card, i) => (
                        <div key={i} className="adm-subcard">
                          <span className="adm-spec-label">Diferencial {i + 1}</span>
                          <div className="adm-field">
                            <label className="adm-label">Título</label>
                            <input
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                const next = content.differentials.cards.map((c, idx) =>
                                  idx === i ? { ...c, title: e.target.value } : c
                                );
                                updateSection('differentials', { cards: next });
                              }}
                              className="adm-input"
                            />
                          </div>
                          <div className="adm-field">
                            <label className="adm-label">Descrição</label>
                            <textarea
                              rows={2}
                              value={card.text}
                              onChange={(e) => {
                                const next = content.differentials.cards.map((c, idx) =>
                                  idx === i ? { ...c, text: e.target.value } : c
                                );
                                updateSection('differentials', { cards: next });
                              }}
                              className="adm-textarea"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => notify('Diferenciais salvos.')}
                        className="adm-btn adm-btn-primary"
                      >
                        <Check className="size-4" />
                        <span>Salvar diferenciais</span>
                      </button>
                    </div>
                  </div>
                </section>
              )}

              {/* SUB: PRAZOS */}
              {activeContentTab === 'deadlines' && (
                <section className="adm-card">
                  <div className="adm-card-header">
                    <h2 className="adm-card-title">Prazos de Produção & Entrega</h2>
                    <p className="adm-card-subtitle">
                      Etapas exibidas na seção "Do pedido à sua porta".
                    </p>
                  </div>

                  <div className="adm-form-stack">
                    <div className="adm-grid-3">
                      {content.deadlines.steps.map((st, i) => (
                        <div key={i} className="adm-subcard">
                          <span className="adm-spec-label">Etapa {i + 1}</span>
                          <div className="adm-field">
                            <label className="adm-label">Título</label>
                            <input
                              type="text"
                              value={st.title}
                              onChange={(e) => {
                                const next = content.deadlines.steps.map((s, idx) =>
                                  idx === i ? { ...s, title: e.target.value } : s
                                );
                                updateSection('deadlines', { steps: next });
                              }}
                              className="adm-input"
                            />
                          </div>
                          <div className="adm-field">
                            <label className="adm-label">Prazo (número)</label>
                            <input
                              type="text"
                              value={st.value}
                              onChange={(e) => {
                                const next = content.deadlines.steps.map((s, idx) =>
                                  idx === i ? { ...s, value: e.target.value } : s
                                );
                                updateSection('deadlines', { steps: next });
                              }}
                              className="adm-input"
                            />
                          </div>
                          <div className="adm-field">
                            <label className="adm-label">Detalhes</label>
                            <textarea
                              rows={2}
                              value={st.text}
                              onChange={(e) => {
                                const next = content.deadlines.steps.map((s, idx) =>
                                  idx === i ? { ...s, text: e.target.value } : s
                                );
                                updateSection('deadlines', { steps: next });
                              }}
                              className="adm-textarea"
                            />
                          </div>
                        </div>
                      ))}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <button
                        type="button"
                        onClick={() => notify('Prazos salvos com sucesso.')}
                        className="adm-btn adm-btn-primary"
                      >
                        <Check className="size-4" />
                        <span>Salvar prazos</span>
                      </button>
                    </div>
                  </div>
                </section>
              )}
            </>
          )}

          {/* =============================================================== */}
          {/* 5. SISTEMA: GOOGLE ADS & BACKUP                                 */}
          {/* =============================================================== */}
          {activeTab === 'sistema' && (
            <>
              <div className="adm-page-header">
                <div>
                  <p className="adm-page-eyebrow">Configurações Técnicas</p>
                  <h1 className="adm-page-title">Google Ads & Backup</h1>
                  <p className="adm-page-desc">
                    Acompanhe a tag de conversão configurada e faça cópias de segurança das suas
                    alterações.
                  </p>
                </div>
              </div>

              {/* Google Ads */}
              <section className="adm-card">
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                    marginBottom: 20
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span className="adm-dot-live" />
                      <h2 className="adm-card-title">Google Ads Conectado</h2>
                    </div>
                    <p className="adm-card-subtitle" style={{ marginTop: 4 }}>
                      Disparo automático em todos os botões de WhatsApp e no formulário de cotação.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={handleTestAdsConversion}
                    className="adm-btn adm-btn-secondary"
                  >
                    <Activity className="size-4" />
                    <span>Testar disparo</span>
                  </button>
                </div>

                <div className="adm-grid-2">
                  <div className="adm-subcard">
                    <span className="adm-spec-label">ID da Tag Global (gtag.js)</span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8
                      }}
                    >
                      <strong className="adm-mono" style={{ fontSize: 16, color: 'var(--adm-cyan)' }}>
                        AW-18600283275
                      </strong>
                      <button
                        type="button"
                        onClick={() => copyToClipboard('AW-18600283275', 'ads_id', 'ID Google Ads')}
                        className="adm-icon-btn"
                        title="Copiar ID"
                      >
                        {copiedKey === 'ads_id' ? (
                          <Check className="size-4" style={{ color: 'var(--adm-success)' }} />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <div className="adm-subcard">
                    <span className="adm-spec-label">Evento de Conversão</span>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8
                      }}
                    >
                      <strong
                        className="adm-mono"
                        style={{
                          fontSize: 13,
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap'
                        }}
                      >
                        ads_conversion_Solicitar_cota_o_1
                      </strong>
                      <button
                        type="button"
                        onClick={() =>
                          copyToClipboard(
                            'ads_conversion_Solicitar_cota_o_1',
                            'ads_evt',
                            'Nome do evento'
                          )
                        }
                        className="adm-icon-btn"
                        title="Copiar evento"
                      >
                        {copiedKey === 'ads_evt' ? (
                          <Check className="size-4" style={{ color: 'var(--adm-success)' }} />
                        ) : (
                          <Copy className="size-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Backup & Restauração */}
              <div className="adm-grid-3">
                <section className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <Download className="size-6" style={{ color: 'var(--adm-cyan)' }} />
                  <div>
                    <h3 className="adm-card-title">Exportar backup</h3>
                    <p className="adm-card-subtitle" style={{ marginTop: 4 }}>
                      Baixe um arquivo JSON com todos os produtos, linhas e textos atuais.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      exportJSON();
                      notify('Arquivo de backup JSON baixado.');
                    }}
                    className="adm-btn adm-btn-primary adm-btn-full"
                    style={{ marginTop: 'auto' }}
                  >
                    <Download className="size-4" />
                    <span>Baixar JSON</span>
                  </button>
                </section>

                <section className="adm-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  <Upload className="size-6" style={{ color: 'var(--adm-text-secondary)' }} />
                  <div>
                    <h3 className="adm-card-title">Importar backup</h3>
                    <p className="adm-card-subtitle" style={{ marginTop: 4 }}>
                      Restaure configurações de um arquivo JSON salvo anteriormente.
                    </p>
                  </div>
                  <label
                    className="adm-btn adm-btn-secondary adm-btn-full"
                    style={{ marginTop: 'auto' }}
                  >
                    <Upload className="size-4" />
                    <span>Selecionar arquivo</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      style={{ display: 'none' }}
                    />
                  </label>
                </section>

                <section
                  className="adm-card"
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                    borderColor: 'var(--adm-danger-border)'
                  }}
                >
                  <RotateCcw className="size-6" style={{ color: 'var(--adm-danger)' }} />
                  <div>
                    <h3 className="adm-card-title" style={{ color: 'var(--adm-danger)' }}>
                      Restaurar fábrica
                    </h3>
                    <p className="adm-card-subtitle" style={{ marginTop: 4 }}>
                      Descarta edições locais e volta ao portfólio oficial atualizado do PDF.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={requestResetDefaults}
                    className="adm-btn adm-btn-danger adm-btn-full"
                    style={{ marginTop: 'auto' }}
                  >
                    <RotateCcw className="size-4" />
                    <span>Restaurar padrões</span>
                  </button>
                </section>
              </div>
            </>
          )}
        </div>
      </main>

      {/* BOTTOM NAVIGATION BAR MOBILE-FIRST (< 1024px) */}
      <nav className="adm-bottom-nav" aria-label="Menu inferior">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className="adm-bottom-nav-item"
            >
              <Icon className="size-5" />
              <span>{item.shortLabel}</span>
            </button>
          );
        })}
      </nav>

      {/* =================================================================== */}
      {/* MODAL DE EDIÇÃO / CRIAÇÃO DE PRODUTO (BOTTOM SHEET -> DIALOG)       */}
      {/* =================================================================== */}
      {editingProduct && (
        <div
          className="adm-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="adm-prod-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditingProduct(null);
          }}
        >
          <div className="adm-modal">
            <div className="adm-modal-header">
              <div>
                <p className="adm-page-eyebrow" style={{ marginBottom: 2 }}>
                  {isNewProduct ? 'Novo item' : 'Editar item'}
                </p>
                <h2 id="adm-prod-modal-title" className="adm-card-title" style={{ fontSize: 18 }}>
                  {isNewProduct ? 'Cadastrar produto' : editingProduct.name}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="adm-icon-btn"
                aria-label="Fechar"
              >
                <X className="size-5" />
              </button>
            </div>

            <form
              id="adm-product-form"
              onSubmit={handleSaveProduct}
              className="adm-modal-body"
              noValidate
            >
              {productFormError && (
                <div className="adm-alert adm-alert-danger" role="alert" style={{ marginBottom: 18 }}>
                  <AlertCircle className="size-4 shrink-0" style={{ marginTop: 2 }} />
                  <span>{productFormError}</span>
                </div>
              )}

              <div className="adm-modal-grid">
                {/* Coluna 1: Preview ao vivo + Upload */}
                <div className="adm-form-stack" style={{ gap: 14 }}>
                  <span className="adm-spec-label">Pré-visualização</span>

                  <div className="adm-product-card">
                    <div className="adm-product-media">
                      <img
                        src={editingProduct.image}
                        alt={editingProduct.name || 'Prévia'}
                        onError={(e) => {
                          e.target.src = '/assets/cleankap-BzrHMsYl.webp';
                        }}
                      />
                      <div className="adm-product-badges">
                        <span className="adm-badge adm-badge-dark">
                          {content.categories.find((c) => c.id === editingProduct.category)?.name ||
                            'Categoria'}
                        </span>
                        <span className="adm-badge adm-badge-muted">
                          {editingProduct.origin || 'Nacional'}
                        </span>
                      </div>
                    </div>
                    <div className="adm-product-body" style={{ padding: 14 }}>
                      <h3 className="adm-product-name" style={{ fontSize: 16 }}>
                        {editingProduct.name || 'Nome do produto'}
                      </h3>
                      <p className="adm-product-desc">
                        {editingProduct.description || 'Descrição comercial do produto...'}
                      </p>
                    </div>
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Foto do produto</label>
                    <label className="adm-btn adm-btn-secondary adm-btn-full">
                      <ImageIcon className="size-4" />
                      <span>Enviar imagem do dispositivo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>

                  <div className="adm-field">
                    <label className="adm-label">Ou cole o caminho/URL da foto</label>
                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, image: e.target.value })
                      }
                      placeholder="/assets/cleankap-BzrHMsYl.webp"
                      className="adm-input adm-mono"
                    />
                  </div>
                </div>

                {/* Coluna 2: Campos */}
                <div className="adm-form-stack" style={{ gap: 16 }}>
                  <div className="adm-field">
                    <label htmlFor="adm-prod-name" className="adm-label">
                      Nome do produto *
                    </label>
                    <input
                      id="adm-prod-name"
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => {
                        setEditingProduct({ ...editingProduct, name: e.target.value });
                        if (productFormError) setProductFormError('');
                      }}
                      placeholder="Ex: Tapkar"
                      className="adm-input"
                    />
                  </div>

                  <div className="adm-grid-2" style={{ gap: 14 }}>
                    <div className="adm-field">
                      <label htmlFor="adm-prod-cat" className="adm-label">
                        Linha / Categoria
                      </label>
                      <select
                        id="adm-prod-cat"
                        value={editingProduct.category}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, category: e.target.value })
                        }
                        className="adm-select"
                      >
                        {content.categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="adm-field">
                      <label htmlFor="adm-prod-origin" className="adm-label">
                        Origem / Destaque
                      </label>
                      <input
                        id="adm-prod-origin"
                        type="text"
                        value={editingProduct.origin}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, origin: e.target.value })
                        }
                        placeholder="Nacional, Importado, Antiderrapante..."
                        className="adm-input"
                      />
                    </div>
                  </div>

                  <div className="adm-grid-2" style={{ gap: 14 }}>
                    <div className="adm-field">
                      <label htmlFor="adm-prod-spec" className="adm-label">
                        Espessura / Material / Medida
                      </label>
                      <input
                        id="adm-prod-spec"
                        type="text"
                        value={editingProduct.spec}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, spec: e.target.value })
                        }
                        placeholder="Ex: 8 mm, Vinil Gold"
                        className="adm-input"
                      />
                    </div>

                    <div className="adm-field">
                      <label htmlFor="adm-prod-warranty" className="adm-label">
                        Garantia / Acabamento
                      </label>
                      <input
                        id="adm-prod-warranty"
                        type="text"
                        value={editingProduct.warranty}
                        onChange={(e) =>
                          setEditingProduct({ ...editingProduct, warranty: e.target.value })
                        }
                        placeholder="Ex: 1 ano, Personalizável"
                        className="adm-input"
                      />
                    </div>
                  </div>

                  <div className="adm-field">
                    <label htmlFor="adm-prod-desc" className="adm-label">
                      Descrição comercial *
                    </label>
                    <textarea
                      id="adm-prod-desc"
                      rows={4}
                      value={editingProduct.description}
                      onChange={(e) => {
                        setEditingProduct({ ...editingProduct, description: e.target.value });
                        if (productFormError) setProductFormError('');
                      }}
                      placeholder="Descreva aplicações, diferenciais e benefícios do produto..."
                      className="adm-textarea"
                    />
                  </div>
                </div>
              </div>
            </form>

            <div className="adm-modal-footer">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="adm-btn adm-btn-ghost"
              >
                Cancelar
              </button>
              <button type="submit" form="adm-product-form" className="adm-btn adm-btn-primary">
                <Check className="size-4" />
                <span>{isNewProduct ? 'Cadastrar produto' : 'Salvar alterações'}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================================== */}
      {/* MODAL DE CONFIRMAÇÃO PRÓPRIO (HEURÍSTICA 3 E 5)                     */}
      {/* =================================================================== */}
      {confirmDialog && (
        <div
          className="adm-modal-backdrop"
          style={{ alignItems: 'center' }}
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="adm-confirm-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setConfirmDialog(null);
          }}
        >
          <div className="adm-modal adm-modal-sm">
            <div className="adm-modal-header">
              <h2 id="adm-confirm-title" className="adm-card-title" style={{ color: 'var(--adm-danger)' }}>
                {confirmDialog.title}
              </h2>
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="adm-icon-btn"
                aria-label="Cancelar"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="adm-modal-body">
              <p style={{ margin: 0, fontSize: 14, color: 'var(--adm-text-secondary)' }}>
                {confirmDialog.description}
              </p>
            </div>

            <div className="adm-modal-footer">
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="adm-btn adm-btn-ghost"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className="adm-btn adm-btn-danger"
              >
                {confirmDialog.confirmLabel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

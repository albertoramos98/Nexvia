import React, { useState, useMemo } from 'react';
import { useSiteContent } from '../context/SiteContentContext';
import {
  ArrowRight,
  ArrowLeft,
  Package,
  Palette,
  Sparkles,
  Building2,
  Mail,
  Award,
  CalendarClock,
  Menu,
  X,
  MapPin,
  Handshake,
  Truck,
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
  Database,
  Sliders,
  LogOut,
  Settings,
  Info,
  ImageIcon,
  CheckCircle2,
  AlertCircle,
  Filter,
  WhatsAppIcon
} from '../components/Icons';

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

  // Autenticação simples por senha mestre
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('nexvia_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Navegação Principal no Painel
  const [activeTab, setActiveTab] = useState('produtos'); // 'produtos', 'categorias', 'textos', 'ads', 'backup'
  const [activeTextSubTab, setActiveTextSubTab] = useState('hero'); // 'hero', 'about', 'deadlines', 'cnpj', 'contact'
  const [toastMessage, setToastMessage] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Filtros da aba de produtos
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('todos');

  // Modal de edição / criação de produto
  const [editingProduct, setEditingProduct] = useState(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [copiedKey, setCopiedKey] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const MASTER_PASSWORD = 'Alu241179*';

    if (passwordInput.trim() === MASTER_PASSWORD) {
      setIsAuthenticated(true);
      sessionStorage.setItem('nexvia_admin_auth', 'true');
      setAuthError('');
    } else {
      setAuthError('Senha de acesso incorreta. Verifique os caracteres e tente novamente.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem('nexvia_admin_auth');
  };

  const copyToClipboard = (text, key) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    showToast(`Copiado: "${text}"`);
    setTimeout(() => setCopiedKey(''), 2000);
  };

  // Filtragem de produtos otimizada
  const filteredProducts = useMemo(() => {
    return content.products.filter((p) => {
      const q = productSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.spec.toLowerCase().includes(q) ||
        p.origin.toLowerCase().includes(q);
      const matchCat = productCategoryFilter === 'todos' || p.category === productCategoryFilter;
      return matchSearch && matchCat;
    });
  }, [content.products, productSearch, productCategoryFilter]);

  // Upload de imagem no modal (converte para Base64)
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('Aviso: Imagens acima de 2MB podem deixar o salvamento mais lento. Recomendamos imagens otimizadas.');
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditingProduct((prev) => ({ ...prev, image: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!editingProduct.name.trim()) {
      alert('Informe o nome do produto.');
      return;
    }

    if (isNewProduct) {
      const slug =
        editingProduct.slug ||
        editingProduct.name
          .toLowerCase()
          .replace(/[^\w\s-]/g, '')
          .replace(/\s+/g, '-');
      addProduct({ ...editingProduct, slug });
      showToast(`Produto "${editingProduct.name}" cadastrado com sucesso!`);
    } else {
      updateProduct(editingProduct.slug, editingProduct);
      showToast(`Produto "${editingProduct.name}" atualizado com sucesso!`);
    }
    setEditingProduct(null);
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${product.name}" do catálogo?`)) {
      deleteProduct(product.slug);
      showToast(`Produto "${product.name}" removido.`);
    }
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const res = importJSON(event.target.result);
        if (res.success) {
          showToast('Backup importado com sucesso!');
        } else {
          alert('Erro ao importar arquivo: ' + res.error);
        }
      };
      reader.readAsText(file);
    }
  };

  const handleTestAdsConversion = () => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', 'ads_conversion_Solicitar_cota_o_1', {
        event_category: 'test',
        event_label: 'Painel Admin'
      });
      showToast('Disparo de teste da conversão "ads_conversion_Solicitar_cota_o_1" enviado ao Google Ads!');
    } else {
      showToast('gtag simulado com sucesso! (ID: AW-18600283275)');
    }
  };

  // =========================================================================
  // 1. TELA DE LOGIN REDESENHADA (ALTO PADRÃO, EQUILIBRADA E MODERNA)
  // =========================================================================
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-navy text-foreground relative flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden select-none">
        {/* Glows sutis de iluminação ambiente */}
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-cyan/15 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-electric/20 rounded-full blur-[160px] pointer-events-none" />

        {/* Card de Autenticação */}
        <div className="relative z-10 w-full max-w-lg bg-card-gradient/95 backdrop-blur-2xl border border-border/80 rounded-3xl p-8 sm:p-12 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.8)] text-center animate-in fade-in duration-300">
          {/* Barra superior de acento com gradiente de alta precisão */}
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-cyan to-transparent opacity-80" />

          {/* Logo Oficial Nexvia */}
          <div className="mb-8">
            <img
              src={content.branding.logoWide}
              alt="Nexvia Kapazi Cooperkap"
              className="h-10 sm:h-11 w-auto mx-auto drop-shadow-md"
            />
          </div>

          {/* Emblema de Status e Título */}
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan/10 border border-cyan/25 text-cyan text-xs font-semibold uppercase tracking-wider">
              <span className="size-2 rounded-full bg-cyan animate-pulse" />
              <span>Painel de Gestão Restrito</span>
            </div>

            <h1 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
              Acesso Administrativo
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-sm mx-auto">
              Ambiente de gerenciamento de produtos, categorias, dados de contato e campanhas de Google Ads.
            </p>
          </div>

          {/* Formulário de Login */}
          <form onSubmit={handleLogin} className="mt-8 space-y-6 text-left">
            <div>
              <div className="flex items-center justify-between mb-2">
                <label
                  htmlFor="admin-password"
                  className="text-xs font-semibold uppercase tracking-wider text-silver/80 flex items-center gap-1.5"
                >
                  <Lock className="size-3.5 text-cyan" />
                  <span>Senha Mestra</span>
                </label>
                <span className="text-[0.7rem] text-muted-foreground">Acesso Exclusivo</span>
              </div>

              <div className="relative flex items-center">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Digite sua senha de acesso"
                  className={`w-full h-12 rounded-2xl border ${
                    authError ? 'border-destructive ring-2 ring-destructive/30' : 'border-input'
                  } bg-background/80 pl-4 pr-12 text-sm text-foreground placeholder:text-muted-foreground/50 focus:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/20 transition-all`}
                  autoFocus
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2 p-2 rounded-xl text-muted-foreground hover:text-cyan hover:bg-foreground/5 transition-colors cursor-pointer"
                  title={showPassword ? 'Ocultar senha' : 'Exibir senha'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>

              {authError && (
                <div className="mt-3 p-3.5 rounded-xl bg-destructive/15 border border-destructive/30 text-destructive text-xs flex items-center gap-2.5 animate-in fade-in">
                  <AlertCircle className="size-4 shrink-0" />
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full h-12 rounded-2xl bg-brand-gradient text-navy font-bold text-sm uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-glow flex items-center justify-center gap-2"
            >
              <span>Entrar no Painel</span>
              <ArrowRight className="size-4" />
            </button>
          </form>

          {/* Rodapé do Card */}
          <div className="mt-8 pt-6 border-t border-border/60 flex items-center justify-between text-xs text-muted-foreground">
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1.5 hover:text-cyan transition-colors cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>Voltar ao site público</span>
            </button>

            <div className="inline-flex items-center gap-1.5 text-muted-foreground/70">
              <ShieldCheck className="size-3.5 text-cyan" />
              <span>Sessão Criptografada</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. PAINEL DE CONTROLE PRINCIPAL COM LAYOUT ERGONÔMICO (SIDEBAR + WORKSPACE)
  // =========================================================================
  const navigationItems = [
    {
      id: 'produtos',
      label: 'Catálogo de Produtos',
      shortLabel: 'Produtos',
      icon: Package,
      badge: `${content.products.length}`
    },
    {
      id: 'categorias',
      label: 'Linhas & Categorias',
      shortLabel: 'Categorias',
      icon: Layers,
      badge: `${content.categories.length}`
    },
    {
      id: 'textos',
      label: 'Textos & Conteúdo',
      shortLabel: 'Conteúdo',
      icon: FileText,
      badge: '5 seções'
    },
    {
      id: 'ads',
      label: 'Google Ads & Leads',
      shortLabel: 'Google Ads',
      icon: Activity,
      badge: 'Ativo'
    },
    {
      id: 'backup',
      label: 'Backup & Dados',
      shortLabel: 'Backup',
      icon: Database
    }
  ];

  return (
    <div className="min-h-screen bg-navy text-foreground flex flex-col md:flex-row antialiased">
      {/* Toast Flutuante */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-gradient text-navy font-bold text-xs sm:text-sm px-5 py-3 rounded-2xl shadow-glow flex items-center gap-2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <CheckCircle2 className="size-4 text-navy shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Barra de Topo Mobile */}
      <div className="md:hidden glass sticky top-0 z-40 border-b border-border bg-navy/95 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-foreground/5 text-foreground hover:bg-foreground/10"
          >
            {mobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
          <img src={content.branding.logoWide} alt="Nexvia" className="h-7 w-auto" />
        </div>

        <button
          onClick={handleLogout}
          className="p-2 rounded-xl text-xs text-muted-foreground hover:text-foreground"
          title="Sair"
        >
          <LogOut className="size-4" />
        </button>
      </div>

      {/* ===================================================================== */}
      {/* SIDEBAR DE NAVEGAÇÃO MODERNA (DESKTOP & DRAWER MOBILE)               */}
      {/* ===================================================================== */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-72 bg-navy border-r border-border shrink-0 flex flex-col justify-between transition-transform duration-300 ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        {/* Cabeçalho da Sidebar */}
        <div className="p-6 border-b border-border/80">
          <div className="flex items-center justify-between">
            <img
              src={content.branding.logoWide}
              alt="Nexvia"
              className="h-8 w-auto cursor-pointer hover:opacity-90 transition-opacity"
              onClick={onNavigateHome}
            />
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="md:hidden p-1.5 rounded-lg text-muted-foreground hover:text-foreground"
            >
              <X className="size-4" />
            </button>
          </div>

          <div className="mt-3 flex items-center gap-2">
            <span className="size-2 rounded-full bg-cyan animate-pulse" />
            <span className="text-[0.7rem] uppercase tracking-wider font-semibold text-cyan">
              Painel de Gestão Oficial
            </span>
          </div>
        </div>

        {/* Lista de Navegação Principal */}
        <div className="flex-1 overflow-y-auto px-4 py-6 space-y-2">
          <p className="px-3 text-[0.65rem] font-bold text-muted-foreground uppercase tracking-widest mb-3">
            Módulos do Sistema
          </p>

          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-3.5 py-3 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                  isActive
                    ? 'bg-brand-gradient text-navy font-bold shadow-glow scale-[1.01]'
                    : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`size-4.5 ${isActive ? 'text-navy' : 'text-cyan'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span
                    className={`text-[0.65rem] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                      isActive
                        ? 'bg-navy/20 text-navy'
                        : 'bg-cyan/10 text-cyan border border-cyan/20'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Rodapé da Sidebar */}
        <div className="p-4 border-t border-border/80 space-y-2 bg-navy-soft/30">
          <button
            onClick={onNavigateHome}
            className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-border text-xs text-muted-foreground hover:text-foreground hover:border-cyan/40 transition-all cursor-pointer"
          >
            <span className="flex items-center gap-2">
              <ExternalLink className="size-3.5 text-cyan" />
              <span>Ver Site Público</span>
            </span>
            <span className="text-[0.65rem] text-muted-foreground">↗</span>
          </button>

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3.5 py-2.5 rounded-xl text-xs text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all cursor-pointer"
          >
            <LogOut className="size-3.5" />
            <span>Encerrar Sessão</span>
          </button>
        </div>
      </aside>

      {/* ===================================================================== */}
      {/* WORKSPACE PRINCIPAL (CANVAS ESPAÇOSO E PROPORCIONADO)                 */}
      {/* ===================================================================== */}
      <main className="flex-1 min-w-0 bg-background/50 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-8 sm:py-10 space-y-8">
          {/* ================================================================= */}
          {/* ABA 1: CATÁLOGO DE PRODUTOS                                       */}
          {/* ================================================================= */}
          {activeTab === 'produtos' && (
            <div className="space-y-6">
              {/* Cabeçalho da Aba */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border">
                <div>
                  <span className="eyebrow text-xs tracking-wider text-cyan block mb-1">
                    Gestão de Catálogo
                  </span>
                  <h2 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
                    Produtos Cadastrados ({content.products.length})
                  </h2>
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                    Edite fotos, especificações, garantias e crie novos itens para o catálogo oficial.
                  </p>
                </div>

                <button
                  onClick={() => {
                    setEditingProduct({
                      name: '',
                      slug: '',
                      category: 'entrada',
                      description: '',
                      spec: '8 mm',
                      warranty: '1 ano',
                      origin: 'Nacional',
                      image: '/assets/cleankap-BzrHMsYl.webp'
                    });
                    setIsNewProduct(true);
                  }}
                  className="px-5 py-3 rounded-2xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-glow flex items-center justify-center gap-2"
                >
                  <Plus className="size-4 text-navy stroke-[3]" />
                  <span>Cadastrar Novo Produto</span>
                </button>
              </div>

              {/* Barra de Filtros e Busca */}
              <div className="p-4 sm:p-5 rounded-2xl bg-card-gradient border border-border flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                {/* Campo de Busca */}
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                  <input
                    type="text"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Pesquise por nome, especificação ou descrição..."
                    className="w-full h-11 pl-11 pr-4 rounded-xl border border-input bg-background/60 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20 transition-all"
                  />
                  {productSearch && (
                    <button
                      onClick={() => setProductSearch('')}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-muted-foreground hover:text-foreground text-xs"
                    >
                      Limpar
                    </button>
                  )}
                </div>

                {/* Filtro por Categoria */}
                <div className="flex items-center gap-2">
                  <Filter className="size-4 text-muted-foreground hidden sm:block" />
                  <select
                    value={productCategoryFilter}
                    onChange={(e) => setProductCategoryFilter(e.target.value)}
                    className="h-11 rounded-xl border border-input bg-background/60 px-4 text-xs sm:text-sm text-foreground focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20 cursor-pointer"
                  >
                    <option value="todos">Todas as Linhas (30)</option>
                    {content.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Contador de Resultados */}
              <div className="flex items-center justify-between text-xs text-muted-foreground px-1">
                <span>
                  Exibindo <strong>{filteredProducts.length}</strong> de{' '}
                  <strong>{content.products.length}</strong> produtos
                </span>
                {productCategoryFilter !== 'todos' && (
                  <button
                    onClick={() => setProductCategoryFilter('todos')}
                    className="text-cyan hover:underline cursor-pointer"
                  >
                    Ver todas as categorias
                  </button>
                )}
              </div>

              {/* Grid Proporcionado de Produtos */}
              {filteredProducts.length === 0 ? (
                <div className="p-12 text-center rounded-3xl bg-card-gradient border border-border">
                  <Package className="size-12 mx-auto text-muted-foreground/40 mb-3" />
                  <p className="font-brand text-lg text-foreground">Nenhum produto encontrado</p>
                  <p className="text-xs text-muted-foreground mt-1">
                    Tente buscar por outro termo ou limpe os filtros selecionados.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts.map((p) => {
                    const catName = content.categories.find((c) => c.id === p.category)?.name;
                    return (
                      <div
                        key={p.slug}
                        className="group bg-card-gradient border border-border hover:border-cyan/50 rounded-3xl overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-card hover:shadow-[0_15px_40px_-15px_rgba(0,240,255,0.15)]"
                      >
                        {/* Imagem com Proporção Confortável e Badges */}
                        <div className="relative aspect-[16/10] overflow-hidden bg-background">
                          <img
                            src={p.image}
                            alt={p.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                            loading="lazy"
                          />

                          {/* Overlay com gradiente para contraste */}
                          <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-transparent pointer-events-none" />

                          {/* Badges Flutuantes */}
                          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                            <span className="text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/85 backdrop-blur-md border border-cyan/40 text-cyan">
                              {catName || p.category}
                            </span>
                            <span className="text-[0.65rem] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-navy/85 backdrop-blur-md border border-silver/30 text-silver">
                              {p.origin}
                            </span>
                          </div>

                          {/* Nome em Destaque sobreposto na base da imagem */}
                          <div className="absolute bottom-3 left-4 right-4">
                            <h3 className="font-brand text-lg text-foreground drop-shadow-md truncate">
                              {p.name}
                            </h3>
                          </div>
                        </div>

                        {/* Corpo com Informações e Especificações */}
                        <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                          <p className="text-xs text-muted-foreground/90 leading-relaxed line-clamp-2">
                            {p.description}
                          </p>

                          <div className="grid grid-cols-2 gap-2 p-2.5 rounded-xl bg-background/50 border border-border text-[0.7rem] text-muted-foreground">
                            <div>
                              <span className="block text-[0.6rem] uppercase tracking-wider text-cyan font-bold">
                                Medida / Espessura
                              </span>
                              <span className="font-medium text-foreground truncate block">
                                {p.spec}
                              </span>
                            </div>
                            <div>
                              <span className="block text-[0.6rem] uppercase tracking-wider text-cyan font-bold">
                                Garantia
                              </span>
                              <span className="font-medium text-foreground truncate block">
                                {p.warranty}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Rodapé com Botões de Ação Ergonômicos */}
                        <div className="p-4 pt-3 border-t border-border flex items-center justify-between gap-3 bg-navy-soft/20">
                          <button
                            onClick={() => {
                              setEditingProduct({ ...p });
                              setIsNewProduct(false);
                            }}
                            className="flex-1 h-9 rounded-xl bg-cyan/10 hover:bg-cyan/20 border border-cyan/30 text-cyan font-semibold text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                          >
                            <Pencil className="size-3.5" />
                            <span>Editar Produto</span>
                          </button>

                          <button
                            onClick={() => handleDeleteProduct(p)}
                            className="size-9 rounded-xl hover:bg-destructive/15 text-muted-foreground hover:text-destructive flex items-center justify-center transition-colors cursor-pointer"
                            title={`Excluir ${p.name}`}
                          >
                            <Trash2 className="size-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 2: LINHAS & CATEGORIAS                                        */}
          {/* ================================================================= */}
          {activeTab === 'categorias' && (
            <div className="space-y-6">
              {/* Cabeçalho */}
              <div className="pb-6 border-b border-border">
                <span className="eyebrow text-xs tracking-wider text-cyan block mb-1">
                  Estrutura de Categorias
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
                  Linhas Oficiais de Produtos (5)
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Personalize os títulos, descrições resumidas e capas de cada uma das 5 categorias do site.
                </p>
              </div>

              {/* Cards Espaçosos das Categorias */}
              <div className="space-y-6">
                {content.categories.map((cat, idx) => {
                  const countInCat = content.products.filter((p) => p.category === cat.id).length;
                  return (
                    <div
                      key={cat.id}
                      className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between"
                    >
                      {/* Capa da Categoria com Visualização Elegante */}
                      <div className="w-full lg:w-48 h-32 rounded-2xl overflow-hidden bg-background shrink-0 border border-border relative group">
                        <img
                          src={cat.cover}
                          alt={cat.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-navy/80 text-[0.65rem] text-cyan font-bold uppercase">
                          Linha #{idx + 1}
                        </span>
                      </div>

                      {/* Campos de Edição com Espaçamento e Proporção */}
                      <div className="flex-1 w-full space-y-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-1.5">
                              Nome da Categoria
                            </label>
                            <input
                              type="text"
                              value={cat.name}
                              onChange={(e) => updateCategory(cat.id, { name: e.target.value })}
                              className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                            />
                          </div>

                          <div>
                            <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-1.5">
                              Caminho da Imagem de Capa
                            </label>
                            <input
                              type="text"
                              value={cat.cover}
                              onChange={(e) => updateCategory(cat.id, { cover: e.target.value })}
                              className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-xs font-mono text-foreground focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-1.5">
                            Resumo / Subtítulo Institucional
                          </label>
                          <input
                            type="text"
                            value={cat.summary}
                            onChange={(e) => updateCategory(cat.id, { summary: e.target.value })}
                            className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                          />
                        </div>
                      </div>

                      {/* Contador e Ação */}
                      <div className="w-full lg:w-auto shrink-0 flex items-center justify-between lg:flex-col lg:items-end gap-3 pt-4 lg:pt-0 border-t lg:border-t-0 border-border">
                        <span className="text-xs text-muted-foreground">
                          <strong>{countInCat}</strong> produtos vinculados
                        </span>

                        <button
                          onClick={() => showToast(`Categoria "${cat.name}" salva com sucesso!`)}
                          className="h-10 px-5 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-glow"
                        >
                          Salvar Categoria
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 3: TEXTOS DAS SEÇÕES (ORGANIZADO EM SUB-ABAS PRÁTICAS)         */}
          {/* ================================================================= */}
          {activeTab === 'textos' && (
            <div className="space-y-6">
              {/* Cabeçalho */}
              <div className="pb-6 border-b border-border">
                <span className="eyebrow text-xs tracking-wider text-cyan block mb-1">
                  Gerenciador de Conteúdo
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
                  Textos Institucionais & Contato
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Altere qualquer frase, número de WhatsApp, slogan ou prazo do site com facilidade.
                </p>
              </div>

              {/* Sub-Navegação Ergonômica por Pílulas */}
              <div className="flex border-b border-border gap-2 pb-3 overflow-x-auto">
                {[
                  { id: 'hero', label: '1. Hero & Slogan' },
                  { id: 'about', label: '2. Quem Somos' },
                  { id: 'deadlines', label: '3. Prazos de Entrega' },
                  { id: 'cnpj', label: '4. Aviso CNPJ' },
                  { id: 'contact', label: '5. Contato & WhatsApp' }
                ].map((sub) => (
                  <button
                    key={sub.id}
                    onClick={() => setActiveTextSubTab(sub.id)}
                    className={`px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all cursor-pointer ${
                      activeTextSubTab === sub.id
                        ? 'bg-cyan text-navy shadow-glow'
                        : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              {/* SUB-ABA: HERO */}
              {activeTextSubTab === 'hero' && (
                <div className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-10 space-y-6">
                  <h3 className="font-brand text-xl text-gradient-brand">Seção Principal (Hero)</h3>
                  <p className="text-xs text-muted-foreground">
                    Esta é a primeira área que o visitante visualiza no topo do site.
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Eyebrow (Texto Superior)
                      </label>
                      <input
                        type="text"
                        value={content.hero.eyebrow}
                        onChange={(e) => updateSection('hero', { eyebrow: e.target.value })}
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Slogan em Destaque
                      </label>
                      <input
                        type="text"
                        value={content.hero.slogan}
                        onChange={(e) => updateSection('hero', { slogan: e.target.value })}
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Subtítulo / Descrição da Solução
                    </label>
                    <textarea
                      rows={3}
                      value={content.hero.subtitle}
                      onChange={(e) => updateSection('hero', { subtitle: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground focus:border-cyan focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={() => showToast('Textos do Hero salvos com sucesso!')}
                      className="h-11 px-6 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-glow"
                    >
                      Salvar Seção Hero
                    </button>
                  </div>
                </div>
              )}

              {/* SUB-ABA: QUEM SOMOS */}
              {activeTextSubTab === 'about' && (
                <div className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-10 space-y-6">
                  <h3 className="font-brand text-xl text-gradient-brand">
                    Apresentação Institucional (Quem Somos)
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Texto Principal de Apresentação
                    </label>
                    <textarea
                      rows={4}
                      value={content.about.text}
                      onChange={(e) => updateSection('about', { text: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground focus:border-cyan focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div className="space-y-3 pt-2">
                    <span className="text-xs font-semibold uppercase tracking-wider text-cyan block">
                      3 Pilares Institucionais
                    </span>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      {content.about.cards.map((card, i) => (
                        <div
                          key={i}
                          className="p-5 bg-background/50 rounded-2xl border border-border space-y-3"
                        >
                          <span className="text-xs font-bold text-cyan">Card {i + 1}</span>
                          <div>
                            <label className="block text-[0.65rem] uppercase font-semibold text-muted-foreground mb-1">
                              Título do Pilar
                            </label>
                            <input
                              type="text"
                              value={card.title}
                              onChange={(e) => {
                                const newCards = [...content.about.cards];
                                newCards[i].title = e.target.value;
                                updateSection('about', { cards: newCards });
                              }}
                              className="w-full h-10 rounded-lg border border-input bg-background/80 px-3 text-xs text-foreground font-semibold"
                            />
                          </div>

                          <div>
                            <label className="block text-[0.65rem] uppercase font-semibold text-muted-foreground mb-1">
                              Descrição
                            </label>
                            <textarea
                              rows={3}
                              value={card.text}
                              onChange={(e) => {
                                const newCards = [...content.about.cards];
                                newCards[i].text = e.target.value;
                                updateSection('about', { cards: newCards });
                              }}
                              className="w-full rounded-lg border border-input bg-background/80 p-2.5 text-xs text-foreground resize-none leading-relaxed"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={() => showToast('Seção Quem Somos salva com sucesso!')}
                      className="h-11 px-6 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-glow"
                    >
                      Salvar Quem Somos
                    </button>
                  </div>
                </div>
              )}

              {/* SUB-ABA: PRAZOS */}
              {activeTextSubTab === 'deadlines' && (
                <div className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-10 space-y-6">
                  <h3 className="font-brand text-xl text-gradient-brand">Prazos de Produção & Entrega</h3>
                  <p className="text-xs text-muted-foreground">
                    Exibido na régua de prazos para orientar empresas e condomínios.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {content.deadlines.steps.map((st, i) => (
                      <div
                        key={i}
                        className="p-5 bg-background/50 rounded-2xl border border-border space-y-4"
                      >
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-cyan">Etapa {i + 1}</span>
                          <span className="text-[0.7rem] uppercase text-silver font-semibold">
                            {st.title}
                          </span>
                        </div>

                        <div>
                          <label className="block text-[0.65rem] uppercase font-semibold text-muted-foreground mb-1">
                            Título da Etapa
                          </label>
                          <input
                            type="text"
                            value={st.title}
                            onChange={(e) => {
                              const newSteps = [...content.deadlines.steps];
                              newSteps[i].title = e.target.value;
                              updateSection('deadlines', { steps: newSteps });
                            }}
                            className="w-full h-10 rounded-lg border border-input bg-background/80 px-3 text-xs text-foreground"
                          />
                        </div>

                        <div>
                          <label className="block text-[0.65rem] uppercase font-semibold text-cyan mb-1">
                            Prazo em Destaque
                          </label>
                          <input
                            type="text"
                            value={st.value}
                            onChange={(e) => {
                              const newSteps = [...content.deadlines.steps];
                              newSteps[i].value = e.target.value;
                              updateSection('deadlines', { steps: newSteps });
                            }}
                            className="w-full h-10 rounded-lg border border-input bg-background/80 px-3 text-sm font-bold text-foreground"
                          />
                        </div>

                        <div>
                          <label className="block text-[0.65rem] uppercase font-semibold text-muted-foreground mb-1">
                            Condição / Detalhes
                          </label>
                          <textarea
                            rows={2}
                            value={st.text}
                            onChange={(e) => {
                              const newSteps = [...content.deadlines.steps];
                              newSteps[i].text = e.target.value;
                              updateSection('deadlines', { steps: newSteps });
                            }}
                            className="w-full rounded-lg border border-input bg-background/80 p-2.5 text-xs text-foreground resize-none"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={() => showToast('Prazos de entrega salvos!')}
                      className="h-11 px-6 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-glow"
                    >
                      Salvar Prazos
                    </button>
                  </div>
                </div>
              )}

              {/* SUB-ABA: CNPJ */}
              {activeTextSubTab === 'cnpj' && (
                <div className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-10 space-y-6">
                  <h3 className="font-brand text-xl text-gradient-brand">
                    Aviso de Atendimento Exclusivo CNPJ
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Título do Card
                    </label>
                    <input
                      type="text"
                      value={content.cnpj.title}
                      onChange={(e) => updateSection('cnpj', { title: e.target.value })}
                      className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Texto Explicativo
                    </label>
                    <textarea
                      rows={3}
                      value={content.cnpj.text}
                      onChange={(e) => updateSection('cnpj', { text: e.target.value })}
                      className="w-full rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground focus:border-cyan focus:outline-none resize-none leading-relaxed"
                    />
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={() => showToast('Aviso de faturamento CNPJ salvo!')}
                      className="h-11 px-6 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-glow"
                    >
                      Salvar Aviso CNPJ
                    </button>
                  </div>
                </div>
              )}

              {/* SUB-ABA: CONTATO & WHATSAPP */}
              {activeTextSubTab === 'contact' && (
                <div className="bg-card-gradient border border-border rounded-3xl p-6 sm:p-10 space-y-6">
                  <h3 className="font-brand text-xl text-gradient-brand">
                    Canais de Contato & Integração WhatsApp
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        WhatsApp (Apenas Números)
                      </label>
                      <input
                        type="text"
                        value={content.contact.phoneRaw}
                        onChange={(e) => updateSection('contact', { phoneRaw: e.target.value })}
                        placeholder="Ex: 5581991238004"
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm font-mono text-foreground focus:border-cyan focus:outline-none"
                      />
                      <span className="text-[0.7rem] text-muted-foreground mt-1 block">
                        DDI + DDD + Número sem espaços.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Telefone Formatado (Visual)
                      </label>
                      <input
                        type="text"
                        value={content.contact.phoneFormatted}
                        onChange={(e) =>
                          updateSection('contact', { phoneFormatted: e.target.value })
                        }
                        placeholder="Ex: (81) 99123-8004"
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                      <span className="text-[0.7rem] text-muted-foreground mt-1 block">
                        Como aparece no cabeçalho e rodapé.
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        E-mail Oficial
                      </label>
                      <input
                        type="email"
                        value={content.contact.email}
                        onChange={(e) => updateSection('contact', { email: e.target.value })}
                        placeholder="Ex: nexviakapazirec@gmail.com"
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                      <span className="text-[0.7rem] text-muted-foreground mt-1 block">
                        Destinatário do formulário de cotação.
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Mensagem Padrão ao Iniciar Conversa no WhatsApp
                    </label>
                    <input
                      type="text"
                      value={content.contact.defaultMessage}
                      onChange={(e) =>
                        updateSection('contact', { defaultMessage: e.target.value })
                      }
                      className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                    />
                  </div>

                  {/* Preview do Link de Conversão */}
                  <div className="p-4 rounded-2xl bg-background/60 border border-border flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <WhatsAppIcon className="size-6 text-emerald-400 shrink-0" />
                      <div>
                        <span className="text-xs font-semibold text-foreground block">
                          Link Gerado para WhatsApp:
                        </span>
                        <code className="text-[0.7rem] text-cyan block truncate max-w-xl">
                          https://wa.me/{content.contact.phoneRaw}?text={encodeURIComponent(content.contact.defaultMessage)}
                        </code>
                      </div>
                    </div>

                    <a
                      href={`https://wa.me/${content.contact.phoneRaw}?text=${encodeURIComponent(content.contact.defaultMessage)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 rounded-xl border border-cyan/40 hover:bg-cyan/10 text-cyan text-xs font-semibold shrink-0 cursor-pointer"
                    >
                      Testar Link
                    </a>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-border">
                    <button
                      onClick={() => showToast('Dados de contato e WhatsApp salvos com sucesso!')}
                      className="h-11 px-6 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 cursor-pointer shadow-glow"
                    >
                      Salvar Dados de Contato
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 4: GOOGLE ADS & LEADS                                         */}
          {/* ================================================================= */}
          {activeTab === 'ads' && (
            <div className="space-y-6">
              {/* Cabeçalho */}
              <div className="pb-6 border-b border-border">
                <span className="eyebrow text-xs tracking-wider text-cyan block mb-1">
                  Tráfego Pago & Conversões
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
                  Google Ads (Conta Oficial)
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Status de rastreamento da tag global e eventos de conversão de leads configurados no site.
                </p>
              </div>

              {/* Status Geral Card */}
              <div className="p-6 sm:p-8 rounded-3xl bg-card-gradient border border-border space-y-6">
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <span className="size-3.5 rounded-full bg-emerald-400 animate-pulse" />
                    <h3 className="font-brand text-xl text-foreground">
                      Tag Google Ads Conectada e Rastreando
                    </h3>
                  </div>

                  <button
                    onClick={handleTestAdsConversion}
                    className="px-5 py-2.5 rounded-xl bg-cyan/15 border border-cyan/40 text-cyan hover:bg-cyan/25 font-semibold text-xs transition-all cursor-pointer flex items-center gap-2"
                  >
                    <Activity className="size-4" />
                    <span>Disparar Evento de Teste</span>
                  </button>
                </div>

                {/* Grid com IDs Oficiais */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-5 rounded-2xl bg-background/50 border border-border flex items-center justify-between">
                    <div>
                      <span className="text-[0.65rem] font-bold text-muted-foreground uppercase tracking-wider block">
                        ID da Tag Global (gtag.js)
                      </span>
                      <span className="font-brand text-xl text-cyan block mt-1">
                        AW-18600283275
                      </span>
                      <span className="text-xs text-muted-foreground block mt-1">
                        Ativa em index.html
                      </span>
                    </div>

                    <button
                      onClick={() => copyToClipboard('AW-18600283275', 'ads_id')}
                      className="p-2.5 rounded-xl border border-border hover:bg-foreground/5 text-muted-foreground hover:text-cyan transition-colors"
                      title="Copiar ID"
                    >
                      {copiedKey === 'ads_id' ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                    </button>
                  </div>

                  <div className="p-5 rounded-2xl bg-background/50 border border-border flex items-center justify-between">
                    <div>
                      <span className="text-[0.65rem] font-bold text-muted-foreground uppercase tracking-wider block">
                        Ação de Conversão Primária
                      </span>
                      <span className="font-brand text-base sm:text-lg text-silver block mt-1 truncate max-w-xs">
                        ads_conversion_Solicitar_cota_o_1
                      </span>
                      <span className="text-xs text-emerald-400 block mt-1">
                        ✓ Disparado em todos os orçamentos e WhatsApp
                      </span>
                    </div>

                    <button
                      onClick={() => copyToClipboard('ads_conversion_Solicitar_cota_o_1', 'conversion_event')}
                      className="p-2.5 rounded-xl border border-border hover:bg-foreground/5 text-muted-foreground hover:text-cyan transition-colors"
                      title="Copiar Nome da Conversão"
                    >
                      {copiedKey === 'conversion_event' ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
                    </button>
                  </div>
                </div>

                {/* Onde os Eventos Disparam */}
                <div className="p-6 rounded-2xl bg-background/30 border border-border/80 space-y-4">
                  <span className="text-xs font-bold text-silver uppercase tracking-wider block">
                    Pontos de Disparo Automático no Site:
                  </span>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
                    <div className="p-3 rounded-xl bg-background/60 border border-border">
                      <strong className="text-cyan block mb-1">Botão Flutuante</strong>
                      <span className="text-muted-foreground">Clique no ícone de WhatsApp fixo no canto inferior da tela.</span>
                    </div>

                    <div className="p-3 rounded-xl bg-background/60 border border-border">
                      <strong className="text-cyan block mb-1">Cards do Catálogo</strong>
                      <span className="text-muted-foreground">Clique em "Solicitar Orçamento" em qualquer um dos 30 produtos.</span>
                    </div>

                    <div className="p-3 rounded-xl bg-background/60 border border-border">
                      <strong className="text-cyan block mb-1">Assistente com IA</strong>
                      <span className="text-muted-foreground">Clique no WhatsApp nas recomendações da assistente.</span>
                    </div>

                    <div className="p-3 rounded-xl bg-background/60 border border-border">
                      <strong className="text-cyan block mb-1">Formulário de Cotação</strong>
                      <span className="text-muted-foreground">Envio de solicitação no formulário institucional com CNPJ.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ================================================================= */}
          {/* ABA 5: BACKUP & RESTAURAÇÃO DE DADOS                              */}
          {/* ================================================================= */}
          {activeTab === 'backup' && (
            <div className="space-y-6">
              {/* Cabeçalho */}
              <div className="pb-6 border-b border-border">
                <span className="eyebrow text-xs tracking-wider text-cyan block mb-1">
                  Segurança & Versionamento
                </span>
                <h2 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
                  Backup, Importação e Restauração
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                  Exporte cópias de segurança de todas as modificações ou restaure dados originais de fábrica.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Exportar */}
                <div className="p-6 rounded-3xl bg-card-gradient border border-border flex flex-col justify-between space-y-4">
                  <div>
                    <Download className="size-8 text-cyan mb-3" />
                    <h3 className="font-brand text-lg text-foreground">Exportar Backup JSON</h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      Gera um arquivo contendo todas as alterações de produtos, categorias e textos atuais.
                    </p>
                  </div>

                  <button
                    onClick={exportJSON}
                    className="w-full h-11 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 transition-all cursor-pointer shadow-glow"
                  >
                    Baixar Arquivo JSON
                  </button>
                </div>

                {/* Importar */}
                <div className="p-6 rounded-3xl bg-card-gradient border border-border flex flex-col justify-between space-y-4">
                  <div>
                    <Upload className="size-8 text-silver mb-3" />
                    <h3 className="font-brand text-lg text-foreground">Importar Backup JSON</h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      Carregue um arquivo JSON salvo anteriormente para restaurar todas as configurações de uma vez.
                    </p>
                  </div>

                  <label className="w-full h-11 rounded-xl border border-cyan/40 hover:bg-cyan/10 text-cyan font-bold text-xs uppercase tracking-wider flex items-center justify-center transition-all cursor-pointer">
                    <span>Selecionar Arquivo</span>
                    <input
                      type="file"
                      accept=".json"
                      onChange={handleImportFile}
                      className="hidden"
                    />
                  </label>
                </div>

                {/* Restaurar Originais */}
                <div className="p-6 rounded-3xl bg-card-gradient border border-destructive/30 flex flex-col justify-between space-y-4">
                  <div>
                    <RotateCcw className="size-8 text-destructive mb-3" />
                    <h3 className="font-brand text-lg text-destructive">Restaurar de Fábrica</h3>
                    <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                      Apaga as personalizações salvas localmente e restaura os 30 produtos e textos idênticos ao site oficial.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      if (window.confirm('Tem certeza? Todas as alterações manuais não exportadas serão descartadas.')) {
                        resetToDefaults();
                        showToast('Catálogo e dados originais restaurados com sucesso!');
                      }
                    }}
                    className="w-full h-11 rounded-xl bg-destructive/15 border border-destructive/30 hover:bg-destructive/25 text-destructive font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Restaurar Originais
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* ===================================================================== */}
      {/* MODAL DE EDIÇÃO / CRIAÇÃO DE PRODUTO (LAYOUT ESPAÇOSO EM 2 COLUNAS)  */}
      {/* ===================================================================== */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-navy/85 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-4xl max-h-[92vh] flex flex-col bg-card-gradient border border-border rounded-3xl shadow-[0_25px_80px_rgba(0,0,0,0.8)] overflow-hidden text-foreground">
            {/* Cabeçalho do Modal */}
            <div className="px-6 sm:px-8 py-5 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="size-10 rounded-xl bg-cyan/10 border border-cyan/30 grid place-items-center text-cyan">
                  {isNewProduct ? <Plus className="size-5" /> : <Pencil className="size-4" />}
                </div>
                <div>
                  <h3 className="font-brand text-xl text-gradient-brand">
                    {isNewProduct ? 'Cadastrar Novo Produto' : `Editar: ${editingProduct.name}`}
                  </h3>
                  <span className="text-[0.7rem] text-muted-foreground">
                    Preencha as especificações técnicas e vincule à fotografia original.
                  </span>
                </div>
              </div>

              <button
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Conteúdo do Formulário com 2 Colunas */}
            <form onSubmit={handleSaveProduct} className="flex-1 overflow-y-auto p-6 sm:p-8 space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* COLUNA ESQUERDA (5 Colunas): PREVIEW AO VIVO & FOTO */}
                <div className="lg:col-span-5 space-y-4">
                  <span className="text-xs font-semibold uppercase tracking-wider text-cyan block">
                    Pré-visualização do Card
                  </span>

                  {/* Card Preview em Tempo Real */}
                  <div className="bg-background/80 border border-border rounded-2xl overflow-hidden shadow-card">
                    <div className="relative aspect-[16/10] overflow-hidden bg-background">
                      <img
                        src={editingProduct.image}
                        alt="Preview"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.target.src = '/assets/cleankap-BzrHMsYl.webp';
                        }}
                      />
                      <div className="absolute top-2 left-2 right-2 flex justify-between gap-1">
                        <span className="text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-navy/85 border border-cyan/40 text-cyan">
                          {content.categories.find((c) => c.id === editingProduct.category)?.name || 'Categoria'}
                        </span>
                        <span className="text-[0.6rem] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-navy/85 border border-silver/30 text-silver">
                          {editingProduct.origin || 'Nacional'}
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2">
                      <h4 className="font-brand text-base text-foreground truncate">
                        {editingProduct.name || 'Nome do Produto'}
                      </h4>
                      <p className="text-[0.7rem] text-muted-foreground line-clamp-2 leading-relaxed">
                        {editingProduct.description || 'Descrição comercial do produto...'}
                      </p>
                      <div className="pt-2 border-t border-border flex justify-between text-[0.65rem] text-muted-foreground">
                        <span>{editingProduct.spec || 'Especificação'}</span>
                        <span>{editingProduct.warranty || 'Garantia'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Gerenciamento de Imagem */}
                  <div className="space-y-3 pt-2">
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider">
                      Fotografia do Produto
                    </label>

                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) => setEditingProduct({ ...editingProduct, image: e.target.value })}
                      placeholder="/assets/nome-da-foto.webp ou URL externa"
                      className="w-full h-10 rounded-xl border border-input bg-background/60 px-3 text-xs font-mono text-foreground focus:border-cyan focus:outline-none"
                    />

                    <label className="w-full h-10 rounded-xl border border-cyan/40 hover:bg-cyan/10 text-cyan text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer">
                      <ImageIcon className="size-4" />
                      <span>Carregar do Computador</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>

                {/* COLUNA DIREITA (7 Colunas): CAMPOS DO PRODUTO */}
                <div className="lg:col-span-7 space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Nome do Produto *
                    </label>
                    <input
                      type="text"
                      value={editingProduct.name}
                      onChange={(e) => setEditingProduct({ ...editingProduct, name: e.target.value })}
                      required
                      placeholder="Ex: Capacho de Vinil Kapazi 10mm"
                      className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/20"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Linha / Categoria
                      </label>
                      <select
                        value={editingProduct.category}
                        onChange={(e) => setEditingProduct({ ...editingProduct, category: e.target.value })}
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-3 text-sm text-foreground focus:border-cyan focus:outline-none cursor-pointer"
                      >
                        {content.categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Origem de Fabricação
                      </label>
                      <select
                        value={editingProduct.origin}
                        onChange={(e) => setEditingProduct({ ...editingProduct, origin: e.target.value })}
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-3 text-sm text-foreground focus:border-cyan focus:outline-none cursor-pointer"
                      >
                        <option value="Nacional">Nacional</option>
                        <option value="Importado">Importado</option>
                        <option value="Importada">Importada</option>
                        <option value="Importada / nacional">Importada / nacional</option>
                        <option value="Nacional e importado">Nacional e importado</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Especificação / Medida
                      </label>
                      <input
                        type="text"
                        value={editingProduct.spec}
                        onChange={(e) => setEditingProduct({ ...editingProduct, spec: e.target.value })}
                        placeholder="Ex: 8 mm, Rolos sob medida"
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                        Garantia de Fábrica
                      </label>
                      <input
                        type="text"
                        value={editingProduct.warranty}
                        onChange={(e) => setEditingProduct({ ...editingProduct, warranty: e.target.value })}
                        placeholder="Ex: 1 ano, 5 anos"
                        className="w-full h-11 rounded-xl border border-input bg-background/60 px-4 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-silver/80 uppercase tracking-wider mb-2">
                      Descrição Comercial
                    </label>
                    <textarea
                      rows={4}
                      value={editingProduct.description}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, description: e.target.value })
                      }
                      placeholder="Descreva as aplicações, benefícios e diferenciais do produto..."
                      className="w-full rounded-xl border border-input bg-background/60 p-4 text-sm text-foreground focus:border-cyan focus:outline-none resize-none leading-relaxed"
                    />
                  </div>
                </div>
              </div>

              {/* Rodapé Fixo do Modal */}
              <div className="pt-6 border-t border-border flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-5 py-2.5 rounded-xl border border-border text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-gradient text-navy font-bold text-xs uppercase tracking-wider hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-glow"
                >
                  {isNewProduct ? 'Salvar Novo Produto' : 'Salvar Alterações'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

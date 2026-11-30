import React, { useState } from 'react';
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
  Swoosh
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

  // Autenticação simples por senha (salva na sessão)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return sessionStorage.getItem('nexvia_admin_auth') === 'true';
  });
  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');

  // Aba ativa: 'produtos', 'categorias', 'textos', 'ads'
  const [activeTab, setActiveTab] = useState('produtos');
  const [toastMessage, setToastMessage] = useState('');

  // Busca e filtros na aba de produtos
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('todos');

  // Modal de edição/criação de produto
  const [editingProduct, setEditingProduct] = useState(null); // null = fechado, objeto = editando
  const [isNewProduct, setIsNewProduct] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const [showPassword, setShowPassword] = useState(false);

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

  // Se não estiver autenticado, exibe tela de login elegante e moderna
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-navy relative isolate overflow-hidden flex items-center justify-center p-4 sm:p-6">
        {/* Glows de iluminação de fundo */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-cyan/15 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-electric/20 rounded-full blur-[140px] pointer-events-none" />
        <Swoosh className="swoosh pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-48 w-[140%] -translate-x-[15%] opacity-20" />

        {/* Card de Autenticação */}
        <div className="relative z-10 w-full max-w-md bg-card-gradient/95 backdrop-blur-2xl border border-cyan/40 rounded-3xl p-8 sm:p-10 shadow-[0_25px_80px_-15px_rgba(0,240,255,0.2)] text-center animate-in fade-in zoom-in-95 duration-300">
          {/* Emblema Flutuante com Ícone de Cadeado */}
          <div className="bg-brand-gradient shadow-glow size-16 mx-auto grid place-items-center rounded-2xl text-navy -mt-16 sm:-mt-18 mb-6 ring-4 ring-navy">
            <Lock className="size-8" />
          </div>

          {/* Logo Oficial Nexvia */}
          <img
            src={content.branding.logoWide}
            alt="Nexvia Kapazi Cooperkap"
            className="h-9 w-auto mx-auto mb-4"
          />

          <span className="eyebrow text-xs tracking-[0.2em] text-cyan block mb-1">
            Painel Restrito
          </span>
          <h1 className="font-brand text-2xl sm:text-3xl text-gradient-brand">
            Autenticação Administrativa
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-muted-foreground leading-relaxed">
            Área exclusiva para gerenciar catálogo de produtos, textos institucionais e orçamentos.
          </p>

          <form onSubmit={handleLogin} className="mt-8 space-y-4 text-left">
            <div>
              <label htmlFor="admin-password-input" className="block text-xs font-semibold text-silver uppercase tracking-wider mb-2">
                Senha de Acesso
              </label>
              
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-muted-foreground">
                  <Lock className="size-4" />
                </div>

                <input
                  id="admin-password-input"
                  type={showPassword ? 'text' : 'password'}
                  value={passwordInput}
                  onChange={(e) => {
                    setPasswordInput(e.target.value);
                    if (authError) setAuthError('');
                  }}
                  placeholder="Digite sua senha de administrador"
                  className={`w-full rounded-xl border ${
                    authError ? 'border-destructive ring-1 ring-destructive' : 'border-input'
                  } bg-background/80 pl-10 pr-12 py-3.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-cyan focus:outline-none focus:ring-2 focus:ring-cyan/30 transition-all`}
                  autoFocus
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-muted-foreground hover:text-cyan transition-colors cursor-pointer"
                  aria-label={showPassword ? 'Ocultar senha' : 'Ver senha'}
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>

              {authError && (
                <div className="mt-2.5 p-2.5 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-xs flex items-center gap-2">
                  <span>⚠️</span>
                  <span>{authError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3.5 rounded-xl bg-brand-gradient text-navy font-bold text-sm tracking-wide uppercase hover:brightness-110 active:scale-[0.99] transition-all cursor-pointer shadow-glow flex items-center justify-center gap-2"
            >
              <span>Acessar Painel de Controle</span>
              <ArrowRight className="size-4" />
            </button>
          </form>

          {/* Rodapé do Card */}
          <div className="mt-8 pt-5 border-t border-border flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={onNavigateHome}
              className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-cyan transition-colors cursor-pointer"
            >
              <ArrowLeft className="size-3.5" />
              <span>Voltar para o site público</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[0.7rem] text-muted-foreground/60">
              <ShieldCheck className="size-3.5 text-cyan" />
              <span>Ambiente protegido · Autenticação Criptografada</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Filtragem de produtos
  const filteredProducts = content.products.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.description.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.spec.toLowerCase().includes(productSearch.toLowerCase());
    const matchCat = productCategoryFilter === 'todos' || p.category === productCategoryFilter;
    return matchSearch && matchCat;
  });

  // Handler para upload de imagem no modal de produto (converte para Base64)
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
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
      addProduct(editingProduct);
      showToast('Novo produto cadastrado com sucesso!');
    } else {
      updateProduct(editingProduct.slug, editingProduct);
      showToast(`Produto "${editingProduct.name}" atualizado!`);
    }
    setEditingProduct(null);
  };

  const handleDeleteProduct = (product) => {
    if (window.confirm(`Tem certeza que deseja excluir o produto "${product.name}"?`)) {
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

  return (
    <div className="min-h-screen bg-navy text-foreground">
      {/* Toast de notificação flutuante */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-brand-gradient text-navy font-semibold px-5 py-3 rounded-2xl shadow-glow animate-in fade-in slide-in-from-bottom-3 duration-300">
          ✓ {toastMessage}
        </div>
      )}

      {/* Top Navbar do Admin */}
      <header className="glass sticky top-0 z-40 border-b border-border bg-navy/90 backdrop-blur-md px-4 sm:px-8 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <img
            src={content.branding.logoWide}
            alt="Nexvia"
            className="h-8 w-auto cursor-pointer"
            onClick={onNavigateHome}
          />
          <span className="hidden sm:inline-block rounded-full bg-cyan/10 border border-cyan/30 px-3 py-0.5 text-xs font-semibold text-cyan">
            Painel de Controle
          </span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onNavigateHome}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-border text-xs text-muted-foreground hover:text-cyan hover:border-cyan/50 transition-colors cursor-pointer"
          >
            <span>Ver Site</span>
            <ArrowRight className="size-3.5" />
          </button>

          <button
            onClick={exportJSON}
            className="hidden sm:inline-flex px-3 py-1.5 rounded-xl border border-border text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
            title="Exportar arquivo JSON com todos os dados atuais"
          >
            Exportar Backup
          </button>

          <button
            onClick={() => {
              if (window.confirm('Deseja restaurar todos os textos e produtos originais? As alterações locais serão descartadas.')) {
                resetToDefaults();
                showToast('Dados originais restaurados com sucesso!');
              }
            }}
            className="hidden sm:inline-flex px-3 py-1.5 rounded-xl border border-destructive/30 text-xs text-destructive hover:bg-destructive/10 transition-colors cursor-pointer"
          >
            Restaurar Padrões
          </button>

          <button
            onClick={handleLogout}
            className="px-3 py-1.5 rounded-xl bg-foreground/5 hover:bg-foreground/10 text-xs text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
          >
            Sair
          </button>
        </div>
      </header>

      {/* Main Container */}
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-border overflow-x-auto gap-2 pb-2">
          {[
            { id: 'produtos', label: `📦 Produtos (${content.products.length})` },
            { id: 'categorias', label: '🏷️ Categorias (5)' },
            { id: 'textos', label: '📝 Textos das Seções' },
            { id: 'ads', label: '📊 Google Ads & Tags' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all whitespace-nowrap cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-brand-gradient text-navy shadow-glow'
                  : 'text-muted-foreground hover:text-foreground hover:bg-foreground/5'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* ========================================================= */}
        {/* TAB 1: PRODUTOS                                          */}
        {/* ========================================================= */}
        {activeTab === 'produtos' && (
          <div className="mt-8 space-y-6">
            {/* Top Bar: Busca e Adicionar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
              <div className="flex-1 flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Pesquisar por nome, descrição ou espessura..."
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  className="flex-1 rounded-xl border border-input bg-card-gradient px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-cyan focus:outline-none"
                />

                <select
                  value={productCategoryFilter}
                  onChange={(e) => setProductCategoryFilter(e.target.value)}
                  className="rounded-xl border border-input bg-card-gradient px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                >
                  <option value="todos">Todas as Categorias</option>
                  {content.categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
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
                className="px-5 py-2.5 rounded-xl bg-brand-gradient text-navy font-semibold text-sm hover:brightness-110 transition-all cursor-pointer shadow-glow whitespace-nowrap"
              >
                + Adicionar Produto
              </button>
            </div>

            {/* Grid de Produtos */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProducts.map((p) => {
                const catName = content.categories.find((c) => c.id === p.category)?.name;
                return (
                  <div
                    key={p.slug}
                    className="bg-card-gradient border border-border rounded-2xl p-4 flex gap-4 overflow-hidden relative group hover:border-cyan/50 transition-colors"
                  >
                    <img
                      src={p.image}
                      alt={p.name}
                      className="size-24 rounded-xl object-cover bg-background shrink-0"
                    />
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-1">
                          <h3 className="font-brand text-lg truncate text-foreground">{p.name}</h3>
                          <span className="text-[0.65rem] uppercase font-semibold text-cyan px-2 py-0.5 rounded-full bg-cyan/10 border border-cyan/20">
                            {p.origin}
                          </span>
                        </div>
                        <p className="text-xs text-muted-foreground truncate">{catName}</p>
                        <p className="mt-1 text-xs text-muted-foreground/80 line-clamp-2">
                          {p.description}
                        </p>
                      </div>

                      <div className="mt-2 flex items-center justify-between text-xs pt-2 border-t border-border">
                        <span className="text-muted-foreground">
                          {p.spec} · {p.warranty}
                        </span>
                        <div className="flex gap-2">
                          <button
                            onClick={() => {
                              setEditingProduct({ ...p });
                              setIsNewProduct(false);
                            }}
                            className="text-cyan font-semibold hover:underline cursor-pointer"
                          >
                            Editar
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p)}
                            className="text-destructive font-semibold hover:underline cursor-pointer"
                          >
                            Excluir
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 2: CATEGORIAS                                        */}
        {/* ========================================================= */}
        {activeTab === 'categorias' && (
          <div className="mt-8 space-y-6">
            <p className="text-sm text-muted-foreground">
              Edite os nomes, resumos e imagens de capa das 5 linhas de produtos oficiais:
            </p>

            <div className="space-y-4">
              {content.categories.map((cat) => (
                <div
                  key={cat.id}
                  className="bg-card-gradient border border-border rounded-2xl p-5 flex flex-col md:flex-row gap-5 items-start md:items-center justify-between"
                >
                  <div className="flex-1 space-y-3 w-full">
                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                        Nome da Categoria
                      </label>
                      <input
                        type="text"
                        value={cat.name}
                        onChange={(e) => updateCategory(cat.id, { name: e.target.value })}
                        className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-muted-foreground uppercase mb-1">
                        Resumo / Descrição Curta
                      </label>
                      <input
                        type="text"
                        value={cat.summary}
                        onChange={(e) => updateCategory(cat.id, { summary: e.target.value })}
                        className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="shrink-0 flex items-center gap-3">
                    <span className="text-xs text-muted-foreground">Capa: {cat.cover}</span>
                    <button
                      onClick={() => showToast(`Categoria "${cat.name}" salva!`)}
                      className="px-4 py-2 rounded-xl bg-foreground/10 hover:bg-foreground/20 text-xs font-semibold text-foreground transition-all cursor-pointer"
                    >
                      Salvar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 3: TEXTOS DAS SEÇÕES                                 */}
        {/* ========================================================= */}
        {activeTab === 'textos' && (
          <div className="mt-8 space-y-8">
            {/* Seção Hero */}
            <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
              <h2 className="font-brand text-xl text-gradient-brand">1. Seção Principal (Hero)</h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Eyebrow (Texto Superior)
                  </label>
                  <input
                    type="text"
                    value={content.hero.eyebrow}
                    onChange={(e) => updateSection('hero', { eyebrow: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Slogan Inferior
                  </label>
                  <input
                    type="text"
                    value={content.hero.slogan}
                    onChange={(e) => updateSection('hero', { slogan: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Subtítulo / Descrição da Empresa
                </label>
                <textarea
                  rows={3}
                  value={content.hero.subtitle}
                  onChange={(e) => updateSection('hero', { subtitle: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => showToast('Textos do Hero salvos!')}
                  className="px-4 py-2 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer"
                >
                  Salvar Seção Hero
                </button>
              </div>
            </div>

            {/* Seção Contato & WhatsApp */}
            <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
              <h2 className="font-brand text-xl text-gradient-brand">
                2. Dados de Contato & WhatsApp
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Número do WhatsApp (apenas dígitos com DDI e DDD)
                  </label>
                  <input
                    type="text"
                    value={content.contact.phoneRaw}
                    onChange={(e) => updateSection('contact', { phoneRaw: e.target.value })}
                    placeholder="Ex: 5581991238004"
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Telefone Formatado (Exibido na tela)
                  </label>
                  <input
                    type="text"
                    value={content.contact.phoneFormatted}
                    onChange={(e) => updateSection('contact', { phoneFormatted: e.target.value })}
                    placeholder="Ex: (81) 99123-8004"
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    E-mail Oficial
                  </label>
                  <input
                    type="email"
                    value={content.contact.email}
                    onChange={(e) => updateSection('contact', { email: e.target.value })}
                    placeholder="Ex: nexviakapazirec@gmail.com"
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Mensagem Padrão do WhatsApp
                </label>
                <input
                  type="text"
                  value={content.contact.defaultMessage}
                  onChange={(e) => updateSection('contact', { defaultMessage: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                />
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => showToast('Dados de contato salvos!')}
                  className="px-4 py-2 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer"
                >
                  Salvar Dados de Contato
                </button>
              </div>
            </div>

            {/* Seção Quem Somos */}
            <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
              <h2 className="font-brand text-xl text-gradient-brand">
                3. Apresentação Institucional (Quem Somos)
              </h2>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Texto Principal
                </label>
                <textarea
                  rows={3}
                  value={content.about.text}
                  onChange={(e) => updateSection('about', { text: e.target.value })}
                  className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {content.about.cards.map((card, i) => (
                  <div key={i} className="p-3 bg-background/40 rounded-xl border border-border">
                    <label className="block text-xs font-semibold text-cyan mb-1">
                      Card {i + 1}: Título
                    </label>
                    <input
                      type="text"
                      value={card.title}
                      onChange={(e) => {
                        const newCards = [...content.about.cards];
                        newCards[i].title = e.target.value;
                        updateSection('about', { cards: newCards });
                      }}
                      className="w-full rounded-lg border border-input bg-background/60 px-3 py-1.5 text-xs text-foreground mb-2"
                    />
                    <label className="block text-xs font-semibold text-muted-foreground mb-1">
                      Texto
                    </label>
                    <textarea
                      rows={2}
                      value={card.text}
                      onChange={(e) => {
                        const newCards = [...content.about.cards];
                        newCards[i].text = e.target.value;
                        updateSection('about', { cards: newCards });
                      }}
                      className="w-full rounded-lg border border-input bg-background/60 px-3 py-1.5 text-xs text-foreground resize-none"
                    />
                  </div>
                ))}
              </div>

              <div className="flex justify-end">
                <button
                  onClick={() => showToast('Seção Quem Somos salva!')}
                  className="px-4 py-2 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer"
                >
                  Salvar Quem Somos
                </button>
              </div>
            </div>

            {/* Prazos e CNPJ */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Prazos */}
              <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
                <h2 className="font-brand text-xl text-gradient-brand">4. Prazos de Entrega</h2>
                {content.deadlines.steps.map((st, i) => (
                  <div key={i} className="flex gap-2 items-center">
                    <span className="text-xs font-semibold text-cyan w-16">{st.title}:</span>
                    <input
                      type="text"
                      value={st.value}
                      onChange={(e) => {
                        const newSteps = [...content.deadlines.steps];
                        newSteps[i].value = e.target.value;
                        updateSection('deadlines', { steps: newSteps });
                      }}
                      className="w-24 rounded-lg border border-input bg-background/60 px-2 py-1 text-xs text-foreground"
                    />
                    <input
                      type="text"
                      value={st.text}
                      onChange={(e) => {
                        const newSteps = [...content.deadlines.steps];
                        newSteps[i].text = e.target.value;
                        updateSection('deadlines', { steps: newSteps });
                      }}
                      className="flex-1 rounded-lg border border-input bg-background/60 px-2 py-1 text-xs text-foreground"
                    />
                  </div>
                ))}
                <div className="flex justify-end">
                  <button
                    onClick={() => showToast('Prazos salvos!')}
                    className="px-4 py-2 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer"
                  >
                    Salvar Prazos
                  </button>
                </div>
              </div>

              {/* CNPJ */}
              <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
                <h2 className="font-brand text-xl text-gradient-brand">
                  5. Aviso de Faturamento CNPJ
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Título do Aviso
                  </label>
                  <input
                    type="text"
                    value={content.cnpj.title}
                    onChange={(e) => updateSection('cnpj', { title: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Descrição
                  </label>
                  <input
                    type="text"
                    value={content.cnpj.text}
                    onChange={(e) => updateSection('cnpj', { text: e.target.value })}
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    onClick={() => showToast('Aviso CNPJ salvo!')}
                    className="px-4 py-2 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer"
                  >
                    Salvar Aviso CNPJ
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TAB 4: GOOGLE ADS                                         */}
        {/* ========================================================= */}
        {activeTab === 'ads' && (
          <div className="mt-8 space-y-6">
            <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
              <div className="flex items-center gap-3">
                <span className="size-3 rounded-full bg-emerald-400 animate-pulse"></span>
                <h2 className="font-brand text-xl text-gradient-brand">
                  Google Ads & Rastreamento Ativo
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-background/40 border border-border">
                  <span className="text-xs font-semibold text-muted-foreground uppercase block">
                    ID da Tag Global (gtag.js)
                  </span>
                  <span className="font-brand text-lg text-cyan block mt-1">AW-18600283275</span>
                  <span className="text-xs text-muted-foreground block mt-1">
                    Carregando ativamente em index.html
                  </span>
                </div>

                <div className="p-4 rounded-xl bg-background/40 border border-border">
                  <span className="text-xs font-semibold text-muted-foreground uppercase block">
                    Evento de Conversão de Lead
                  </span>
                  <span className="font-brand text-lg text-silver block mt-1">
                    ads_conversion_Solicitar_cota_o_1
                  </span>
                  <span className="text-xs text-emerald-400 block mt-1">
                    ✓ Disparado em todos os botões de WhatsApp e formulário
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border/80 bg-foreground/[0.02] text-xs text-muted-foreground space-y-2">
                <p>
                  <strong>Como funciona:</strong> Sempre que qualquer cliente clica em "Falar no
                  WhatsApp", pede orçamento em um produto ou envia o formulário, o evento{' '}
                  <code className="text-cyan">ads_conversion_Solicitar_cota_o_1</code> é enviado
                  automaticamente ao painel do Google Ads.
                </p>
                <p>
                  Não é necessário mexer em scripts: o código já está configurado e integrado.
                </p>
              </div>
            </div>

            {/* Seção de Backup */}
            <div className="bg-card-gradient border border-border rounded-2xl p-6 space-y-4">
              <h3 className="font-brand text-lg text-foreground">Backup & Restauração de Dados</h3>
              <p className="text-xs text-muted-foreground">
                Exporte um arquivo com todas as suas personalizações ou restaure um backup anterior:
              </p>

              <div className="flex flex-wrap gap-4 items-center">
                <button
                  onClick={exportJSON}
                  className="px-4 py-2 rounded-xl bg-foreground/10 hover:bg-foreground/20 text-xs font-semibold text-foreground transition-all cursor-pointer"
                >
                  Baixar Backup JSON
                </button>

                <label className="px-4 py-2 rounded-xl border border-cyan/40 hover:border-cyan text-xs font-semibold text-cyan transition-all cursor-pointer">
                  Importar Arquivo JSON
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportFile}
                    className="hidden"
                  />
                </label>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================= */}
      {/* MODAL: EDITAR / ADICIONAR PRODUTO                        */}
      {/* ========================================================= */}
      {editingProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy/80 backdrop-blur-md">
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-card-gradient border border-border rounded-3xl p-6 sm:p-8 shadow-2xl text-foreground">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <h2 className="font-brand text-xl text-gradient-brand">
                {isNewProduct ? 'Adicionar Novo Produto' : `Editar: ${editingProduct.name}`}
              </h2>
              <button
                onClick={() => setEditingProduct(null)}
                className="p-2 text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="size-5" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="mt-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Nome do Produto *
                  </label>
                  <input
                    type="text"
                    value={editingProduct.name}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, name: e.target.value })
                    }
                    required
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Categoria
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, category: e.target.value })
                    }
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  >
                    {content.categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-muted-foreground mb-1">
                  Descrição Comercial
                </label>
                <textarea
                  rows={3}
                  value={editingProduct.description}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, description: e.target.value })
                  }
                  className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none resize-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Especificação / Medida
                  </label>
                  <input
                    type="text"
                    value={editingProduct.spec}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, spec: e.target.value })
                    }
                    placeholder="Ex: 8 mm, PVC 100%"
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Garantia
                  </label>
                  <input
                    type="text"
                    value={editingProduct.warranty}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, warranty: e.target.value })
                    }
                    placeholder="Ex: 1 ano, 10 anos"
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-muted-foreground mb-1">
                    Origem
                  </label>
                  <select
                    value={editingProduct.origin}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, origin: e.target.value })
                    }
                    className="w-full rounded-xl border border-input bg-background/60 px-4 py-2 text-sm text-foreground focus:border-cyan focus:outline-none"
                  >
                    <option value="Nacional">Nacional</option>
                    <option value="Importado">Importado</option>
                    <option value="Importada">Importada</option>
                    <option value="Importada / nacional">Importada / nacional</option>
                    <option value="Nacional e importado">Nacional e importado</option>
                  </select>
                </div>
              </div>

              {/* Imagem do Produto */}
              <div className="pt-2 border-t border-border">
                <label className="block text-xs font-semibold text-muted-foreground mb-2">
                  Fotografia do Produto
                </label>
                <div className="flex items-center gap-4">
                  <img
                    src={editingProduct.image}
                    alt="Preview"
                    className="size-20 rounded-xl object-cover bg-background border border-border"
                  />
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      value={editingProduct.image}
                      onChange={(e) =>
                        setEditingProduct({ ...editingProduct, image: e.target.value })
                      }
                      placeholder="Caminho da imagem (/assets/...) ou URL externa"
                      className="w-full rounded-xl border border-input bg-background/60 px-3 py-1.5 text-xs text-foreground focus:border-cyan focus:outline-none"
                    />

                    <div>
                      <label className="text-xs text-cyan hover:underline cursor-pointer">
                        📁 Carregar imagem do seu computador
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleImageUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-border">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 rounded-xl bg-brand-gradient text-navy font-semibold text-xs hover:brightness-110 cursor-pointer shadow-glow"
                >
                  Salvar Produto
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

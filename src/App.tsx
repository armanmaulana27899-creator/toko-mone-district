import { useState } from 'react';
import {
  ArrowRight,
  Check,
  ChevronDown,
  Gift,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Truck,
} from 'lucide-react';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { Header } from './components/Header';
import { MediaFrame } from './components/MediaFrame';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SizeCalculator } from './components/SizeCalculator';
import {
  CATALOG_PRODUCTS,
  CATEGORY_TABS,
  COLORWAYS,
  CONSTRUCTION_SPECS,
  CUSTOMER_REVIEWS,
  FAQ_ITEMS,
  formatRupiah,
  GALLERY_SCENES,
  MATERIAL_PILLARS,
  SIZE_SPECS,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_RAW,
  STORE_WHATSAPP_URL,
  STORYBOARD_BEATS,
  type CatalogCategory,
  type ColorwayId,
  type ItemSizeLabel,
  type ProductVariant,
  type SizeCode,
} from './data/midnightVarsity';

export default function App() {
  const [selectedColorway, setSelectedColorway] = useState<ColorwayId>('midnight-black');
  const [selectedSize, setSelectedSize] = useState<SizeCode>('L');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeSceneIndex, setActiveSceneIndex] = useState<number>(0);
  const [heroImageOverride, setHeroImageOverride] = useState<string | null>(null);
  const [activeBeatId, setActiveBeatId] = useState<string>(STORYBOARD_BEATS[0].id);
  const [activeCategory, setActiveCategory] = useState<CatalogCategory>('semua');
  const [cardSizes, setCardSizes] = useState<Record<string, ItemSizeLabel>>({});
  const [activeConstructionTab, setActiveConstructionTab] = useState<string>(
    CONSTRUCTION_SPECS[0].id
  );
  const [detailModalProduct, setDetailModalProduct] = useState<ProductVariant | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [openDirectlyToCheckout, setOpenDirectlyToCheckout] = useState<boolean>(false);
  const [sizeAppliedNotice, setSizeAppliedNotice] = useState<string>('');

  const activeScene = GALLERY_SCENES[activeSceneIndex];
  const displayedHeroImage = heroImageOverride ?? activeScene.image;
  const displayedHeroAlt = heroImageOverride
    ? `Jaket Midnight Varsity warna ${COLORWAYS[selectedColorway].label}`
    : activeScene.alt;

  const activeSizeSpec = SIZE_SPECS.find((s) => s.size === selectedSize) ?? SIZE_SPECS[1];
  const activeBeat =
    STORYBOARD_BEATS.find((beat) => beat.id === activeBeatId) ?? STORYBOARD_BEATS[0];
  const activeConstructionSpec =
    CONSTRUCTION_SPECS.find((tab) => tab.id === activeConstructionTab) ??
    CONSTRUCTION_SPECS[0];

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleSelectColorway = (colorId: ColorwayId) => {
    setSelectedColorway(colorId);
    setHeroImageOverride(COLORWAYS[colorId].image);
  };

  const handleSelectScene = (index: number) => {
    setActiveSceneIndex(index);
    setHeroImageOverride(null);
  };

  const selectedColorwayData = COLORWAYS[selectedColorway];
  const heroSavings = selectedColorwayData.originalPrice - selectedColorwayData.price;

  const filteredProducts =
    activeCategory === 'semua'
      ? CATALOG_PRODUCTS
      : CATALOG_PRODUCTS.filter((item) => item.category === activeCategory);

  const getCardSize = (product: ProductVariant): ItemSizeLabel => {
    if (product.availableSizes.length === 1) return product.availableSizes[0];
    return cardSizes[product.id] ?? selectedSize;
  };

  const addItemToCart = (
    product: {
      productId: string;
      name: string;
      colorwayId?: ColorwayId;
      colorwayLabel: string;
      size: ItemSizeLabel;
      unitPrice: number;
      originalUnitPrice: number;
      image: string;
    },
    qtyToAdd: number,
    goToCheckout = false
  ) => {
    const key = `${product.productId}__${product.colorwayLabel}__${product.size}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qtyToAdd } : item
        );
      }
      return [
        ...prev,
        {
          key,
          ...product,
          quantity: qtyToAdd,
        },
      ];
    });
    setOpenDirectlyToCheckout(goToCheckout);
    setIsCartOpen(true);
  };

  const handleHeroAddToCart = (goToCheckout = false) => {
    const colorway = COLORWAYS[selectedColorway];
    addItemToCart(
      {
        productId: `midnight-varsity-${selectedColorway}`,
        name: `Midnight Varsity — ${colorway.label}`,
        colorwayId: selectedColorway,
        colorwayLabel: colorway.label,
        size: selectedSize,
        unitPrice: colorway.price,
        originalUnitPrice: colorway.originalPrice,
        image: colorway.image,
      },
      quantity,
      goToCheckout
    );
  };

  const handleCatalogQuickAdd = (product: ProductVariant) => {
    const chosenSize = getCardSize(product);
    addItemToCart(
      {
        productId: product.id,
        name: product.name,
        colorwayId: product.colorwayId,
        colorwayLabel: product.colorwayLabel,
        size: chosenSize,
        unitPrice: product.price,
        originalUnitPrice: product.originalPrice,
        image: product.image,
      },
      1,
      false
    );
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleApplyRecommendedSize = (size: SizeCode) => {
    setSelectedSize(size);
    setSizeAppliedNotice(`Ukuran ${size} diterapkan ke pilihan pesanan.`);
    setTimeout(() => setSizeAppliedNotice(''), 3000);
  };

  return (
    <div id="top" className="min-h-screen bg-[#0D0E12] text-[#F4F4F0]">
      <Header
        cartCount={totalCartCount}
        onOpenCart={() => {
          setOpenDirectlyToCheckout(false);
          setIsCartOpen(true);
        }}
      />

      <main>
        {/* SECTION 1: Split-Screen Campaign Hero & Contiguous Purchase Module */}
        <section
          id="koleksi"
          className="mx-auto max-w-[1200px] px-4 pt-8 pb-16 sm:px-6 lg:px-8 lg:pt-12 lg:pb-20"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            {/* Left Column: Campaign Showcase Gallery */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="relative flex-1 overflow-hidden rounded-xl border border-white/10 bg-[#15171E]">
                <MediaFrame
                  src={displayedHeroImage}
                  alt={displayedHeroAlt}
                  aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[320px] sm:min-h-[420px]"
                  className="border-0 rounded-none"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-6"
                  aria-hidden="false"
                >
                  <p className="text-xs font-medium tracking-wide text-[#F5B700]">
                    {heroImageOverride
                      ? `Varian ${COLORWAYS[selectedColorway].label}`
                      : activeScene.tabLabel}
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold tracking-wide text-[#F4F4F0]">
                    {heroImageOverride
                      ? COLORWAYS[selectedColorway].description
                      : activeScene.headline}
                  </p>
                  <p className="mt-1 max-w-xl text-sm text-zinc-200">
                    {activeScene.caption}
                  </p>
                </div>
              </div>

              {/* 4-Scene Thumbnails Switcher */}
              <div
                className="grid grid-cols-2 gap-2.5 sm:grid-cols-4"
                role="tablist"
                aria-label="Galeri Detail Midnight Varsity"
              >
                {GALLERY_SCENES.map((scene, idx) => {
                  const isCurrent = !heroImageOverride && idx === activeSceneIndex;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => handleSelectScene(idx)}
                      className={`group flex items-center gap-2.5 rounded-lg border p-2 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#F5B700] ${
                        isCurrent
                          ? 'border-[#F5B700] bg-[#191B24] text-[#F4F4F0]'
                          : 'border-white/10 bg-[#15171E] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                      }`}
                    >
                      <img
                        src={scene.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded object-cover"
                      />
                      <span className="truncate text-xs font-medium">{scene.tabLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Contiguous Purchase Module */}
            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#15171E] p-6 sm:p-8 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  Varsity Club <span aria-hidden="true">·</span> Streetwear Unisex{' '}
                  <span aria-hidden="true">·</span> Kloter Siap Kirim
                </p>

                <h1
                  className="mt-3 font-display font-bold tracking-tight text-[#F4F4F0] text-balance"
                  style={{ fontSize: 'clamp(2.5rem, 4vw, 3.6rem)', lineHeight: 0.98 }}
                >
                  Midnight Varsity
                </h1>

                <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-zinc-300">
                  Buat kamu yang pengen tampil rapi tanpa ribet. Bahannya Fleece Cotton 330gsm &amp;
                  Lengan Faux Leather — tebal, unisex, dan anti-angin buat dipakai seharian.
                </p>

                {/* Price Block */}
                <div className="mt-6 flex flex-wrap items-baseline gap-3 border-y border-white/10 py-4">
                  <span className="font-mono text-3xl font-bold tabular-nums text-[#F5B700]">
                    {formatRupiah(selectedColorwayData.price)}
                  </span>
                  <span className="font-mono text-base tabular-nums text-zinc-500 line-through">
                    {formatRupiah(selectedColorwayData.originalPrice)}
                  </span>
                  <span className="text-xs font-medium text-emerald-400">
                    Hemat {formatRupiah(heroSavings)}
                  </span>
                </div>

                {/* Bonus Callout */}
                <div className="mt-4 flex items-center gap-3 rounded-lg border border-white/10 bg-[#0D0E12] px-4 py-3">
                  <Gift className="h-4 w-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
                  <p className="text-xs sm:text-sm text-zinc-200">
                    Bonus langsung: <strong className="font-semibold text-[#F4F4F0]">Gratis Sticker Pack &amp; Box Eksklusif</strong>
                  </p>
                </div>

                {/* Colorway Selector */}
                <div className="mt-6">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-300">Pilih Warna</span>
                    <span className="text-zinc-400">{COLORWAYS[selectedColorway].label}</span>
                  </div>
                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    {(Object.keys(COLORWAYS) as ColorwayId[]).map((colorId) => {
                      const color = COLORWAYS[colorId];
                      const active = selectedColorway === colorId;
                      return (
                        <button
                          key={colorId}
                          type="button"
                          onClick={() => handleSelectColorway(colorId)}
                          className={`flex min-h-[44px] items-center gap-2.5 rounded-lg border px-3.5 py-2.5 text-left text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700] ${
                            active
                              ? 'border-[#F5B700] bg-[#F5B700]/10 text-[#F4F4F0]'
                              : 'border-white/10 bg-[#0D0E12] text-zinc-300 hover:border-white/25'
                          }`}
                        >
                          <span
                            className="flex h-5 w-5 shrink-0 overflow-hidden rounded-full border border-white/25"
                            aria-hidden="true"
                          >
                            <span
                              className="h-full w-1/2"
                              style={{ backgroundColor: color.swatchHex }}
                            />
                            <span
                              className="h-full w-1/2"
                              style={{ backgroundColor: color.sleeveHex }}
                            />
                          </span>
                          <span className="truncate">{color.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Size Selector */}
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-300">
                      Pilih Ukuran Unisex{' '}
                      <span className="text-zinc-500">
                        · Stok {activeSizeSpec.stock} pcs
                      </span>
                    </span>
                    <a
                      href="#ukuran"
                      className="font-medium text-[#F5B700] hover:underline hover:underline-offset-4"
                    >
                      Panduan Ukuran
                    </a>
                  </div>

                  <div className="mt-2.5 grid grid-cols-4 gap-2">
                    {SIZE_SPECS.map((spec) => {
                      const active = selectedSize === spec.size;
                      return (
                        <button
                          key={spec.size}
                          type="button"
                          onClick={() => setSelectedSize(spec.size)}
                          className={`min-h-[44px] rounded-lg border font-mono text-sm font-semibold tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700] ${
                            active
                              ? 'border-[#F5B700] bg-[#F5B700] text-[#0D0E12]'
                              : 'border-white/10 bg-[#0D0E12] text-zinc-200 hover:border-white/30'
                          }`}
                        >
                          {spec.size}
                        </button>
                      );
                    })}
                  </div>
                  <p className="mt-2.5 font-mono text-xs tabular-nums text-zinc-400">
                    Ukuran {activeSizeSpec.size}: Lebar {activeSizeSpec.chestWidthCm} cm × Panjang{' '}
                    {activeSizeSpec.bodyLengthCm} cm · TB {activeSizeSpec.heightRange}
                  </p>
                  {sizeAppliedNotice && (
                    <p className="mt-2 text-xs text-emerald-400" role="status">
                      {sizeAppliedNotice}
                    </p>
                  )}
                </div>
              </div>

              {/* Quantity & Purchase CTAs */}
              <div className="mt-7 space-y-3">
                <div className="flex items-stretch gap-3">
                  <div className="inline-flex items-center rounded-lg border border-white/15 bg-[#0D0E12]">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Kurangi jumlah pembelian"
                      className="flex h-12 w-11 items-center justify-center text-zinc-300 hover:text-white"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-9 text-center font-mono text-sm font-semibold tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                      aria-label="Tambah jumlah pembelian"
                      className="flex h-12 w-11 items-center justify-center text-zinc-300 hover:text-white"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleHeroAddToCart(false)}
                    className="flex flex-1 min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#F5B700] px-5 py-3 text-sm font-bold text-[#0D0E12] whitespace-nowrap transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#ffc61a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Cek Keranjang Kuning</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => handleHeroAddToCart(true)}
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-transparent px-5 py-2.5 text-sm font-semibold text-[#F4F4F0] transition-colors hover:border-white/35 hover:bg-white/[0.04]"
                >
                  <span>Pesan Langsung (COD / QRIS / Transfer)</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Specification Strip below Hero Split */}
          <div className="mt-8 grid grid-cols-2 gap-4 border-y border-white/10 py-6 lg:grid-cols-4 lg:gap-8">
            <div>
              <p className="text-xs text-zinc-400">Bahan Badan</p>
              <p className="mt-1 font-display text-xl font-bold tracking-wide text-[#F4F4F0]">
                Fleece Cotton 330gsm
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Material Lengan</p>
              <p className="mt-1 font-display text-xl font-bold tracking-wide text-[#F4F4F0]">
                Faux Leather Anti-Angin
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Potongan Harian</p>
              <p className="mt-1 font-display text-xl font-bold tracking-wide text-[#F4F4F0]">
                Unisex M – XXL
              </p>
            </div>
            <div>
              <p className="text-xs text-zinc-400">Paket Penjualan</p>
              <p className="mt-1 font-display text-xl font-bold tracking-wide text-[#F5B700]">
                Gratis Box &amp; Sticker Pack
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 2: Material, Konstruksi & Interactive Reel Lookbook */}
        <section
          id="material"
          className="border-t border-white/10 bg-[#121319] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-zinc-400">
                Detail &amp; Konstruksi Material
              </p>
              <h2
                className="mt-2 font-display font-bold tracking-tight text-[#F4F4F0] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Tebal, Unisex, dan Tahan Angin untuk Aktivitas Seharian
              </h2>
            </div>

            {/* 3 Material Pillars separated by clean hairline dividers */}
            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-white/10 pt-8 md:grid-cols-3">
              {MATERIAL_PILLARS.map((pillar) => (
                <div key={pillar.index} className="space-y-2.5">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#F5B700]">
                      {pillar.index}
                    </span>
                    <span className="font-mono text-xs tabular-nums text-zinc-400">
                      {pillar.metric}
                    </span>
                  </div>
                  <h3 className="font-display text-2xl font-bold tracking-wide text-[#F4F4F0]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-zinc-400">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Detailed Technical Spec Tabs (Lapisan, Saku, Hardware, Perawatan) */}
            <div className="mt-12 rounded-xl border border-white/10 bg-[#15171E] p-6 sm:p-8">
              <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 lg:flex-row lg:items-center">
                <div>
                  <h3 className="font-display text-2xl font-bold tracking-wide text-[#F4F4F0]">
                    Spesifikasi Teknis &amp; Perawatan Jaket
                  </h3>
                  <p className="mt-1 text-xs sm:text-sm text-zinc-400">
                    Rincian lapisan kain, kerapatan jahitan, dan panduan perawatan harian.
                  </p>
                </div>
                <div
                  role="tablist"
                  aria-label="Detail konstruksi Midnight Varsity"
                  className="flex flex-wrap gap-1.5 rounded-lg border border-white/10 bg-[#0D0E12] p-1"
                >
                  {CONSTRUCTION_SPECS.map((tab) => {
                    const active = tab.id === activeConstructionTab;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setActiveConstructionTab(tab.id)}
                        className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                          active
                            ? 'bg-[#F5B700] text-[#0D0E12]'
                            : 'text-zinc-300 hover:text-white'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                <p className="text-sm leading-relaxed text-zinc-300 lg:col-span-5">
                  {activeConstructionSpec.summary}
                </p>
                <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                  {activeConstructionSpec.specs.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-lg border border-white/10 bg-[#0D0E12] px-4 py-3"
                    >
                      <dt className="text-xs text-zinc-400">{item.label}</dt>
                      <dd className="mt-1 font-mono text-xs sm:text-sm font-medium tabular-nums text-[#F4F4F0]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Interactive Campaign Lookbook Storyboard */}
            <div className="mt-14 grid grid-cols-1 gap-8 rounded-xl border border-white/10 bg-[#0D0E12] p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <MediaFrame
                  src={activeBeat.image}
                  alt={activeBeat.alt}
                  aspectClass="aspect-[4/3]"
                  className="rounded-lg"
                />
              </div>

              <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                <div>
                  <p className="text-xs font-medium text-zinc-400">
                    Bedah Detail Lookbook
                  </p>
                  <div
                    className="mt-3 flex flex-wrap gap-2"
                    role="tablist"
                    aria-label="Tahapan Detail Midnight Varsity"
                  >
                    {STORYBOARD_BEATS.map((beat) => {
                      const active = beat.id === activeBeat.id;
                      return (
                        <button
                          key={beat.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveBeatId(beat.id)}
                          className={`min-h-[38px] rounded-md border px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-colors ${
                            active
                              ? 'border-[#F5B700] bg-[#F5B700] text-[#0D0E12]'
                              : 'border-white/10 bg-[#15171E] text-zinc-300 hover:border-white/30'
                          }`}
                        >
                          {beat.timeframe}
                        </button>
                      );
                    })}
                  </div>

                  <h3 className="mt-5 font-display text-2xl sm:text-3xl font-bold tracking-wide text-[#F4F4F0] text-balance">
                    {activeBeat.onScreenText}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-zinc-300">
                    {activeBeat.voiceOver}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <p className="text-xs text-zinc-400">
                    {activeBeat.title} <span aria-hidden="true">·</span> Ready Stock
                  </p>
                  <button
                    type="button"
                    onClick={() => handleHeroAddToCart(false)}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#F5B700] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D0E12] whitespace-nowrap hover:bg-[#ffc61a]"
                  >
                    <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Amankan Harga Rp179.000</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Katalog Lengkap & Panduan Ukuran */}
        <section
          id="ukuran"
          className="border-t border-white/10 bg-[#0D0E12] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
              <div>
                <p className="text-xs font-medium text-zinc-400">
                  Katalog Lengkap Varsity Club <span aria-hidden="true">·</span>{' '}
                  <span className="font-mono tabular-nums">{filteredProducts.length} produk</span>
                </p>
                <h2
                  className="mt-2 font-display font-bold tracking-tight text-[#F4F4F0]"
                  style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.05 }}
                >
                  Koleksi Jaket, Hoodie, Cargo &amp; Paket Lengkap
                </h2>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div
                role="tablist"
                aria-label="Filter kategori barang"
                className="flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#15171E] p-1"
              >
                {CATEGORY_TABS.map((tab) => {
                  const isActive = activeCategory === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategory(tab.id)}
                      className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#F5B700] ${
                        isActive
                          ? 'bg-[#F5B700] text-[#0D0E12]'
                          : 'text-zinc-300 hover:bg-white/[0.04] hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Uniform Product Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => {
                const chosenSize = getCardSize(product);
                return (
                  <article
                    key={product.id}
                    className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#15171E] transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5"
                  >
                    <button
                      type="button"
                      onClick={() => setDetailModalProduct(product)}
                      className="block w-full text-left focus-visible:outline-2 focus-visible:outline-[#F5B700]"
                      aria-label={`Lihat detail ${product.name}`}
                    >
                      <MediaFrame
                        src={product.image}
                        alt={product.alt}
                        aspectClass="aspect-[4/3]"
                        className="border-0 rounded-none"
                        loading="lazy"
                      />
                    </button>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-medium text-zinc-400">
                          {product.categoryLabel}
                        </p>
                        <button
                          type="button"
                          onClick={() => setDetailModalProduct(product)}
                          className="mt-1.5 block text-left text-base font-semibold text-[#F4F4F0] hover:text-[#F5B700] transition-colors"
                        >
                          {product.name}
                        </button>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {product.subtitle}
                        </p>

                        {/* Per-Card Size Selector */}
                        <div className="mt-4 flex flex-wrap items-center gap-1.5">
                          {product.availableSizes.map((sizeOption) => {
                            const active = chosenSize === sizeOption;
                            return (
                              <button
                                key={sizeOption}
                                type="button"
                                onClick={() =>
                                  setCardSizes((prev) => ({
                                    ...prev,
                                    [product.id]: sizeOption,
                                  }))
                                }
                                className={`min-h-[32px] rounded-md border px-2.5 py-1 font-mono text-xs font-medium tabular-nums whitespace-nowrap transition-colors ${
                                  active
                                    ? 'border-[#F5B700] bg-[#F5B700]/15 text-[#F5B700]'
                                    : 'border-white/10 bg-[#0D0E12] text-zinc-400 hover:border-white/25 hover:text-zinc-200'
                                }`}
                              >
                                {sizeOption}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-4">
                        <div>
                          <p className="font-mono text-base font-bold tabular-nums text-[#F5B700]">
                            {formatRupiah(product.price)}
                          </p>
                          <p className="font-mono text-xs tabular-nums text-zinc-500 line-through">
                            {formatRupiah(product.originalPrice)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => setDetailModalProduct(product)}
                            className="min-h-[40px] rounded-lg border border-white/15 px-3 py-2 text-xs font-medium text-zinc-200 whitespace-nowrap transition-colors hover:border-white/35 hover:text-white"
                          >
                            Detail
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCatalogQuickAdd(product)}
                            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#F5B700] px-3.5 py-2 text-xs font-bold text-[#0D0E12] whitespace-nowrap shrink-0 transition-colors hover:bg-[#ffc61a]"
                          >
                            <Plus className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>Tambah ({chosenSize})</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Sizing Table & Calculator */}
            <div className="mt-14">
              <SizeCalculator
                selectedSize={selectedSize}
                onSelectSize={handleApplyRecommendedSize}
              />
            </div>
          </div>
        </section>

        {/* SECTION 4: Ulasan Pembeli & Ketentuan COD */}
        <section
          id="ulasan"
          className="border-t border-white/10 bg-[#121319] py-16 lg:py-20"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-medium text-zinc-400">
                Ulasan Pembeli Terverifikasi
              </p>
              <h2
                className="mt-2 font-display font-bold tracking-tight text-[#F4F4F0] text-balance"
                style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)', lineHeight: 1.05 }}
              >
                Dipakai Harian dari Kampus sampai Riding Malam
              </h2>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#15171E] p-6"
                >
                  <p className="text-sm leading-relaxed text-zinc-200">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                  <div className="mt-6 border-t border-white/10 pt-4">
                    <p className="text-sm font-semibold text-[#F4F4F0]">
                      {review.name}{' '}
                      <span className="font-normal text-zinc-400">· {review.city}</span>
                    </p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-zinc-400">
                      {review.profile} · {review.variantBought}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Pertanyaan Umum (FAQ) */}
            <div className="mt-12 rounded-xl border border-white/10 bg-[#15171E] p-6 sm:p-8">
              <h3 className="font-display text-2xl font-bold tracking-wide text-[#F4F4F0]">
                Pertanyaan yang Sering Diajukan
              </h3>
              <div className="mt-5 divide-y divide-white/10 border-t border-white/10">
                {FAQ_ITEMS.map((faq) => {
                  const isOpen = openFaqId === faq.id;
                  return (
                    <div key={faq.id} className="py-4">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                        className="flex w-full items-center justify-between gap-4 text-left text-sm sm:text-base font-semibold text-[#F4F4F0] hover:text-[#F5B700]"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-150 ${
                            isOpen ? 'rotate-180 text-[#F5B700]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      {isOpen && (
                        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-zinc-400">
                          {faq.answer}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment, Guarantee & Contact Bar */}
            <div className="mt-10 grid grid-cols-1 gap-6 rounded-xl border border-white/10 bg-[#0D0E12] p-6 sm:grid-cols-2 lg:grid-cols-4">
              <div className="flex items-start gap-3">
                <Truck className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F0]">
                    Bisa COD Seluruh Indonesia
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Bayar di tempat saat paket tiba, atau gunakan QRIS &amp; Transfer Bank tanpa
                    biaya admin tambahan.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Gift className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F0]">
                    Gratis Box Eksklusif &amp; Stiker
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Pengemasan aman menggunakan hardbox Varsity Club plus bonus sticker pack vinil
                    di dalam setiap pesanan.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B700]"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F0]">
                    Garansi Tukar Ukuran 7 Hari
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Ukuran kurang pas? Ajukan penukaran ukuran dalam 7 hari selama tag dan box
                    eksklusif masih lengkap.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#F4F4F0]">
                    Kontak &amp; WhatsApp Toko
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                    Tanya stok atau konfirmasi pesanan langsung ke admin resmi:
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs">
                    <a
                      href={STORE_WHATSAPP_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono font-semibold tabular-nums text-[#F5B700] hover:underline"
                    >
                      {STORE_PHONE_RAW}
                    </a>
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                    <a
                      href={`tel:${STORE_PHONE_RAW}`}
                      className="text-zinc-300 hover:text-white hover:underline"
                    >
                      Telepon
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Clean Footer */}
      <footer className="border-t border-white/10 bg-[#0D0E12] py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-[#F4F4F0]">
              Varsity Club
            </p>
            <p className="mt-1 text-xs text-zinc-400">
              &copy; 2026 Varsity Club Indonesia · WhatsApp / Telp:{' '}
              <a
                href={STORE_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-zinc-200 hover:text-[#F5B700]"
              >
                {STORE_PHONE_DISPLAY}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs text-zinc-400">
            <a href="#koleksi" className="hover:text-[#F4F4F0]">
              Koleksi
            </a>
            <a href="#material" className="hover:text-[#F4F4F0]">
              Material
            </a>
            <a href="#ukuran" className="hover:text-[#F4F4F0]">
              Panduan Ukuran
            </a>
            <a
              href={STORE_WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-zinc-200 hover:text-[#F5B700]"
            >
              WA {STORE_PHONE_RAW}
            </a>
            <button
              type="button"
              onClick={() => {
                setOpenDirectlyToCheckout(false);
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-[#F5B700] hover:underline hover:underline-offset-4"
            >
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Buka Keranjang ({totalCartCount})</span>
            </button>
          </div>
        </div>
      </footer>

      <CartDrawer
        isOpen={isCartOpen}
        startInCheckout={openDirectlyToCheckout}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <ProductDetailModal
        product={detailModalProduct}
        initialSize={selectedSize}
        onClose={() => setDetailModalProduct(null)}
        onAddToCart={(product, chosenSize) =>
          addItemToCart(
            {
              productId: product.id,
              name: product.name,
              colorwayId: product.colorwayId,
              colorwayLabel: product.colorwayLabel,
              size: chosenSize,
              unitPrice: product.price,
              originalUnitPrice: product.originalPrice,
              image: product.image,
            },
            1,
            false
          )
        }
      />
    </div>
  );
}

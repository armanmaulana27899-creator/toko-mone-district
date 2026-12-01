import { useEffect, useState } from 'react';
import { Check, MessageCircle, Package, Plus, ShieldCheck, X } from 'lucide-react';
import { MediaFrame } from './MediaFrame';
import {
  formatRupiah,
  SIZE_SPECS,
  STORE_PHONE_DISPLAY,
  STORE_WHATSAPP_URL,
  type ItemSizeLabel,
  type ProductVariant,
} from '../data/midnightVarsity';

interface ProductDetailModalProps {
  product: ProductVariant | null;
  initialSize: ItemSizeLabel;
  onClose: () => void;
  onAddToCart: (product: ProductVariant, size: ItemSizeLabel) => void;
}

export function ProductDetailModal({
  product,
  initialSize,
  onClose,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedSize, setSelectedSize] = useState<ItemSizeLabel>(initialSize);

  useEffect(() => {
    if (!product) return;
    if (product.availableSizes.includes(initialSize)) {
      setSelectedSize(initialSize);
    } else {
      setSelectedSize(product.availableSizes[0]);
    }
  }, [product, initialSize]);

  useEffect(() => {
    if (!product) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [product, onClose]);

  if (!product) return null;

  const sizeSpec = SIZE_SPECS.find((s) => s.size === selectedSize);
  const savings = product.originalPrice - product.price;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`Detail produk ${product.name}`}
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-xs"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="relative z-10 max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-white/10 bg-[#12141B] text-[#F4F4F0] shadow-2xl">
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-white/10 bg-[#12141B]/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="text-xs text-zinc-400">{product.categoryLabel}</p>
            <h2 className="truncate font-display text-2xl font-bold tracking-wide text-[#F4F4F0]">
              {product.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail produk"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 text-zinc-300 hover:border-white/30 hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-8 p-6 lg:grid-cols-12">
          {/* Left Column: Image + Packaging Info */}
          <div className="space-y-4 lg:col-span-5">
            <MediaFrame
              src={product.image}
              alt={product.alt}
              aspectClass="aspect-[4/3]"
              className="rounded-xl"
            />

            <div className="rounded-xl border border-white/10 bg-[#15171E] p-4 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#F5B700]">
                <Package className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Isi Dalam Paket</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-300">
                {product.details.packageIncludes}
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#15171E] p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-zinc-200">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <span>Panduan Perawatan</span>
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">{product.details.care}</p>
            </div>
          </div>

          {/* Right Column: Complete Technical Specs & Add to Cart */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-7">
            <div className="space-y-5">
              <div className="flex flex-wrap items-baseline gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-3xl font-bold tabular-nums text-[#F5B700]">
                  {formatRupiah(product.price)}
                </span>
                <span className="font-mono text-base tabular-nums text-zinc-500 line-through">
                  {formatRupiah(product.originalPrice)}
                </span>
                <span className="text-xs font-medium text-emerald-400">
                  Hemat {formatRupiah(savings)}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 rounded-xl border border-white/10 bg-[#15171E] p-4 text-xs sm:grid-cols-2">
                <div>
                  <span className="block text-zinc-400">Komposisi Material</span>
                  <span className="mt-1 block font-medium text-[#F4F4F0]">
                    {product.details.material}
                  </span>
                </div>
                <div>
                  <span className="block text-zinc-400">Bobot / Ketebalan</span>
                  <span className="mt-1 block font-mono font-medium tabular-nums text-[#F4F4F0]">
                    {product.details.weight}
                  </span>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-semibold tracking-wide text-zinc-300">
                  Keunggulan Konstruksi
                </h3>
                <ul className="mt-2.5 space-y-2 text-sm text-zinc-300">
                  {product.details.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#F5B700]"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size Picker Inside Modal */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-zinc-300">
                    Pilih Ukuran{' '}
                    {sizeSpec && (
                      <span className="text-zinc-400">
                        · Stok {sizeSpec.stock} pcs
                      </span>
                    )}
                  </span>
                  {sizeSpec && (
                    <span className="font-mono tabular-nums text-[#F5B700]">
                      Lebar {sizeSpec.chestWidthCm} cm × Panjang {sizeSpec.bodyLengthCm} cm
                    </span>
                  )}
                </div>

                <div className="mt-2.5 flex flex-wrap gap-2">
                  {product.availableSizes.map((sizeOpt) => {
                    const active = selectedSize === sizeOpt;
                    return (
                      <button
                        key={sizeOpt}
                        type="button"
                        onClick={() => setSelectedSize(sizeOpt)}
                        className={`min-h-[42px] min-w-[64px] rounded-lg border px-4 py-2 font-mono text-sm font-semibold tabular-nums transition-colors ${
                          active
                            ? 'border-[#F5B700] bg-[#F5B700] text-[#0D0E12]'
                            : 'border-white/10 bg-[#0D0E12] text-zinc-200 hover:border-white/30'
                        }`}
                      >
                        {sizeOpt}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="space-y-2.5 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, selectedSize);
                  onClose();
                }}
                className="flex w-full min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F5B700] px-5 py-3 text-sm font-bold text-[#0D0E12] transition-colors hover:bg-[#ffc61a]"
              >
                <Plus className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  Tambah ke Keranjang Kuning ({selectedSize}) · {formatRupiah(product.price)}
                </span>
              </button>

              <a
                href={`${STORE_WHATSAPP_URL}?text=${encodeURIComponent(
                  `Halo Admin Varsity Club, saya mau tanya detail ${product.name} ukuran ${selectedSize}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-2.5 text-xs sm:text-sm font-medium text-zinc-200 transition-colors hover:border-white/35 hover:text-white"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[#F5B700]" aria-hidden="true" />
                <span>Tanya Admin via WhatsApp ({STORE_PHONE_DISPLAY})</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

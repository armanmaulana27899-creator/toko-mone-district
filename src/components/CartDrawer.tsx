import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Gift,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  formatRupiah,
  IMAGES,
  STORE_PHONE_DISPLAY,
  STORE_PHONE_RAW,
  STORE_WHATSAPP_URL,
  type ColorwayId,
  type ItemSizeLabel,
} from '../data/midnightVarsity';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  colorwayId?: ColorwayId;
  colorwayLabel: string;
  size: ItemSizeLabel;
  unitPrice: number;
  originalUnitPrice: number;
  quantity: number;
  image: string;
}

export type PaymentMethod = 'cod' | 'qris' | 'transfer';

interface ConfirmedOrder {
  orderNumber: string;
  customerName: string;
  whatsapp: string;
  address: string;
  postalCode: string;
  paymentMethod: PaymentMethod;
  totalAmount: number;
  totalItems: number;
  itemsSummary: string;
}

interface CartDrawerProps {
  isOpen: boolean;
  startInCheckout?: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cod: 'COD (Bayar di Tempat)',
  qris: 'QRIS Instan',
  transfer: 'Transfer Bank (BCA / Mandiri)',
};

export function CartDrawer({
  isOpen,
  startInCheckout = false,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [customerName, setCustomerName] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');
  const [formError, setFormError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedOrder | null>(null);

  useEffect(() => {
    if (isOpen) {
      if (confirmedOrder) {
        setStep('confirmed');
      } else if (startInCheckout && items.length > 0) {
        setStep('checkout');
      } else {
        setStep('cart');
      }
      setFormError('');
    }
  }, [isOpen, startInCheckout, items.length, confirmedOrder]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const normalTotal = items.reduce(
    (sum, item) => sum + item.originalUnitPrice * item.quantity,
    0
  );
  const totalSavings = Math.max(0, normalTotal - subtotal);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = customerName.trim();
    const trimmedWa = whatsapp.trim();
    const trimmedAddr = address.trim();
    const trimmedZip = postalCode.trim();

    if (!trimmedName || trimmedName.length < 2) {
      setFormError('Mohon isi nama lengkap penerima.');
      return;
    }
    if (!/^(\+62|62|0)8[0-9]{7,12}$/.test(trimmedWa.replace(/[\s-]/g, ''))) {
      setFormError('Masukkan nomor WhatsApp Indonesia yang valid (contoh: 081234567890).');
      return;
    }
    if (!trimmedAddr || trimmedAddr.length < 10) {
      setFormError('Mohon lengkapi alamat pengiriman beserta kecamatan/kota.');
      return;
    }
    if (!/^\d{5}$/.test(trimmedZip)) {
      setFormError('Kode pos harus terdiri dari 5 digit angka.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const itemsSummary = items
      .map(
        (item) =>
          `- ${item.name} (${item.colorwayLabel}, ${item.size}) x${item.quantity} = ${formatRupiah(
            item.unitPrice * item.quantity
          )}`
      )
      .join('\n');

    setConfirmedOrder({
      orderNumber: `VC-${randomCode}`,
      customerName: trimmedName,
      whatsapp: trimmedWa,
      address: trimmedAddr,
      postalCode: trimmedZip,
      paymentMethod,
      totalAmount: subtotal,
      totalItems,
      itemsSummary,
    });
    setFormError('');
    setStep('confirmed');
    onClearCart();
  };

  const handleStartNewOrder = () => {
    setConfirmedOrder(null);
    setStep('cart');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Keranjang Kuning Varsity Club"
    >
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside className="relative z-10 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-[#12141B] text-[#F4F4F0] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="h-5 w-5 text-[#F5B700]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-bold tracking-wide">
              {step === 'cart' && 'Keranjang Kuning'}
              {step === 'checkout' && 'Konfirmasi Pengiriman'}
              {step === 'confirmed' && 'Pesanan Dikonfirmasi'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup keranjang"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-zinc-300 transition-colors hover:border-white/25 hover:text-white focus-visible:outline-2 focus-visible:outline-[#F5B700]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="space-y-6 py-4">
              <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-sm font-semibold text-emerald-300">
                      Pesanan #{confirmedOrder.orderNumber} Dikonfirmasi
                    </p>
                    <p className="mt-1 text-sm text-zinc-200">
                      Menyiapkan Box Eksklusif &amp; Sticker Pack untuk pengiriman ke{' '}
                      {confirmedOrder.customerName}.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 rounded-xl border border-white/10 bg-[#181A22] p-5 text-sm">
                <h3 className="font-semibold text-[#F4F4F0]">Ringkasan Resi</h3>
                <div className="flex justify-between gap-4 border-t border-white/10 pt-3">
                  <span className="text-zinc-400">Nomor Pesanan</span>
                  <span className="font-mono font-medium tabular-nums text-[#F4F4F0]">
                    #{confirmedOrder.orderNumber}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Jumlah Jaket</span>
                  <span className="font-mono tabular-nums text-[#F4F4F0]">
                    {confirmedOrder.totalItems} pcs
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Bonus Termasuk</span>
                  <span className="text-[#F5B700]">Sticker Pack &amp; Box Eksklusif</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">Metode Bayar</span>
                  <span className="text-[#F4F4F0]">
                    {PAYMENT_LABELS[confirmedOrder.paymentMethod]}
                  </span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-zinc-400">WhatsApp</span>
                  <span className="font-mono tabular-nums text-[#F4F4F0]">
                    {confirmedOrder.whatsapp}
                  </span>
                </div>
                <div className="border-t border-white/10 pt-3">
                  <span className="block text-xs text-zinc-400">Alamat Pengiriman</span>
                  <p className="mt-1 text-zinc-200">
                    {confirmedOrder.address} ({confirmedOrder.postalCode})
                  </p>
                </div>
                <div className="flex justify-between gap-4 border-t border-white/10 pt-3 text-base font-bold">
                  <span>Total Tagihan</span>
                  <span className="font-mono tabular-nums text-[#F5B700]">
                    {formatRupiah(confirmedOrder.totalAmount)}
                  </span>
                </div>
              </div>

              <div className="space-y-2.5">
                <a
                  href={`${STORE_WHATSAPP_URL}?text=${encodeURIComponent(
                    `Halo Admin Varsity Club (${STORE_PHONE_RAW}), saya konfirmasi pesanan #${confirmedOrder.orderNumber}:\n\n${confirmedOrder.itemsSummary}\n+ Bonus: Sticker Pack & Box Eksklusif (Gratis)\n\nTotal: ${formatRupiah(
                      confirmedOrder.totalAmount
                    )}\nMetode: ${PAYMENT_LABELS[confirmedOrder.paymentMethod]}\nNama: ${
                      confirmedOrder.customerName
                    }\nAlamat: ${confirmedOrder.address} (${confirmedOrder.postalCode})\nWA Pembeli: ${
                      confirmedOrder.whatsapp
                    }`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#F5B700] px-5 py-3 text-sm font-semibold text-[#0D0E12] transition-colors hover:bg-[#ffc61a]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kirim ke WhatsApp Toko ({STORE_PHONE_DISPLAY})</span>
                </a>

                <button
                  type="button"
                  onClick={handleStartNewOrder}
                  className="w-full min-h-[42px] rounded-lg border border-white/15 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:border-white/30 hover:text-white"
                >
                  Kembali ke Halaman Utama
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <ShoppingBag className="h-10 w-10 text-zinc-600" aria-hidden="true" />
              <p className="mt-4 font-display text-2xl font-bold text-[#F4F4F0]">
                Keranjang Masih Kosong
              </p>
              <p className="mt-2 max-w-xs text-sm text-zinc-400">
                Pilih warna dan ukuran Midnight Varsity untuk mengamankan harga promo Rp179.000
                plus bonus box eksklusif.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-6 min-h-[42px] rounded-lg bg-[#F5B700] px-5 py-2.5 text-sm font-semibold text-[#0D0E12] hover:bg-[#ffc61a]"
              >
                Pilih Ukuran Sekarang
              </button>
            </div>
          ) : step === 'cart' ? (
            <div className="space-y-4">
              {items.map((item) => (
                <div
                  key={item.key}
                  className="flex gap-4 rounded-xl border border-white/10 bg-[#181A22] p-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-20 w-20 shrink-0 rounded-lg object-cover border border-white/10"
                  />
                  <div className="flex min-w-0 flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#F4F4F0]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-400">
                          {item.colorwayLabel} · Ukuran {item.size}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`Hapus ${item.name}`}
                        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-zinc-400 hover:bg-white/10 hover:text-red-400"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="inline-flex items-center rounded-lg border border-white/10 bg-[#0D0E12]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, -1)}
                          aria-label="Kurangi jumlah"
                          className="flex h-9 w-9 items-center justify-center text-zinc-300 hover:text-white"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="w-8 text-center font-mono text-xs font-semibold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.key, 1)}
                          aria-label="Tambah jumlah"
                          className="flex h-9 w-9 items-center justify-center text-zinc-300 hover:text-white"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="text-right">
                        <p className="font-mono text-sm font-semibold tabular-nums text-[#F4F4F0]">
                          {formatRupiah(item.unitPrice * item.quantity)}
                        </p>
                        <p className="font-mono text-xs tabular-nums text-zinc-500 line-through">
                          {formatRupiah(item.originalUnitPrice * item.quantity)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Bonus Line Item */}
              <div className="flex items-center gap-3.5 rounded-xl border border-[#F5B700]/30 bg-[#F5B700]/10 p-3.5">
                <img
                  src={IMAGES.packagingBox}
                  alt="Bonus Sticker Pack dan Box Eksklusif"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 shrink-0 rounded-lg object-cover border border-white/10"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#F5B700]">
                    <Gift className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Bonus Promo Termasuk</span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#F4F4F0]">
                    Sticker Pack &amp; Box Eksklusif
                  </p>
                </div>
                <span className="font-mono text-xs font-bold tabular-nums text-[#F5B700]">
                  Rp0
                </span>
              </div>
            </div>
          ) : (
            <form id="checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-200"
                >
                  {formError}
                </div>
              )}

              <div>
                <label htmlFor="co-name" className="block text-xs font-medium text-zinc-300">
                  Nama Lengkap Penerima
                </label>
                <input
                  id="co-name"
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2 text-sm text-[#F4F4F0] placeholder:text-zinc-500 focus:border-[#F5B700] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-wa" className="block text-xs font-medium text-zinc-300">
                  Nomor WhatsApp Aktif
                </label>
                <input
                  id="co-wa"
                  type="tel"
                  required
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="081234567890"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2 font-mono text-sm text-[#F4F4F0] placeholder:text-zinc-500 focus:border-[#F5B700] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-addr" className="block text-xs font-medium text-zinc-300">
                  Alamat Lengkap (Jalan, No. Rumah, Kecamatan, Kota)
                </label>
                <textarea
                  id="co-addr"
                  rows={3}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="Jl. Kemang Raya No. 18, Mampang Prapatan, Jakarta Selatan"
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2.5 text-sm text-[#F4F4F0] placeholder:text-zinc-500 focus:border-[#F5B700] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="co-zip" className="block text-xs font-medium text-zinc-300">
                  Kode Pos
                </label>
                <input
                  id="co-zip"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="12730"
                  className="mt-1.5 w-full min-h-[42px] rounded-lg border border-white/15 bg-[#0D0E12] px-3.5 py-2 font-mono text-sm text-[#F4F4F0] placeholder:text-zinc-500 focus:border-[#F5B700] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-medium text-zinc-300">
                  Metode Pembayaran
                </span>
                <div className="mt-2 space-y-2">
                  {(['cod', 'qris', 'transfer'] as PaymentMethod[]).map((method) => (
                    <label
                      key={method}
                      className={`flex cursor-pointer items-center justify-between rounded-lg border px-3.5 py-3 text-sm transition-colors ${
                        paymentMethod === method
                          ? 'border-[#F5B700] bg-[#F5B700]/10 text-[#F4F4F0]'
                          : 'border-white/10 bg-[#0D0E12] text-zinc-300 hover:border-white/25'
                      }`}
                    >
                      <span className="font-medium">{PAYMENT_LABELS[method]}</span>
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={method}
                        checked={paymentMethod === method}
                        onChange={() => setPaymentMethod(method)}
                        className="h-4 w-4 accent-[#F5B700]"
                      />
                    </label>
                  ))}
                </div>
              </div>
              <div className="rounded-lg border border-white/10 bg-[#0D0E12] px-3.5 py-3 text-xs text-zinc-400">
                Butuh bantuan ukuran atau konfirmasi resi? Hubungi WhatsApp Admin:{' '}
                <a
                  href={STORE_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono font-medium text-[#F5B700] hover:underline"
                >
                  {STORE_PHONE_RAW}
                </a>
              </div>
            </form>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="border-t border-white/10 bg-[#15171E] px-6 py-5">
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Total Hemat Promo</span>
                <span className="font-mono tabular-nums text-emerald-400">
                  -{formatRupiah(totalSavings)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Sticker Pack &amp; Box Eksklusif</span>
                <span className="font-mono tabular-nums text-[#F5B700]">Gratis</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-2.5 text-base font-bold text-[#F4F4F0]">
                <span>Total Bayar ({totalItems} item)</span>
                <span className="font-mono tabular-nums text-[#F5B700]">
                  {formatRupiah(subtotal)}
                </span>
              </div>
            </div>

            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 w-full min-h-[44px] rounded-lg bg-[#F5B700] px-5 py-3 text-sm font-semibold text-[#0D0E12] transition-colors hover:bg-[#ffc61a]"
              >
                Lanjut ke Pengiriman &amp; COD
              </button>
            ) : (
              <div className="mt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="min-h-[44px] rounded-lg border border-white/15 px-4 py-3 text-sm font-medium text-zinc-200 hover:border-white/30"
                >
                  Kembali
                </button>
                <button
                  type="submit"
                  form="checkout-form"
                  className="flex-1 min-h-[44px] rounded-lg bg-[#F5B700] px-5 py-3 text-sm font-semibold text-[#0D0E12] transition-colors hover:bg-[#ffc61a]"
                >
                  Buat Pesanan Sekarang
                </button>
              </div>
            )}
          </div>
        )}
      </aside>
    </div>
  );
}

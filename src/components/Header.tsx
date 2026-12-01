import { ShoppingBag } from 'lucide-react';

interface HeaderProps {
  cartCount: number;
  onOpenCart: () => void;
}

export function Header({ cartCount, onOpenCart }: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0D0E12]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-display text-2xl font-bold tracking-tight text-[#F4F4F0] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
        >
          Varsity Club
        </a>

        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-zinc-300"
        >
          <a
            href="#koleksi"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F4F4F0] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
          >
            Koleksi
          </a>
          <a
            href="#material"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F4F4F0] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
          >
            Material
          </a>
          <a
            href="#ukuran"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F4F4F0] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
          >
            Ukuran
          </a>
          <a
            href="#ulasan"
            className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#F4F4F0] hover:underline hover:underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B700]"
          >
            Ulasan
          </a>
        </nav>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#F5B700] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D0E12] whitespace-nowrap shrink-0 transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-[#ffc61a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Keranjang</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>
        </div>
      </div>
    </header>
  );
}

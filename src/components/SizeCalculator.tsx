import { useMemo, useState } from 'react';
import { Check, Ruler } from 'lucide-react';
import { SIZE_SPECS, type SizeCode } from '../data/midnightVarsity';

interface SizeCalculatorProps {
  selectedSize: SizeCode;
  onSelectSize: (size: SizeCode) => void;
}

export function SizeCalculator({ selectedSize, onSelectSize }: SizeCalculatorProps) {
  const [heightCm, setHeightCm] = useState<number>(170);
  const [weightKg, setWeightKg] = useState<number>(64);
  const [fitPreference, setFitPreference] = useState<'regular' | 'oversized'>('regular');

  const recommendedSize = useMemo<SizeCode>(() => {
    const score = (heightCm - 150) * 0.55 + (weightKg - 45) * 0.8 + (fitPreference === 'oversized' ? 8 : 0);
    if (score < 16) return 'M';
    if (score < 28) return 'L';
    if (score < 40) return 'XL';
    return 'XXL';
  }, [heightCm, weightKg, fitPreference]);

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
      {/* Left: Tabular Size Chart */}
      <div className="lg:col-span-7 overflow-x-auto rounded-xl border border-white/10 bg-[#15171E]">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Ruler className="h-4 w-4 text-[#F5B700]" aria-hidden="true" />
            <h3 className="font-display text-xl font-bold tracking-wide text-[#F4F4F0]">
              Tabel Ukuran Unisex (cm)
            </h3>
          </div>
          <span className="text-xs text-zinc-400">Toleransi jahit 1–2 cm</span>
        </div>

        <table className="w-full min-w-[520px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-white/10 text-xs text-zinc-400">
              <th scope="col" className="px-5 py-3.5 font-medium">
                Ukuran
              </th>
              <th scope="col" className="px-4 py-3.5 font-medium">
                Lebar Dada
              </th>
              <th scope="col" className="px-4 py-3.5 font-medium">
                Panjang Badan
              </th>
              <th scope="col" className="px-4 py-3.5 font-medium">
                Lengan
              </th>
              <th scope="col" className="px-4 py-3.5 font-medium">
                Estimasi TB / BB
              </th>
              <th scope="col" className="px-5 py-3.5 text-right font-medium">
                Pilih
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {SIZE_SPECS.map((spec) => {
              const isRecommended = spec.size === recommendedSize;
              const isActive = spec.size === selectedSize;

              return (
                <tr
                  key={spec.size}
                  className={`transition-colors ${
                    isRecommended ? 'bg-[#F5B700]/10' : 'hover:bg-white/[0.03]'
                  }`}
                >
                  <td className="px-5 py-3.5 font-semibold text-[#F4F4F0]">
                    <span>{spec.size}</span>
                    {isRecommended && (
                      <span className="ml-2 text-xs font-medium text-[#F5B700]">
                        · Rekomendasi
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3.5 font-mono tabular-nums text-zinc-200">
                    {spec.chestWidthCm} cm
                  </td>
                  <td className="px-4 py-3.5 font-mono tabular-nums text-zinc-200">
                    {spec.bodyLengthCm} cm
                  </td>
                  <td className="px-4 py-3.5 font-mono tabular-nums text-zinc-200">
                    {spec.sleeveLengthCm} cm
                  </td>
                  <td className="px-4 py-3.5 font-mono text-xs tabular-nums text-zinc-400">
                    {spec.heightRange} · {spec.weightRange}
                  </td>
                  <td className="px-5 py-3.5 text-right">
                    <button
                      type="button"
                      onClick={() => onSelectSize(spec.size)}
                      className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700] ${
                        isActive
                          ? 'bg-[#F5B700] text-[#0D0E12]'
                          : 'border border-white/15 bg-transparent text-zinc-200 hover:border-white/30 hover:text-white'
                      }`}
                    >
                      {isActive && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{isActive ? 'Dipilih' : 'Pilih'}</span>
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Right: Interactive Quick Fit Calculator */}
      <div className="lg:col-span-5 rounded-xl border border-white/10 bg-[#15171E] p-6">
        <h3 className="font-display text-xl font-bold tracking-wide text-[#F4F4F0]">
          Kalkulator Fit Cepat
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
          Masukkan tinggi dan berat badan untuk menentukan potongan unisex paling pas.
        </p>

        <div className="mt-5 space-y-5">
          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="fit-height" className="font-medium text-zinc-200">
                Tinggi Badan
              </label>
              <span className="font-mono tabular-nums text-[#F5B700]">{heightCm} cm</span>
            </div>
            <input
              id="fit-height"
              type="range"
              min={150}
              max={192}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#F5B700]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="fit-weight" className="font-medium text-zinc-200">
                Berat Badan
              </label>
              <span className="font-mono tabular-nums text-[#F5B700]">{weightKg} kg</span>
            </div>
            <input
              id="fit-weight"
              type="range"
              min={42}
              max={100}
              value={weightKg}
              onChange={(e) => setWeightKg(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer appearance-none rounded-lg bg-white/15 accent-[#F5B700]"
            />
          </div>

          <div>
            <span className="block text-sm font-medium text-zinc-200">Preferensi Gaya</span>
            <div className="mt-2 grid grid-cols-2 gap-2 rounded-lg bg-[#0D0E12] p-1 border border-white/10">
              <button
                type="button"
                onClick={() => setFitPreference('regular')}
                className={`min-h-[40px] rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  fitPreference === 'regular'
                    ? 'bg-[#1F222C] text-[#F4F4F0]'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Pas / Regular
              </button>
              <button
                type="button"
                onClick={() => setFitPreference('oversized')}
                className={`min-h-[40px] rounded-md px-3 py-2 text-xs font-semibold whitespace-nowrap transition-colors ${
                  fitPreference === 'oversized'
                    ? 'bg-[#1F222C] text-[#F4F4F0]'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Oversized Santai
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-5">
            <div>
              <p className="text-xs text-zinc-400">Rekomendasi Ukuran</p>
              <p className="font-display text-3xl font-bold text-[#F5B700] tabular-nums">
                Ukuran {recommendedSize}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onSelectSize(recommendedSize)}
              className="min-h-[42px] rounded-lg bg-[#F5B700] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0D0E12] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#ffc61a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B700]"
            >
              Terapkan Ukuran {recommendedSize}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

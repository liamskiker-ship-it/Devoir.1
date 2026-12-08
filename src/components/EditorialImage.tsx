import { useState } from 'react';
import { Maximize2, X, Image as ImageIcon } from 'lucide-react';

interface EditorialImageProps {
  src: string;
  alt: string;
  figure: string;
  caption: string;
  aspectClass?: string;
  priority?: boolean;
}

export function EditorialImage({
  src,
  alt,
  figure,
  caption,
  aspectClass = 'aspect-[4/3]',
  priority = false,
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);

  return (
    <>
      <figure className="group">
        <div className={`relative w-full overflow-hidden bg-[#EBE6DF] border border-stone-200 ${aspectClass}`}>
          {hasError ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F4F0E8] to-[#E5DFD3] p-8 text-center">
              <ImageIcon className="h-8 w-8 text-stone-400" strokeWidth={1.5} />
              <p className="font-serif text-base text-stone-700">{figure}</p>
              <p className="max-w-sm text-xs text-stone-500">{alt}</p>
            </div>
          ) : (
            <>
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                loading={priority ? 'eager' : 'lazy'}
                onError={() => setHasError(true)}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
              />
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                aria-label={`Agrandir ${figure}`}
                className="no-print absolute right-3 bottom-3 inline-flex items-center gap-1.5 bg-[#1C1917]/80 px-3 py-1.5 text-xs font-medium text-[#FBF9F5] backdrop-blur-sm transition-opacity duration-200 hover:bg-[#1E3A8A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A]"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="whitespace-nowrap shrink-0">Inspecter</span>
              </button>
            </>
          )}
        </div>
        <figcaption className="mt-3 flex flex-col gap-1 border-b border-stone-200 pb-3 sm:flex-row sm:items-baseline sm:gap-3">
          <span className="font-mono text-xs tracking-wider text-[#1E3A8A] uppercase shrink-0 tabular-nums">
            {figure}
          </span>
          <span className="font-serif text-xs italic leading-relaxed text-stone-600">
            {caption}
          </span>
        </figcaption>
      </figure>

      {isZoomed && !hasError && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${figure} — ${caption}`}
          onClick={() => setIsZoomed(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/90 p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] max-w-5xl w-full bg-[#FBF9F5] border border-stone-300 p-4 sm:p-6"
          >
            <div className="mb-3 flex items-center justify-between gap-4 border-b border-stone-200 pb-3">
              <div className="flex items-baseline gap-3 min-w-0">
                <span className="font-mono text-xs tracking-wider text-[#1E3A8A] uppercase shrink-0">
                  {figure}
                </span>
                <p className="truncate font-serif text-sm italic text-stone-700">{caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                aria-label="Fermer l’aperçu"
                className="inline-flex h-10 w-10 items-center justify-center border border-stone-300 text-stone-700 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-[#1E3A8A] shrink-0"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="overflow-hidden bg-[#EBE6DF]">
              <img
                src={src}
                alt={alt}
                referrerPolicy="no-referrer"
                className="max-h-[72vh] w-full object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

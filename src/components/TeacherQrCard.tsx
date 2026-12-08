import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Copy, Check, Download, Printer, QrCode } from 'lucide-react';

const PUBLIC_SHARED_URL =
  'https://ais-pre-j344lqj3mvrqkoomupb7gc-531456342089.europe-west2.run.app';

export function TeacherQrCard() {
  const [urlSource, setUrlSource] = useState<'public' | 'current'>('public');
  const [svgMarkup, setSvgMarkup] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const currentBrowserUrl = useMemo(() => {
    if (typeof window === 'undefined') return PUBLIC_SHARED_URL;
    const clean = `${window.location.origin}${window.location.pathname}`.replace(/\/$/, '');
    return clean || PUBLIC_SHARED_URL;
  }, []);

  const isLocalHost =
    currentBrowserUrl.includes('localhost') || currentBrowserUrl.includes('127.0.0.1');

  const activeUrl =
    urlSource === 'current' && !isLocalHost ? currentBrowserUrl : PUBLIC_SHARED_URL;

  useEffect(() => {
    let cancelled = false;
    QRCode.toString(activeUrl, {
      type: 'svg',
      margin: 2,
      width: 240,
      color: {
        dark: '#1C1917',
        light: '#FFFFFF',
      },
      errorCorrectionLevel: 'M',
    })
      .then((svg) => {
        if (!cancelled) setSvgMarkup(svg);
      })
      .catch(() => {
        if (!cancelled) setSvgMarkup('');
      });

    return () => {
      cancelled = true;
    };
  }, [activeUrl]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleDownloadSvg = () => {
    if (!svgMarkup) return;
    const blob = new Blob([svgMarkup], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'qr-code-dossier-openboard.svg';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <section
      id="qr-enseignant"
      aria-labelledby="qr-heading"
      className="mx-auto max-w-6xl px-6 py-16 sm:py-20"
    >
      <div className="border border-stone-300 bg-[#F4F0E8] p-6 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Pitch */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
              Accès Enseignant · Diffusion en salle de classe
            </p>
            <h2
              id="qr-heading"
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Flasher l’article depuis le TNI ou une fiche papier
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-700">
              Scannez ce QR code avec l’appareil photo d’un smartphone ou d’une tablette pour
              ouvrir instantanément ce dossier éditorial en ligne. Vous pouvez aussi télécharger le
              code vectoriel afin de le coller directement sur une page de votre cours OpenBoard ou
              sur un support distribué aux collègues.
            </p>

            {/* Target URL Switcher (only if current URL differs and isn't localhost) */}
            {!isLocalHost && currentBrowserUrl !== PUBLIC_SHARED_URL && (
              <div className="mt-5 inline-flex border border-stone-300 bg-[#FBF9F5] p-1">
                <button
                  type="button"
                  onClick={() => setUrlSource('public')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    urlSource === 'public'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-stone-700 hover:text-[#1C1917]'
                  }`}
                >
                  Lien public partagé
                </button>
                <button
                  type="button"
                  onClick={() => setUrlSource('current')}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    urlSource === 'current'
                      ? 'bg-[#1E3A8A] text-white'
                      : 'text-stone-700 hover:text-[#1C1917]'
                  }`}
                >
                  URL de cette fenêtre
                </button>
              </div>
            )}

            {/* Read-only URL display + Action Buttons */}
            <div className="mt-6 border border-stone-300 bg-[#FBF9F5] p-3">
              <p className="text-[11px] font-medium uppercase tracking-wider text-stone-500">
                Adresse encodée dans le QR code
              </p>
              <p className="mt-1 break-all font-mono text-xs text-[#1C1917]">{activeUrl}</p>
            </div>

            <div className="no-print mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-2 bg-[#1E3A8A] px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-[#1E3A8A]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] whitespace-nowrap shrink-0"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Lien copié</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copier le lien</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleDownloadSvg}
                className="inline-flex items-center gap-2 border border-stone-300 bg-[#FBF9F5] px-4 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-white whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Télécharger le QR (SVG)</span>
              </button>

              <button
                type="button"
                onClick={handlePrint}
                className="inline-flex items-center gap-2 border border-stone-300 bg-[#FBF9F5] px-4 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-white whitespace-nowrap shrink-0"
              >
                <Printer className="h-4 w-4" aria-hidden="true" />
                <span>Imprimer</span>
              </button>
            </div>
          </div>

          {/* Right QR Specimen Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[300px] border border-stone-300 bg-white p-6 text-center shadow-xs">
              <div className="mb-3 flex items-center justify-between border-b border-stone-200 pb-2 text-[11px] font-mono uppercase tracking-wider text-stone-500">
                <span>Passe Classe</span>
                <span>OpenBoard</span>
              </div>

              <div className="mx-auto flex aspect-square w-full items-center justify-center bg-white p-2">
                {svgMarkup ? (
                  <div
                    aria-label={`QR Code pointant vers ${activeUrl}`}
                    className="h-full w-full [&>svg]:h-full [&>svg]:w-full"
                    dangerouslySetInnerHTML={{ __html: svgMarkup }}
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 text-stone-400">
                    <QrCode className="h-10 w-10" />
                    <span className="text-xs">Génération du code…</span>
                  </div>
                )}
              </div>

              <p className="mt-3 font-serif text-sm font-medium text-[#1C1917]">
                Scanner pour lire le dossier en ligne
              </p>
              <p className="mt-1 text-xs text-stone-500">
                Logiciel officiel sur openboard.ch
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

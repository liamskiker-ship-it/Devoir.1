import { ArrowUpRight, BookOpen, ExternalLink, QrCode } from 'lucide-react';
import { EditorialImage } from './components/EditorialImage';
import { InteractiveTniLab } from './components/InteractiveTniLab';
import { ReadingProgressBar } from './components/ReadingProgressBar';
import { TeacherQrCard } from './components/TeacherQrCard';
import {
  ARCHITECTURE_LAYERS,
  OPENBOARD_IMAGES,
  TECH_SPECS,
  TIMELINE_ENTRIES,
} from './data/openboardContent';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      {/* Top Bar Contract: exactly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-stone-200 bg-[#FBF9F5]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-6 py-4">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#top"
            className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1E3A8A]"
          >
            Revue Édutech
          </a>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Navigation du dossier"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-600"
          >
            <a
              href="#recit"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Le Récit
            </a>
            <a
              href="#anatomie"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Anatomie
            </a>
            <a
              href="#atelier"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Atelier TNI
            </a>
            <a
              href="#telecharger"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Télécharger
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => scrollToSection('qr-enseignant')}
              className="inline-flex items-center gap-2 bg-[#1E3A8A] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1E3A8A]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E3A8A] whitespace-nowrap shrink-0"
            >
              <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
              <span>QR Code Classe</span>
            </button>
          </div>
        </div>
        <ReadingProgressBar />
      </header>

      <main>
        {/* Editorial Cover & Lead Masthead */}
        <article>
          <section className="mx-auto max-w-6xl px-6 pt-12 pb-10 sm:pt-16 sm:pb-14">
            {/* Unboxed Metadata Kicker (Zero-Pill Discipline) */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium uppercase tracking-widest text-stone-500">
              <span className="text-[#1E3A8A]">Cahier Spécial N° 14</span>
              <span aria-hidden="true">·</span>
              <span>Tableau Numérique Interactif</span>
              <span aria-hidden="true">·</span>
              <span>Logiciel Libre</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Lecture 6 min</span>
            </div>

            <h1
              className="mt-5 max-w-4xl font-serif font-semibold tracking-tight text-[#1C1917] leading-[1.08]"
              style={{
                fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
                textWrap: 'balance',
              }}
            >
              OpenBoard, ou comment un tableau libre a déverrouillé la salle de classe
            </h1>

            <p className="mt-4 text-sm text-stone-600">
              Par <span className="font-medium text-[#1C1917]">Reda Khorsi</span> et{' '}
              <span className="font-medium text-[#1C1917]">Liam Skiker</span>
              <span aria-hidden="true" className="mx-2 text-stone-400">·</span>
              <span>Journalistes — étudiants</span>
            </p>

            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-stone-700 sm:text-xl">
              Né dans les auditoires universitaires suisses puis forgé par les écoles publiques de
              Genève, ce logiciel gratuit téléchargeable sur{' '}
              <a
                href="https://openboard.ch"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[#1E3A8A] underline decoration-[#1E3A8A]/40 underline-offset-4 hover:decoration-[#1E3A8A]"
              >
                openboard.ch
              </a>{' '}
              redonne aux enseignants la maîtrise complète de leur tableau numérique interactif —
              sans abonnement ni dépendance matérielle.
            </p>

            {/* Operational & Byline Hairline Strip */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-y border-stone-200 py-3.5 text-xs text-stone-600">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>Enquête Éditoriale &amp; Banc d’Essai</span>
                <span aria-hidden="true">·</span>
                <span>Sujet : OpenBoard (GNU GPL v3)</span>
                <span aria-hidden="true">·</span>
                <span>Compatibilité : Windows, macOS, Linux</span>
              </div>
              <a
                href="#qr-enseignant"
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection('qr-enseignant');
                }}
                className="inline-flex items-center gap-1.5 font-medium text-[#1E3A8A] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
              >
                <span>Accès direct par QR code</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Primary Focal Anchor: AI-Generated Editorial Classroom Photo */}
            <div className="mt-8">
              <EditorialImage
                src={OPENBOARD_IMAGES.hero.src}
                alt={OPENBOARD_IMAGES.hero.alt}
                figure={OPENBOARD_IMAGES.hero.figure}
                caption={OPENBOARD_IMAGES.hero.caption}
                aspectClass="aspect-[16/9]"
                priority
              />
            </div>
          </section>

          {/* Chapter 1: Asymmetric Reading Canvas (70% narrative / 30% margin notes) */}
          <section id="recit" className="mx-auto max-w-6xl px-6 py-10 sm:py-14">
            <div className="grid gap-12 lg:grid-cols-12">
              {/* Main Essay Column */}
              <div className="lg:col-span-8">
                <div className="max-w-2xl space-y-6 text-base leading-[1.8] text-stone-800 sm:text-[17px]">
                  <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
                    01. L’enquête — Contre l’obsolescence des tableaux propriétaires
                  </p>

                  <p className="first-letter:float-left first-letter:mr-3.5 first-letter:mt-1 first-letter:font-serif first-letter:text-6xl first-letter:font-bold first-letter:leading-[0.85] first-letter:text-[#1C1917]">
                    Pendant près de quinze ans, équiper un établissement scolaire d’un tableau
                    numérique interactif (TNI) revenait à signer un pacte invisible avec un
                    fabricant. À chaque matériel correspondait sa suite logicielle fermée, ses
                    clés d’activation par poste, et surtout son format de fichier propriétaire. Le
                    jour où un vidéoprojecteur tombait en panne et était remplacé par une dalle
                    tactile d’une autre marque, des années entières de séquences pédagogiques
                    devenaient illisibles.
                  </p>

                  <p>
                    C’est précisément cette impasse technique qu’OpenBoard contourne avec une
                    sobriété presque radicale. Loin des usines à gaz remplies de rubans
                    d’icônes multicolores, le logiciel part d’un constat de terrain : face à
                    trente élèves, un enseignant n’a pas le loisir de chercher un sous-menu pendant
                    quarante secondes. Il lui faut un canevas instantané, aussi fiable qu’une craie
                    sur l’ardoise, mais doté de la mémoire du numérique.
                  </p>

                  {/* Editorial Pull Quote — hairline top & bottom only */}
                  <blockquote className="my-10 border-y border-stone-300 py-8">
                    <p className="font-editorial text-2xl italic leading-snug text-[#1C1917] sm:text-3xl">
                      « Un tableau numérique ne devrait jamais imposer une chorégraphie logicielle :
                      il doit s’effacer dès que la main saisit le stylet. »
                    </p>
                    <footer className="mt-4 text-xs uppercase tracking-widest text-stone-500">
                      Philosophie d’ergonomie héritée du projet Uniboard (UNIL) &amp; DIP Genève
                    </footer>
                  </blockquote>

                  <p>
                    L’histoire explique cette maturité. Tout commence en 2003 à l’Université de
                    Lausanne avec Uniboard, pensé pour enregistrer des cours magistraux de
                    physique et de mathématiques en direct. Après l’épisode Open-Sankoré en 2010 —
                    qui popularise l’outil dans la francophonie mais disperse son interface — le
                    Service écoles-médias du Canton de Genève reprend le code source en 2013 pour
                    l’épurer. OpenBoard naît de ce geste curatorial : retirer le superflu pour ne
                    garder que l’essentiel du geste enseignant.
                  </p>

                  <p>
                    Aujourd’hui encore, le logiciel reste intégralement gratuit, open source sous
                    licence GNU GPL v3, et téléchargeable sans inscription sur{' '}
                    <span className="font-mono text-sm text-[#1E3A8A]">openboard.ch</span>. Qu’on
                    l’utilise avec un TNI mural classique, un écran plat tactile Android/Windows
                    ou une simple tablette graphique branchée à un ordinateur portable, le
                    comportement demeure rigoureusement identique.
                  </p>
                </div>
              </div>

              {/* Margin Notes / Archival Timeline (30%) */}
              <aside
                aria-label="Repères chronologiques"
                className="lg:col-span-4 lg:border-l lg:border-stone-200 lg:pl-8"
              >
                <div className="sticky top-24 space-y-6">
                  <div className="border-b border-stone-200 pb-3">
                    <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
                      Repères · Lignage technique
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                      Vingt ans d’architecture ouverte
                    </h3>
                  </div>

                  <ol className="space-y-6">
                    {TIMELINE_ENTRIES.map((item) => (
                      <li key={item.year} className="border-b border-stone-200/80 pb-5 last:border-b-0">
                        <span className="font-mono text-xs font-medium text-[#1E3A8A] tabular-nums">
                          {item.year}
                        </span>
                        <h4 className="mt-1 font-serif text-base font-semibold text-[#1C1917]">
                          {item.milestone}
                        </h4>
                        <p className="mt-1.5 text-sm leading-relaxed text-stone-600">
                          {item.detail}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </aside>
            </div>
          </section>

          {/* Chapter 2: Explanatory Architecture Spread + Image 2 */}
          <section
            id="anatomie"
            className="border-t border-stone-200 bg-[#F4F0E8]/60 py-14 sm:py-18"
          >
            <div className="mx-auto max-w-6xl px-6">
              <div className="max-w-2xl">
                <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
                  02. Anatomie — Quatre piliers pour orchestrer une séance
                </p>
                <h2
                  className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Comment OpenBoard articule l’écran, le web et l’archive du cours
                </h2>
                <p className="mt-3 text-base leading-relaxed text-stone-700">
                  Sous son apparence dépouillée, OpenBoard fonctionne comme un empilement de couches
                  complémentaires : le bureau du professeur reste accessible, la planche vectorielle
                  capte l’annotation, et le tout se fige dans un format pérenne.
                </p>
              </div>

              <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
                {/* Visual 2: AI Isometric Explanatory Diagram */}
                <div className="lg:col-span-6">
                  <EditorialImage
                    src={OPENBOARD_IMAGES.diagram.src}
                    alt={OPENBOARD_IMAGES.diagram.alt}
                    figure={OPENBOARD_IMAGES.diagram.figure}
                    caption={OPENBOARD_IMAGES.diagram.caption}
                    aspectClass="aspect-[4/3]"
                  />
                </div>

                {/* 4 Architectural Layers */}
                <div className="lg:col-span-6 space-y-6">
                  {ARCHITECTURE_LAYERS.map((layer) => (
                    <div
                      key={layer.index}
                      className="border-b border-stone-300 pb-6 last:border-b-0 last:pb-0"
                    >
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs font-medium text-[#1E3A8A] tabular-nums">
                          {layer.index}.
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                          {layer.title}
                        </h3>
                        <span className="text-xs text-stone-500">· {layer.subtitle}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-stone-700">
                        {layer.description}
                      </p>
                      <p className="mt-2.5 text-xs text-stone-500">
                        {layer.tools.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Chapter 3: Ergonomie du geste & Image 3 */}
          <section className="mx-auto max-w-6xl px-6 py-14 sm:py-18">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 order-2 lg:order-1">
                <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
                  03. Sur le terrain — La sobriété comme outil pédagogique
                </p>
                <h2
                  className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
                  style={{ textWrap: 'balance' }}
                >
                  Du papier millimétré au podcast vidéo en un seul geste
                </h2>

                <div className="mt-5 space-y-4 text-base leading-relaxed text-stone-700">
                  <p>
                    Ce qui frappe dès les premières minutes en classe avec OpenBoard, c’est la
                    hiérarchie visuelle de son poste de travail. Le bandeau supérieur regroupe
                    les changements de page et les quatre modes (Tableau, Web, Documents, Bureau),
                    tandis que la palette flottante inférieure réunit stylo, gomme, surligneur,
                    pointeur laser et capture sélective.
                  </p>
                  <p>
                    Besoin de tracer une bissectrice ou de vérifier un angle en géométrie ? Le
                    tiroir latéral droit déploie instantanément une règle, une équerre, un
                    rapporteur et un compas interactifs dont le pivot suit la pointe du stylet.
                    En fin d’heure, l’export en PDF vectoriel ou l’enregistrement vidéo intégré
                    (Podcast) permet de déposer la trace exacte du cours sur l’ENT de la classe.
                  </p>
                </div>

                {/* Claim-to-Proof Metric Row (clean unboxed border grid) */}
                <div className="mt-8 grid grid-cols-3 border-y border-stone-200 py-5 gap-4">
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                      0 €
                    </p>
                    <p className="mt-1 text-xs text-stone-600">
                      Coût de licence par poste ou école
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                      3 OS
                    </p>
                    <p className="mt-1 text-xs text-stone-600">
                      Windows, macOS &amp; Linux natifs
                    </p>
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                      .ubz
                    </p>
                    <p className="mt-1 text-xs text-stone-600">
                      Format ZIP + SVG ouvert et pérenne
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6 order-1 lg:order-2">
                <EditorialImage
                  src={OPENBOARD_IMAGES.atelier.src}
                  alt={OPENBOARD_IMAGES.atelier.alt}
                  figure={OPENBOARD_IMAGES.atelier.figure}
                  caption={OPENBOARD_IMAGES.atelier.caption}
                  aspectClass="aspect-[4/3]"
                />
              </div>
            </div>
          </section>

          {/* Interactive Lab: Test OpenBoard mechanics directly */}
          <InteractiveTniLab />

          {/* Chapter 4: Technical Specification Sheet & Official Download */}
          <section
            id="telecharger"
            className="mx-auto max-w-6xl px-6 pt-16 pb-6 sm:pt-20"
          >
            <div className="grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-medium uppercase tracking-widest text-[#1E3A8A]">
                  04. Fiche technique &amp; Déploiement
                </p>
                <h2
                  className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917]"
                  style={{ textWrap: 'balance' }}
                >
                  Installer OpenBoard sur les postes de l’établissement
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-stone-700 sm:text-base">
                  Le paquet d’installation officiel pèse environ une centaine de mégaoctets et ne
                  requiert aucune connexion permanente pour fonctionner en classe. Les fichiers
                  créés à la maison sur macOS ou Linux s’ouvrent à l’identique sur le poste Windows
                  de la salle de cours.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href="https://openboard.ch/download.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#1C1917] px-5 py-2.5 text-xs font-medium text-[#FBF9F5] transition-colors hover:bg-[#1E3A8A] whitespace-nowrap shrink-0"
                  >
                    <span>Télécharger sur openboard.ch</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href="https://github.com/OpenBoard-org/OpenBoard"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-stone-300 bg-white px-4 py-2.5 text-xs font-medium text-[#1C1917] transition-colors hover:bg-stone-100 whitespace-nowrap shrink-0"
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Code source (GitHub)</span>
                  </a>
                </div>
              </div>

              {/* Archival Definition List */}
              <div className="lg:col-span-7">
                <dl className="border-t border-stone-300">
                  {TECH_SPECS.map((row) => (
                    <div
                      key={row.label}
                      className="grid gap-1 border-b border-stone-200 py-3.5 sm:grid-cols-12 sm:gap-4"
                    >
                      <dt className="text-xs font-medium uppercase tracking-wider text-stone-500 sm:col-span-4">
                        {row.label}
                      </dt>
                      <dd className="text-sm font-medium text-[#1C1917] sm:col-span-8">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* Mandatory QR Code Section for Teachers */}
          <TeacherQrCard />
        </article>
      </main>

      {/* Quiet Editorial Colophon Footer */}
      <footer className="border-t border-stone-200 bg-[#F4F0E8] py-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-xs text-stone-600 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-sm font-semibold text-[#1C1917]">Revue Édutech</p>
            <p className="mt-1">
              Dossier consacré à OpenBoard, tableau blanc interactif libre et gratuit (openboard.ch).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://openboard.ch"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Site officiel openboard.ch
            </a>
            <a
              href="#atelier"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Banc d’essai TNI
            </a>
            <a
              href="#top"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Haut de page
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

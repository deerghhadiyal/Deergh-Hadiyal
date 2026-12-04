import React, { useState, useEffect, useRef } from 'react';
import {
  Download,
  ExternalLink,
  Copy,
  Check,
  X,
  Film,
  ArrowUpRight,
  Eye,
  Volume2,
  VolumeX,
  Mail,
  Menu,
  ChevronDown,
  Instagram,
  Youtube,
} from 'lucide-react';
import HeroVideoCarousel, { CircularPortraitOrbit } from './components/HeroVideoCarousel';
import CursorEnvironment from './components/CursorEnvironment';
import AtmosphereEffects from './components/AtmosphereEffects';
import AnimatedStats from './components/AnimatedStats';
import ScrollProgress from './components/ScrollProgress';
import deerghPortrait from './assets/images/deergh-portrait.png';
import {
  portfolioVideos,
  PORTFOLIO_REEL_SHOWCASE,
  SOCIAL_LINKS,
  EXPERIENCE_PILLARS,
  SERVICES,
  WHY_CHOOSE_ME,
  VIDEO_SHOWCASE,
  VideoShowcaseItem,
} from './data/portfolioData';

const PORTFOLIO_PDF_URL = '/Deergh_Hadiyal_Video_Editor_Resume.pdf';
const LATEST_CREATIONS = [
  { id: 'latest-reel-13', title: 'REEL 13', label: 'Latest Reel', src: '/videos/REEL 13.mp4' },
  {
    id: 'latest-effect-craft',
    title: '1-Effect Craft',
    label: 'Featured Creation',
    src: '/videos/1-Effect-Craft-AE-Final.mp4',
    featured: true,
  },
  { id: 'latest-reel-14', title: 'REEL 14', label: 'Latest Reel', src: '/videos/REEL 14.mp4' },
];
const showcaseCarouselVideos = VIDEO_SHOWCASE.map((video, index) => ({
  id: index + 1,
  title: video.title,
  category: video.categoryLabel,
  src: video.videoSrc,
  previewSrc: video.previewSrc,
  poster: video.thumbnail,
  showcaseId: video.id,
  fit: 'contain' as const,
}));

const NAV_ITEMS = [
  { id: 'top', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'videos', label: 'Work' },
  { id: 'process', label: 'Process' },
  { id: 'pricing', label: 'Pricing' },
  { id: 'contact', label: 'Contact' },
];

const SOFTWARE_LOGOS = [
  { name: 'Adobe Premiere Pro', mark: 'premiere' },
  { name: 'DaVinci Resolve', mark: 'resolve' },
  { name: 'Adobe After Effects', mark: 'after-effects' },
  { name: 'CapCut Pro', mark: 'capcut' },
] as const;

function SoftwareLogo({ mark }: { mark: (typeof SOFTWARE_LOGOS)[number]['mark'] }) {
  if (mark === 'premiere' || mark === 'after-effects') {
    const letters = mark === 'premiere' ? 'Pr' : 'Ae';
    const accent = mark === 'premiere' ? '#9B8AFB' : '#A6F0E7';

    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="software-logo-art">
        <rect x="4" y="4" width="56" height="56" rx="13" fill="#17171D" />
        <rect
          x="4.75"
          y="4.75"
          width="54.5"
          height="54.5"
          rx="12.25"
          fill="none"
          stroke={accent}
          strokeOpacity=".58"
          strokeWidth="1.5"
        />
        <text
          x="32"
          y="41"
          textAnchor="middle"
          fill={accent}
          fontFamily="Arial, sans-serif"
          fontSize="25"
          fontWeight="700"
          letterSpacing="-1.5"
        >
          {letters}
        </text>
      </svg>
    );
  }

  if (mark === 'resolve') {
    return (
      <svg viewBox="0 0 64 64" aria-hidden="true" className="software-logo-art">
        <circle cx="32" cy="32" r="28" fill="#17171D" stroke="#B79BFF" strokeOpacity=".38" />
        <path
          d="M30 13c-5.8 0-10.1 3.2-12.4 8.7l11.5 4.1 7.3-7.5C34.5 14.8 32.5 13 30 13Z"
          fill="#F06A62"
        />
        <path
          d="M15.2 24.7c-2.8 5-2.3 10.1 1.4 14.8l9.1-8.3-2.1-10.2c-3.8-.2-6.7 1-8.4 3.7Z"
          fill="#D6B65B"
        />
        <path
          d="M19.2 43.8c3.1 4.6 8.2 6.4 14 4.8l-3.5-11.8-10.4-2.2c-1.6 3.4-1.7 6.7-.1 9.2Z"
          fill="#6BAE78"
        />
        <path
          d="M38.8 47.7c5.8-.1 9.9-3.6 11.6-9.4l-12.2-2.2-7.1 7.7c1.7 3.6 4.3 5.3 7.7 3.9Z"
          fill="#67A9D0"
        />
        <path
          d="M50.1 33.3c2.4-5.3 1.3-10.5-3-14.7l-8.1 9.4 3.3 9.9c3.8-.2 6.5-1.7 7.8-4.6Z"
          fill="#A285C5"
        />
        <circle cx="32" cy="32" r="6.1" fill="#F3EEE4" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className="software-logo-art">
      <rect x="4" y="4" width="56" height="56" rx="13" fill="#17171D" />
      <rect
        x="4.75"
        y="4.75"
        width="54.5"
        height="54.5"
        rx="12.25"
        fill="none"
        stroke="#D8D5CF"
        strokeOpacity=".3"
        strokeWidth="1.5"
      />
      <path
        d="M15 21.5 24 16l25 26.5-9 5.5L15 21.5Zm34 0L40 16 15 42.5l9 5.5L49 21.5Z"
        fill="#F5F5F5"
      />
    </svg>
  );
}

const FAQ_ITEMS = [
  {
    question: 'What types of videos do you edit?',
    answer:
      'I work on short-form videos, gaming content, long-form YouTube edits, cinematic storytelling, motion graphics, and color and sound finishing.',
  },
  {
    question: 'Do you edit Shorts and Reels?',
    answer:
      'Yes. Short-form edits for platforms such as YouTube Shorts and Instagram Reels are part of my services.',
  },
  {
    question: 'Do you edit gaming videos?',
    answer:
      'Yes. I edit gaming content, including Minecraft and GTA videos, with pacing, effects, and storytelling suited to the footage.',
  },
  {
    question: 'Do you offer long-form editing?',
    answer:
      'Yes. I edit long-form YouTube content. The scope and deliverables are discussed before a project begins.',
  },
  {
    question: 'How does the editing process work?',
    answer:
      'We align on your requirements and references, I shape and edit the footage, then we review the draft and agree on the final delivery.',
  },
  {
    question: 'How can I start a project?',
    answer:
      'Use the project planner below to prepare a brief, or contact me directly by email or Instagram with your project details.',
  },
];

const PROCESS_STEPS = [
  {
    index: '01',
    title: 'Send Your Clips',
    description: 'Share your footage, project references, preferred editing style, and requirements.',
  },
  {
    index: '02',
    title: 'Video Production',
    description:
      'Your footage is transformed through professional editing, captions, transitions, sound design, and visual effects.',
  },
  {
    index: '03',
    title: 'Review Your Edit',
    description: 'Review the draft and share your feedback according to the agreed revision scope.',
  },
  {
    index: '04',
    title: 'Final Delivery',
    description: 'Receive the approved video in the agreed format and resolution.',
  },
];

const PRICING_PACKAGES = [
  {
    name: 'Starter',
    price: '₹199 / video',
    description: 'Per-video rate shown. Confirm exact deliverables and scope before editing begins.',
  },
  {
    name: 'Professional',
    price: '₹499 / video',
    description: 'Per-video rate shown. Confirm exact deliverables and scope before editing begins.',
    featured: true,
  },
  {
    name: 'Premium',
    price: '₹999 / video',
    description: 'Per-video rate shown. Confirm exact deliverables and scope before editing begins.',
  },
];

function extractYouTubeEmbedUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;

  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return `https://www.youtube.com/embed/${trimmed}?autoplay=1&rel=0`;
  }

  try {
    const url = new URL(trimmed);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '');
      if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    }
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}?autoplay=1&rel=0`;
      if (url.pathname.startsWith('/shorts/')) {
        const shortsId = url.pathname.split('/shorts/')[1]?.split('/')[0];
        if (shortsId) return `https://www.youtube.com/embed/${shortsId}?autoplay=1&rel=0`;
      }
      if (url.pathname.startsWith('/embed/')) {
        return trimmed;
      }
    }
  } catch {
    return null;
  }
  return null;
}

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackLabel?: string;
}

function ResilientImage({ src, alt, className = '', style, fallbackLabel }: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#17171D] via-[#111116] to-[#111116] text-center p-6 ${className}`}
        style={style}
      >
        <Film className="w-8 h-8 text-[#B79BFF] mb-2 opacity-80" />
        <span className="text-xs font-medium text-[#F2EEE6]">{fallbackLabel || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      style={style}
    />
  );
}
export default function App() {
  const [selectedVideo, setSelectedVideo] = useState<VideoShowcaseItem | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('top');
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [gradeSplit, setGradeSplit] = useState<number>(74);
  const [activeMarkerIdx, setActiveMarkerIdx] = useState<number>(0);
  const [customYoutubeInput, setCustomYoutubeInput] = useState<string>('');
  const [customEmbeds, setCustomEmbeds] = useState<Record<string, string>>({});
  const [isPlayingPreview, setIsPlayingPreview] = useState<boolean>(true);
  const [isMutedPreview, setIsMutedPreview] = useState<boolean>(true);
  const [playheadProgress, setPlayheadProgress] = useState<number>(22);

  // Portfolio Dossier Modal state
  const [isDossierOpen, setIsDossierOpen] = useState<boolean>(false);

  // Interactive Project Estimator & Contact Copy state
  const [selectedServiceType, setSelectedServiceType] = useState<string>('Reels & Sound');
  const [selectedFormatTag, setSelectedFormatTag] = useState<string>('Talking Head');
  const [monthlyVolume, setMonthlyVolume] = useState<'4' | '12' | '24'>('12');
  const [turnaroundSpeed, setTurnaroundSpeed] = useState<'standard' | 'priority'>('standard');
  const [clientName, setClientName] = useState<string>('');
  const [clientEmail, setClientEmail] = useState<string>('');
  const [clientChannel, setClientChannel] = useState<string>('');
  const [videoFormat, setVideoFormat] = useState<string>('9:16 vertical');
  const [videoDuration, setVideoDuration] = useState<string>('');
  const [rawFootageDuration, setRawFootageDuration] = useState<string>('');
  const [editingRequirements, setEditingRequirements] = useState<string>('');
  const [referenceLinks, setReferenceLinks] = useState<string>('');
  const [budgetPackage, setBudgetPackage] = useState<string>('Discuss during inquiry');
  const [projectNotes, setProjectNotes] = useState<string>('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [copyNotice, setCopyNotice] = useState<string>('');
  const [projectBriefStatus, setProjectBriefStatus] = useState<string>('');
  const projectBriefFormRef = useRef<HTMLFormElement>(null);

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedVideo(null);
        setIsDossierOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (typeof IntersectionObserver === 'undefined') return;

    const textTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          '.site-shell main h2',
          '.site-shell main h3',
          '.site-shell main h4',
          '.site-shell main p',
          '.site-shell main li',
          '.site-shell main label',
          '.site-shell main .stat-card',
          '.site-shell > footer h2',
          '.site-shell > footer h3',
          '.site-shell > footer p',
          '.site-shell > footer li',
        ].join(', ')
      )
    ).filter(
      (target) =>
        !target.closest('[data-reveal]') && Boolean(target.textContent?.trim())
    );
    textTargets.forEach((target) => target.setAttribute('data-reveal', 'text'));

    const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (targets.length === 0) return;

    document.documentElement.classList.add('has-motion');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
    );

    targets.forEach((target) => observer.observe(target));
    return () => {
      observer.disconnect();
      textTargets.forEach((target) => {
        target.removeAttribute('data-reveal');
        target.classList.remove('is-revealed');
      });
      document.documentElement.classList.remove('has-motion');
    };
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (section): section is HTMLElement => section !== null && section.id !== 'top'
    );
    if (typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSection = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)[0];
        if (visibleSection) setActiveSection(visibleSection.target.id);
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: [0, 0.1, 0.25, 0.5] }
    );

    sections.forEach((section) => observer.observe(section));
    const handleScroll = () => {
      if (window.scrollY < 240) setActiveSection('top');
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Subtle playhead movement when lightbox preview is active
  useEffect(() => {
    if (!selectedVideo || !isPlayingPreview) return;
    const interval = window.setInterval(() => {
      setPlayheadProgress((prev) => (prev >= 100 ? 0 : prev + 1));
    }, 220);
    return () => window.clearInterval(interval);
  }, [selectedVideo, isPlayingPreview]);

  const handleCopyText = async (key: string, text: string) => {
    try {
      if (!navigator.clipboard?.writeText) {
        throw new Error('Clipboard access is unavailable in this browser.');
      }
      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error('Could not copy the requested text.', error);
      setCopiedKey(null);
      setCopyNotice('Could not access the clipboard. Please copy the text manually.');
      return;
    }

    setCopiedKey(key);
    setCopyNotice('Copied to clipboard.');
    window.setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
      setCopyNotice('');
    }, 2200);
  };

  const handleApplyCustomEmbed = (videoId: string) => {
    const embedUrl = extractYouTubeEmbedUrl(customYoutubeInput);
    if (embedUrl) {
      setCustomEmbeds((prev) => ({ ...prev, [videoId]: embedUrl }));
      setCustomYoutubeInput('');
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    setIsMobileMenuOpen(false);
    if (el) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'auto'
        : 'smooth';
      el.scrollIntoView({ behavior });
    }
  };

  const handleOpenCarouselProject = (showcaseId: string) => {
    const found =
      PORTFOLIO_REEL_SHOWCASE.find((video) => video.id === showcaseId) || VIDEO_SHOWCASE[0];
    if (!found) return;
    setSelectedVideo(found);
    setActiveMarkerIdx(0);
  };

  const generatedBriefText = [
    'Project inquiry for Deergh Hadiyal',
    `• Client name / brand: ${clientName || 'Not provided'}`,
    `• Contact email: ${clientEmail || 'Not provided'}`,
    `• Channel / handle: ${clientChannel || 'Not provided'}`,
    `• Project type: ${selectedServiceType}`,
    `• Video format: ${videoFormat}`,
    `• Editing style: ${selectedFormatTag}`,
    `• Number of videos: ${monthlyVolume === '24' ? '24+' : monthlyVolume}`,
    `• Target video duration: ${videoDuration || 'To be discussed'}`,
    `• Raw footage duration: ${rawFootageDuration || 'To be discussed'}`,
    `• Editing requirements: ${editingRequirements || 'To be discussed'}`,
    `• Reference links: ${referenceLinks || 'None provided'}`,
    `• Budget / package: ${budgetPackage}`,
    `• Schedule: ${turnaroundSpeed === 'priority' ? 'Ask about priority availability' : 'To be discussed'}`,
    `• Project description: ${projectNotes || 'Not provided'}`,
  ].join('\n');

  const handleProjectBriefSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = projectBriefFormRef.current;
    if (!form?.reportValidity()) {
      setProjectBriefStatus('Complete the highlighted required fields before continuing.');
      return;
    }

    const subject = encodeURIComponent(`Video Editing Inquiry — ${selectedServiceType}`);
    const body = encodeURIComponent(generatedBriefText);
    window.location.href = `mailto:${SOCIAL_LINKS.email}?subject=${subject}&body=${body}`;
    setProjectBriefStatus(
      'Your email app should open with the brief. Review it and press Send; this website does not send the message directly.'
    );
  };

  const handleCopyProjectBrief = () => {
    const form = projectBriefFormRef.current;
    if (!form?.reportValidity()) {
      setProjectBriefStatus('Complete the highlighted required fields before copying your brief.');
      return;
    }
    setProjectBriefStatus('');
    void handleCopyText('project-brief', generatedBriefText);
  };

  return (
    <div id="top" className="site-shell min-h-screen bg-[#08080B] text-[#F5F5F5] flex flex-col">
      <CursorEnvironment />
      <AtmosphereEffects />
      <ScrollProgress />
      <header
        className={`site-header sticky top-0 z-40 px-5 sm:px-6 py-3.5 no-print ${
          isScrolled ? 'is-scrolled' : ''
        } ${isMobileMenuOpen ? 'is-menu-open' : ''}`}
      >
        <div className="max-w-[1240px] mx-auto flex items-center justify-between gap-6">
          <a
            href="#top"
            onClick={() => setIsMobileMenuOpen(false)}
            className="font-display text-xl font-extrabold tracking-tight text-[#F5F5F5] hover:text-[#B79BFF] transition-colors whitespace-nowrap"
          >
            DEERGH-VIDEO_EDITOR<span className="text-[#B79BFF]">.</span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#F2EEE6]">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                className={`nav-link whitespace-nowrap ${
                  activeSection === item.id ? 'is-active' : ''
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="site-button site-button-primary cta-fill-button hidden sm:inline-flex px-5 py-2.5 text-xs sm:text-sm font-semibold bg-[#B79BFF] text-[#08080B] rounded-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              className="menu-toggle inline-flex lg:hidden"
              aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
        <div
          id="mobile-navigation"
          className={`mobile-nav lg:hidden ${isMobileMenuOpen ? 'is-open' : ''}`}
          aria-hidden={!isMobileMenuOpen}
        >
          <nav aria-label="Mobile navigation" className="max-w-[1240px] mx-auto">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={activeSection === item.id ? 'location' : undefined}
                tabIndex={isMobileMenuOpen ? 0 : -1}
                className={`nav-link ${activeSection === item.id ? 'is-active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="site-button site-button-primary cta-fill-button inline-flex mt-3 w-full justify-center px-5 py-3 text-sm font-semibold bg-[#B79BFF] text-[#111116] rounded-lg"
            >
              <span>GET IN TOUCH</span>
              <ArrowUpRight className="ml-1 h-4 w-4" />
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero with Continuous 3D Circular Orbiting 9:16 Portrait Video Cards */}
        <HeroVideoCarousel
          videos={portfolioVideos}
          onSelectProject={handleOpenCarouselProject}
          onStartProject={() => scrollToSection('contact')}
          onViewWork={() => scrollToSection('videos')}
        />

        <div className="section-divider-glow" aria-hidden="true" />

        {/* Latest three-video creation showcase */}
        <section
          id="latest-creation"
          className="studio-section py-16 px-6 bg-[#111116] border-b border-[#B79BFF]/[0.06]"
        >
          <div className="relative z-10 max-w-[1200px] mx-auto">
            <div className="text-center mb-8" data-reveal>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Featured Work
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6]">
                Latest Creation
              </h2>
            </div>

            <div className="grid grid-cols-3 items-end gap-2 sm:gap-6 max-w-[720px] mx-auto" data-reveal>
              {LATEST_CREATIONS.map((creation) => (
                <article
                  key={creation.id}
                  className={`group relative w-full mx-auto aspect-[9/16] rounded-[14px] sm:rounded-[22px] overflow-hidden border bg-[#17171D] text-left transition-all duration-500 ${
                    creation.featured
                      ? 'sm:-translate-y-3 border-[#B79BFF]/55 shadow-[0_24px_70px_rgba(183,155,255,0.16)]'
                      : 'border-[#B79BFF]/15 hover:border-[#B79BFF]/40'
                  }`}
                >
                  <video
                    src={creation.src}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.025]"
                    muted
                    loop
                    playsInline
                    preload="auto"
                    autoPlay
                    onCanPlay={(event) => {
                      void event.currentTarget.play().catch(() => undefined);
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116]/95 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute left-4 right-4 bottom-4">
                    {creation.featured && (
                      <span className="inline-block mb-2 rounded-full bg-[#B79BFF] px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-[#111116]">
                        {creation.label}
                      </span>
                    )}
                    <div className="flex items-end justify-between gap-3">
                      <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2EEE6]">
                        {creation.title}
                      </h3>
                      <Eye className="w-4 h-4 mb-1 text-[#B79BFF] shrink-0" />
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Experience & Core Formats Strip (Talking Head, Documentary, Speed Ramp, Car Edit, CapCut, HACKS & Sports Brand Page) */}
        <section className="studio-section py-12 px-6 bg-[#111116] border-b border-[#B79BFF]/[0.06]">
          <div className="max-w-[1200px] mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-1.5">
                  Specialized 9:16 &amp; Cinematic Formats
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#F2EEE6] leading-tight">
                  Experience Across
                  <span className="block">Different Niches</span>
                </h2>
              </div>
              <span className="text-xs font-mono-tabular text-[#A1A1AA]">
                Premiere Pro • After Effects • DaVinci Resolve • CapCut
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {EXPERIENCE_PILLARS.map((exp) => (
                <div
                  key={exp.code}
                  data-reveal
                  onClick={() => {
                    setSelectedFormatTag(exp.title);
                    scrollToSection('contact');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedFormatTag(exp.title);
                      scrollToSection('contact');
                    }
                  }}
                  className="main-glow-card group p-5 rounded-2xl bg-[#17171D] border border-[#B79BFF]/[0.07] hover:border-[#B79BFF]/40 transition-all duration-350 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between text-xs font-mono-tabular text-[#B79BFF] mb-2">
                      <span>{exp.code}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <h3 className="font-display text-lg font-bold text-[#F2EEE6] group-hover:text-[#A1A1AA] transition-colors mb-1.5">
                      {exp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
                      {exp.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="about-content max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start" data-reveal>
              <div className="relative">
                <div className="absolute inset-0 rounded-full bg-[#B79BFF]/25 blur-3xl scale-110" aria-hidden="true" />
                <img
                  src={deerghPortrait}
                  alt="Deergh Hadiyal portrait"
                  className="relative w-[260px] sm:w-[300px] h-[260px] sm:h-[300px] rounded-full object-cover object-top border-4 border-[#B79BFF]/30 shadow-[0_0_45px_rgba(183,155,255,0.28)]"
                />
              </div>
            </div>
            <div className="lg:col-span-7 space-y-5" data-reveal>
              <div className="about-eyebrow">
                <span className="about-eyebrow-light" aria-hidden="true" />
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-3">
                  A little about me
                </p>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F2EEE6] leading-tight">
                Deergh Hadiyal
              </h2>
              <p className="mt-4 text-lg text-[#A1A1AA]">Video Editor &amp; Content Creator</p>
              <p className="text-base sm:text-lg text-[#A1A1AA] leading-relaxed">
                I shape raw footage into clear, engaging stories for short-form and long-form
                video. My work spans creator and gaming content, cinematic edits, motion graphics,
                and thoughtful sound design.
              </p>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
                Each project starts with its purpose and audience in mind. From the first cut to
                the final polish, I focus on pacing, visual detail, and a finish that feels true to
                your content.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {['Visual storytelling', 'Motion graphics', 'Sound design', 'Gaming content'].map(
                  (specialty) => (
                    <span key={specialty} className="expertise-pill">
                      {specialty}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        <AnimatedStats />

        {/* Services Section (#services) */}
        <section id="services" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-2xl mb-12">
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Services &amp; Capabilities
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6]">
                Services
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] mt-3 leading-relaxed">
                Every 9:16 vertical frame is cut with platform algorithms and viewer psychology in
                mind—from talking-head hooks and documentary narratives to high-velocity car speed
                ramps.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {SERVICES.map((service) => (
                <div
                  key={service.index}
                  data-reveal
                  onClick={() => {
                    setSelectedServiceType(service.title);
                    scrollToSection('contact');
                  }}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedServiceType(service.title);
                      scrollToSection('contact');
                    }
                  }}
                  className="main-glow-card group bg-[#17171D] border border-[#B79BFF]/[0.08] hover:border-[#B79BFF]/45 hover:bg-[#17171D] rounded-2xl p-7 transition-all duration-350 hover:-translate-y-1 cursor-pointer flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-baseline justify-between mb-4">
                      <div className="flex items-center gap-2.5">
                        <Film className="h-4 w-4 text-[#B79BFF]" aria-hidden="true" />
                        <span className="font-mono-tabular text-sm font-semibold text-[#B79BFF]">
                          {service.index}.
                        </span>
                      </div>
                      <span className="font-mono-tabular text-xs text-[#A1A1AA]">
                        {service.turnaround}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-bold text-[#F2EEE6] mb-2.5 group-hover:text-[#A1A1AA] transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#B79BFF]/[0.07] flex items-center justify-between gap-2 text-xs text-[#F2EEE6]">
                    <span className="truncate">{service.deliverables}</span>
                    <ArrowUpRight className="w-4 h-4 text-[#B79BFF] shrink-0 transition-transform duration-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              ))}
            </div>

            {/* Why Choose Me Strip */}
            <div className="main-glow-card mt-16 bg-[#17171D] border border-[#B79BFF]/[0.08] border-l-4 border-l-[#B79BFF] rounded-2xl p-8 sm:p-10">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
                <div>
                  <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#A1A1AA] mb-1">
                    The Studio Standard
                  </p>
                  <h3 className="font-display text-2xl font-bold text-[#F2EEE6]">Why Choose Me</h3>
                </div>
                <p className="text-xs font-mono-tabular text-[#A1A1AA]">
                  YouTube Shorts · TikTok · Instagram Reels · Snapchat
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6">
                {WHY_CHOOSE_ME.map((item) => (
                  <div key={item.title} className="space-y-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h4 className="text-base font-semibold text-[#F2EEE6]">
                        <span className="text-[#B79BFF] font-mono-tabular mr-2">✓</span>
                        {item.title}
                      </h4>
                      <span className="text-xs font-mono-tabular text-[#A1A1AA] whitespace-nowrap">
                        {item.metric}
                      </span>
                    </div>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed pl-5">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider-glow" aria-hidden="true" />

        {/* My Professional Portfolio PDF / Dossier Section (#portfolio) */}
        <section id="portfolio" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[900px] mx-auto text-center">
            <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
              Credentials &amp; Capabilities Deck
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6] mb-6">
              My Professional Portfolio
            </h2>

            <div className="main-glow-card bg-[#17171D] border border-[#B79BFF]/10 hover:border-[#B79BFF]/40 transition-colors rounded-2xl p-8 sm:p-12 max-w-[640px] mx-auto shadow-2xl">
              <div className="text-xs font-mono-tabular text-[#A1A1AA] mb-3">
                DEERGH_HADIYAL_PORTFOLIO · STUDIO DOSSIER
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F2EEE6] mb-3">
                Download My Portfolio
              </h3>
              <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed mb-8">
                Access my complete professional portfolio showcasing my services, expertise in
                Talking Head, Documentary, Speed Ramp, Car Edits, CapCut &amp; After Effects, and
                contact information. Perfect for sharing with potential clients and collaborators.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={PORTFOLIO_PDF_URL}
                  download="Deergh_Hadiyal_Video_Editor_Resume.pdf"
                  className="px-6 py-3.5 text-sm font-semibold bg-[#B79BFF] hover:bg-[#A1A1AA] text-[#111116] rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Portfolio</span>
                </a>

                <button
                  type="button"
                  onClick={() => setIsDossierOpen(true)}
                  className="px-6 py-3.5 text-sm font-semibold bg-[#F2EEE6]/[0.04] text-[#F2EEE6] border border-[#B79BFF]/15 hover:border-[#B79BFF]/50 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <Eye className="w-4 h-4 text-[#B79BFF]" />
                  <span>Preview &amp; Print PDF</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <div className="section-divider-glow" aria-hidden="true" />

        {/* Video Showcase Section (#videos) — Real Portfolio Reels and Widescreen Videos */}
        <section
          id="videos"
          className="py-20 px-6 relative overflow-hidden"
          style={{
            background: `
              radial-gradient(circle at 50% 28%, rgba(183, 155, 255, 0.14), transparent 46%),
              radial-gradient(circle at 82% 72%, rgba(124, 58, 237, 0.08), transparent 38%),
              #08080B
            `,
          }}
        >
          <div className="max-w-[1320px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 gap-6">
              <div className="max-w-2xl">
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                  Portfolio Video Showcase
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-[#F2EEE6]">
                  Video
                  <span className="block text-[#B79BFF]">Showcase</span>
                </h2>
                <p className="text-sm sm:text-base text-[#A1A1AA] mt-3 leading-relaxed">
                  Every edit rotates around a 3D ring in a 16:9 frame. Original video framing is
                  preserved in every card.
                </p>
              </div>
            </div>

            <CircularPortraitOrbit
              videos={showcaseCarouselVideos}
              aspectRatio="16:9"
              mode="ring"
              onSelectProject={(showcaseId) => {
                const video = VIDEO_SHOWCASE.find((item) => item.id === showcaseId);
                if (video) {
                  setSelectedVideo(video);
                  setActiveMarkerIdx(0);
                }
              }}
            />

          </div>
        </section>

        <section id="creator-brands" className="studio-section py-16 px-6">
          <div className="max-w-[1200px] mx-auto">
            <div className="mb-8 max-w-2xl" data-reveal>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Creator channels
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6]">
                HACKS EDITZ &amp; my personal profile
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <article className="brand-card main-glow-card brand-card-featured" data-reveal>
                <p className="brand-card-label">Video-editing brand</p>
                <h3>HACKS EDITZ</h3>
                <div className="brand-card-links">
                  <a
                    href={SOCIAL_LINKS.hacksInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HACKS EDITZ Instagram @hacker_spot311"
                  >
                    <Instagram aria-hidden="true" />
                    <span>Instagram <strong>@hacker_spot311</strong></span>
                    <ExternalLink aria-hidden="true" />
                  </a>
                  <a
                    href={SOCIAL_LINKS.hacksYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="HACKS EDITZ YouTube @hack_edit311"
                  >
                    <Youtube aria-hidden="true" />
                    <span>YouTube <strong>@hack_edit311</strong></span>
                    <ExternalLink aria-hidden="true" />
                  </a>
                </div>
              </article>
              <article className="brand-card main-glow-card" data-reveal>
                <p className="brand-card-label">Personal profile</p>
                <h3>Deergh Hadiyal</h3>
                <p className="brand-card-description">
                  My personal Instagram is separate from the HACKS EDITZ brand accounts.
                </p>
                <div className="brand-card-links">
                  <a
                    href={SOCIAL_LINKS.personalInstagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Deergh Hadiyal personal Instagram"
                  >
                    <Instagram aria-hidden="true" />
                    <span>Instagram <strong>@deergh_hadiyal</strong></span>
                    <ExternalLink aria-hidden="true" />
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        <div className="section-divider-glow" aria-hidden="true" />

        {/* My Work Process & Technical Skills Section (#process & #skills) */}
        <section id="process" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left 7 Cols: My Work Process */}
            <div className="lg:col-span-7">
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Post-Production Methodology
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6] leading-tight mb-8">
                My Work
                <span className="block">Process</span>
              </h2>

              <div className="workflow-list">
                {PROCESS_STEPS.map((step) => (
                  <div
                    key={step.index}
                    data-reveal
                    className="workflow-step main-glow-card bg-[#17171D] border border-[#B79BFF]/[0.08] hover:border-[#B79BFF]/35 transition-colors rounded-2xl p-6 sm:p-7"
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <span className="workflow-number">{step.index}</span>
                      <div>
                        <h3 className="font-display text-xl font-bold text-[#F2EEE6] mb-2">
                          {step.title}
                        </h3>
                        <p className="text-sm text-[#A1A1AA] leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                    <div className={`workflow-visual workflow-visual-${step.index}`} aria-hidden="true">
                      {step.index === '01' && (
                        <>
                          <span className="workflow-clip workflow-clip-one" />
                          <span className="workflow-clip workflow-clip-two" />
                          <span className="workflow-clip workflow-clip-three" />
                          <span className="workflow-visual-caption">FOOTAGE IN</span>
                        </>
                      )}
                      {step.index === '02' && (
                        <>
                          <span className="workflow-timeline-ruler" />
                          <span className="workflow-timeline-track workflow-timeline-track-one" />
                          <span className="workflow-timeline-track workflow-timeline-track-two" />
                          <span className="workflow-timeline-wave" />
                        </>
                      )}
                      {step.index === '03' && (
                        <>
                          <span className="workflow-review-frame">
                            <span />
                          </span>
                          <span className="workflow-review-note">Review</span>
                        </>
                      )}
                      {step.index === '04' && (
                        <>
                          <span className="workflow-delivery-frame" />
                          <span className="workflow-delivery-check">✓</span>
                          <span className="workflow-visual-caption">READY TO DELIVER</span>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 5 Cols: Software Marquee (#skills) */}
            <div id="skills" className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#A1A1AA] mb-2">
                  Tools &amp; Ecosystem
                </p>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6] mb-8">
                  My Toolkit
                </h2>

                <div className="toolkit-panel p-4">
                  <div
                    className="software-marquee"
                    role="region"
                    aria-label="Software tools used by Deergh Hadiyal"
                    tabIndex={0}
                  >
                    <div className="marquee-track">
                      {[0, 1].map((group) => (
                        <div
                          key={group}
                          className="marquee-group"
                          aria-hidden={group === 1}
                        >
                          {SOFTWARE_LOGOS.map((tool) => (
                            <span
                              key={tool.name}
                              className="marquee-item"
                              title={tool.name}
                              role={group === 0 ? 'img' : undefined}
                              aria-label={group === 0 ? tool.name : undefined}
                            >
                              <SoftwareLogo mark={tool.mark} />
                              <span className="marquee-item-label">{tool.name}</span>
                            </span>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="pricing" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[1200px] mx-auto">
            <div className="max-w-2xl mb-10" data-reveal>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Simple pricing, premium finish
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6] leading-tight">
                Pricing built for fast,
                <span className="block">high-impact edits</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {PRICING_PACKAGES.map((offer, index) => (
                <article
                  key={offer.name}
                  data-reveal
                  style={{ transitionDelay: `${index * 70}ms` }}
                  className={`pricing-card main-glow-card rounded-2xl border p-6 sm:p-7 ${
                    offer.featured ? 'pricing-card-featured main-glow-card-featured' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-mono-tabular uppercase tracking-wider text-[#B79BFF]">
                        {offer.name}
                      </p>
                      <h3 className="font-display text-2xl font-bold text-[#F2EEE6] mt-2">
                        {offer.price}
                      </h3>
                    </div>
                    <span className="pricing-index">0{index + 1}</span>
                  </div>
                  <p className="text-sm text-[#A1A1AA] leading-relaxed mt-5 min-h-[72px]">
                    {offer.description}
                  </p>
                  <div className="pricing-quote mt-7 pt-5 border-t">
                    <span className="text-sm font-semibold text-[#F2EEE6]">Custom scope</span>
                    <span className="text-xs text-[#A1A1AA]">Tailored to your footage</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setBudgetPackage(`${offer.name} — ${offer.price}`);
                      scrollToSection('contact');
                    }}
                    className="site-button cta-fill-button inline-flex mt-6 w-full justify-center rounded-lg px-4 py-3 text-sm font-semibold"
                  >
                    <span>Discuss this project</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
            <p className="text-xs text-[#A1A1AA] mt-5">
              Deliverables, review rounds, and schedule are agreed together before editing starts.
            </p>
          </div>
        </section>

        <section id="faq" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[920px] mx-auto">
            <div className="max-w-2xl mb-10" data-reveal>
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF] mb-2">
                Frequently asked
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6]">
                Good to know
              </h2>
              <p className="text-sm sm:text-base text-[#A1A1AA] mt-3 leading-relaxed">
                A few details to help you decide if we&apos;re a good fit.
              </p>
            </div>
            <div className="divide-y divide-white/10 border-y border-white/10">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = activeFaq === index;
                const answerId = `faq-answer-${index}`;
                const questionId = `faq-question-${index}`;

                return (
                  <div key={item.question} data-reveal>
                    <h3>
                      <button
                        id={questionId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={answerId}
                        onClick={() => setActiveFaq(isOpen ? null : index)}
                        className="faq-question flex w-full items-center justify-between gap-5 py-5 text-left text-base sm:text-lg font-semibold text-[#F2EEE6]"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={`h-5 w-5 shrink-0 text-[#B79BFF] transition-transform duration-300 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                    </h3>
                    <div
                      id={answerId}
                      role="region"
                      aria-labelledby={questionId}
                      aria-hidden={!isOpen}
                      className={`faq-panel ${isOpen ? 'is-open' : ''}`}
                    >
                      <div>
                        <p className="max-w-[780px] pb-5 pr-8 text-sm sm:text-base leading-relaxed text-[#A1A1AA]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <div className="section-divider-glow" aria-hidden="true" />

        {/* Contact Section (#contact) */}
        <section id="contact" className="studio-section py-20 px-6 bg-[#111116]">
          <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Left 5 Cols: Direct Contact & Social Links */}
            <div className="lg:col-span-5 space-y-6">
              <p className="text-xs font-mono-tabular uppercase tracking-widest text-[#B79BFF]">
                Direct Channels &amp; Collaborations
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#F2EEE6] leading-tight">
                Let&apos;s Create
                <span className="block">Something Amazing</span>
              </h2>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Ready to transform your video content and grow your audience? Reach out through my
                email or social channels and let&apos;s discuss how I can help take your channel to
                the next level.
              </p>

              <div className="space-y-3 pt-2">
                {[
                  {
                    id: 'email-direct',
                    label: 'Email Address',
                    value: SOCIAL_LINKS.email,
                    href: `mailto:${SOCIAL_LINKS.email}`,
                    copyValue: SOCIAL_LINKS.email,
                  },
                  {
                    id: 'hacks-yt',
                    label: 'Hacks Editz YouTube',
                    value: '@hack_edit311',
                    href: SOCIAL_LINKS.hacksYoutube,
                    copyValue: SOCIAL_LINKS.hacksYoutube,
                  },
                  {
                    id: 'hacks-ig',
                    label: 'Hacks Editz Instagram',
                    value: '@hacker_spot311',
                    href: SOCIAL_LINKS.hacksInstagram,
                    copyValue: SOCIAL_LINKS.hacksInstagram,
                  },
                  {
                    id: 'ig-main',
                    label: 'Deergh Instagram',
                    value: '@deergh_hadiyal',
                    href: SOCIAL_LINKS.instagramUrl,
                    copyValue: SOCIAL_LINKS.instagramUrl,
                  },
                ].map((channel) => (
                  <div
                    key={channel.id}
                    className="main-glow-card flex items-center justify-between gap-3 p-4 rounded-xl bg-[#17171D] border border-[#B79BFF]/[0.08] hover:border-[#B79BFF]/40 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="text-xs text-[#A1A1AA]">{channel.label}</div>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={
                          channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'
                        }
                        className="text-sm sm:text-base font-semibold text-[#F2EEE6] hover:text-[#B79BFF] truncate block transition-colors"
                      >
                        {channel.value}
                      </a>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyText(channel.id, channel.copyValue)}
                        className="px-3 py-1.5 text-xs font-medium text-[#F2EEE6] hover:text-[#F2EEE6] bg-[#F2EEE6]/[0.05] hover:bg-[#F2EEE6]/[0.1] rounded-md transition-colors inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        {copiedKey === channel.id ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#B79BFF]" />
                            <span className="text-[#B79BFF]">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                      <a
                        href={channel.href}
                        target={channel.href.startsWith('mailto:') ? undefined : '_blank'}
                        rel={
                          channel.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'
                        }
                        className="p-2 text-[#F2EEE6] hover:text-[#F2EEE6] bg-[#F2EEE6]/[0.05] hover:bg-[#F2EEE6]/[0.1] rounded-md transition-colors"
                        aria-label={`Open ${channel.label}`}
                      >
                        {channel.href.startsWith('mailto:') ? (
                          <Mail className="w-4 h-4" />
                        ) : (
                          <ExternalLink className="w-4 h-4" />
                        )}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right 7 Cols: Interactive Project Brief Builder */}
            <div className="main-glow-card lg:col-span-7 bg-[#17171D] border border-[#B79BFF]/10 rounded-2xl p-6 sm:p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <div className="text-xs font-mono-tabular text-[#B79BFF]">
                    Interactive Project Planner
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#F2EEE6]">
                    Start a Project With Deergh
                  </h3>
                </div>
                <span className="text-xs font-mono-tabular text-[#A1A1AA]">
                  Email draft — sent only by you
                </span>
              </div>

              <form
                ref={projectBriefFormRef}
                onSubmit={handleProjectBriefSubmit}
                noValidate
                className="space-y-6"
              >
                <div>
                  <label className="block text-xs font-mono-tabular text-[#A1A1AA] mb-2">
                    01. Select Editing Style
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {EXPERIENCE_PILLARS.map((exp) => (
                      <button
                        key={exp.title}
                        type="button"
                        aria-pressed={selectedFormatTag === exp.title}
                        onClick={() => setSelectedFormatTag(exp.title)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer truncate ${
                          selectedFormatTag === exp.title
                            ? 'bg-[#B79BFF] text-[#111116] border-[#B79BFF] font-semibold'
                            : 'bg-[#17171D] text-[#F2EEE6] border-[#B79BFF]/10 hover:border-[#B79BFF]/25'
                        }`}
                      >
                        {exp.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-tabular text-[#A1A1AA] mb-2">
                    02. Select Project Type
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                    {SERVICES.map((s) => (
                      <button
                        key={s.title}
                        type="button"
                        aria-pressed={selectedServiceType === s.title}
                        onClick={() => setSelectedServiceType(s.title)}
                        className={`px-3 py-2.5 text-xs font-medium rounded-lg border text-left transition-colors cursor-pointer truncate ${
                          selectedServiceType === s.title
                            ? 'bg-[#F2EEE6] text-[#111116] border-[#B79BFF] font-semibold'
                            : 'bg-[#17171D] text-[#F2EEE6] border-[#B79BFF]/10 hover:border-[#B79BFF]/25'
                        }`}
                      >
                        {s.title}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="video-format"
                    className="block text-xs font-mono-tabular text-[#A1A1AA] mb-2"
                  >
                    03. Video Format
                  </label>
                  <select
                    id="video-format"
                    value={videoFormat}
                    onChange={(event) => setVideoFormat(event.target.value)}
                    className="project-field"
                  >
                    <option>9:16 vertical</option>
                    <option>16:9 landscape</option>
                    <option>1:1 square</option>
                    <option>Other / discuss</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-mono-tabular text-[#A1A1AA] mb-2">
                      04. Number of Videos
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {(
                        [
                          { val: '4', label: '4 Videos' },
                          { val: '12', label: '12 Videos' },
                          { val: '24', label: '24+ Videos' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.val}
                          type="button"
                          aria-pressed={monthlyVolume === opt.val}
                          onClick={() => setMonthlyVolume(opt.val)}
                          className={`py-2 px-3 text-xs font-mono-tabular rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                            monthlyVolume === opt.val
                              ? 'bg-[#B79BFF] text-[#111116] border-[#B79BFF] font-semibold'
                              : 'bg-[#17171D] text-[#F2EEE6] border-[#B79BFF]/10 hover:border-[#B79BFF]/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono-tabular text-[#A1A1AA] mb-2">
                      05. Schedule Preference
                    </label>
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        aria-pressed={turnaroundSpeed === 'standard'}
                        onClick={() => setTurnaroundSpeed('standard')}
                        className={`py-2 px-3 text-xs font-mono-tabular rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          turnaroundSpeed === 'standard'
                            ? 'bg-[#F2EEE6] text-[#111116] border-[#B79BFF] font-semibold'
                            : 'bg-[#17171D] text-[#F2EEE6] border-[#B79BFF]/10 hover:border-[#B79BFF]/25'
                        }`}
                      >
                        Discuss schedule
                      </button>
                      <button
                        type="button"
                        aria-pressed={turnaroundSpeed === 'priority'}
                        onClick={() => setTurnaroundSpeed('priority')}
                        className={`py-2 px-3 text-xs font-mono-tabular rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                          turnaroundSpeed === 'priority'
                            ? 'bg-[#B79BFF] text-[#111116] border-[#B79BFF] font-semibold'
                            : 'bg-[#17171D] text-[#F2EEE6] border-[#B79BFF]/10 hover:border-[#B79BFF]/25'
                        }`}
                      >
                        Ask about priority
                      </button>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="creator-name"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Your Name / Brand <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="creator-name"
                      name="client-name"
                      type="text"
                      autoComplete="name"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Your name or studio"
                      required
                      className="project-field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="creator-email"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Contact Email <span aria-hidden="true">*</span>
                    </label>
                    <input
                      id="creator-email"
                      name="client-email"
                      type="email"
                      autoComplete="email"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="project-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="creator-channel"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Channel Link or Handle
                    </label>
                    <input
                      id="creator-channel"
                      name="channel"
                      type="text"
                      value={clientChannel}
                      onChange={(e) => setClientChannel(e.target.value)}
                      placeholder="@yourchannel or link"
                      className="project-field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="video-duration"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Target Video Duration
                    </label>
                    <input
                      id="video-duration"
                      name="video-duration"
                      type="text"
                      value={videoDuration}
                      onChange={(e) => setVideoDuration(e.target.value)}
                      placeholder="e.g. 30 seconds"
                      className="project-field"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="raw-footage-duration"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Raw Footage Duration
                    </label>
                    <input
                      id="raw-footage-duration"
                      name="raw-footage-duration"
                      type="text"
                      value={rawFootageDuration}
                      onChange={(e) => setRawFootageDuration(e.target.value)}
                      placeholder="e.g. 45 minutes"
                      className="project-field"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="budget-package"
                      className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                    >
                      Budget / Package
                    </label>
                    <select
                      id="budget-package"
                      name="budget-package"
                      value={budgetPackage}
                      onChange={(event) => setBudgetPackage(event.target.value)}
                      className="project-field"
                    >
                      <option>Discuss during inquiry</option>
                      {PRICING_PACKAGES.map((offer) => (
                        <option key={offer.name} value={`${offer.name} — ${offer.price}`}>
                          {offer.name} — {offer.price}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="editing-requirements"
                    className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                  >
                    Editing Requirements
                  </label>
                  <textarea
                    id="editing-requirements"
                    name="editing-requirements"
                    rows={3}
                    value={editingRequirements}
                    onChange={(e) => setEditingRequirements(e.target.value)}
                    placeholder="Captions, sound design, color grading, motion graphics, or other requested elements"
                    className="project-field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="reference-links"
                    className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                  >
                    Reference Links
                  </label>
                  <textarea
                    id="reference-links"
                    name="reference-links"
                    rows={2}
                    value={referenceLinks}
                    onChange={(e) => setReferenceLinks(e.target.value)}
                    placeholder="Paste any reference URLs, one per line"
                    className="project-field"
                  />
                </div>

                <div>
                  <label
                    htmlFor="project-notes"
                    className="block text-xs font-mono-tabular text-[#A1A1AA] mb-1.5"
                  >
                    Project Description <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="project-notes"
                    name="project-description"
                    rows={3}
                    value={projectNotes}
                    onChange={(e) => setProjectNotes(e.target.value)}
                    placeholder="Share your goals, audience, delivery needs, and any important context."
                    required
                    className="project-field"
                  />
                </div>

                <div className="pt-4 border-t border-[#B79BFF]/10 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handleCopyProjectBrief}
                    className="site-button cta-fill-button px-5 py-3 text-sm font-semibold bg-[#B79BFF] text-[#111116] rounded-lg hover:bg-[#A1A1AA] transition-colors inline-flex items-center gap-2 cursor-pointer whitespace-nowrap"
                  >
                    {copiedKey === 'project-brief' ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Brief Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        <span>Copy Project Brief</span>
                      </>
                    )}
                  </button>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="site-button site-button-primary cta-fill-button px-5 py-3 text-sm font-semibold rounded-lg inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Submit Project Brief</span>
                    </button>

                    <a
                      href={SOCIAL_LINKS.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="site-button cta-fill-button px-5 py-3 text-sm font-semibold text-[#F2EEE6] bg-[#F2EEE6]/[0.06] hover:bg-[#F2EEE6]/[0.12] border border-[#B79BFF]/15 rounded-lg transition-colors inline-flex items-center gap-2 whitespace-nowrap"
                    >
                      <span>Instagram DM</span>
                      <ArrowUpRight className="w-4 h-4 text-[#B79BFF]" />
                    </a>
                  </div>
                </div>
                <p className="project-brief-status" role="status" aria-live="polite">
                  {projectBriefStatus || copyNotice}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#111116] border-t border-[#B79BFF]/[0.08] py-8 px-6 text-center text-xs text-[#A1A1AA] no-print">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Deergh Hadiyal | Video Editor &amp; Content Creator | All rights reserved</p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-[#F2EEE6]">
            <a
              href={`mailto:${SOCIAL_LINKS.email}`}
              className="hover:text-[#B79BFF] transition-colors"
            >
              {SOCIAL_LINKS.email}
            </a>
            <a
              href={SOCIAL_LINKS.hacksYoutube}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B79BFF] transition-colors"
            >
              Hacks Editz YouTube
            </a>
            <a
              href={SOCIAL_LINKS.hacksInstagram}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B79BFF] transition-colors"
            >
              Hacks Editz Instagram
            </a>
            <a
              href={SOCIAL_LINKS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B79BFF] transition-colors"
            >
              Deergh Instagram
            </a>
          </div>
        </div>
      </footer>

      {/* Fullscreen Lightbox Modal for 9:16 Portrait Video Showcase & Timeline Breakdown */}
      {selectedVideo && (
        <div
          className="fixed inset-0 z-50 bg-[#111116]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto no-print"
          role="dialog"
          aria-modal="true"
          aria-label={selectedVideo.title}
        >
          <div className="w-full max-w-[1040px] bg-[#111116] border border-[#B79BFF]/15 rounded-2xl overflow-hidden shadow-2xl my-auto">
            <div className="px-6 py-4 border-b border-[#B79BFF]/10 flex items-center justify-between gap-4 bg-[#111116]">
              <div className="min-w-0">
                <div className="text-xs font-mono-tabular text-[#B79BFF]">
                  {selectedVideo.categoryLabel} · {selectedVideo.fps}
                </div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-[#F2EEE6] truncate">
                  {selectedVideo.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVideo(null)}
                className="p-2 text-[#F2EEE6] hover:text-[#F2EEE6] bg-[#F2EEE6]/5 hover:bg-[#F2EEE6]/15 rounded-lg transition-colors cursor-pointer shrink-0"
                aria-label="Close video inspector"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: 16:9 Widescreen Player */}
              <div className="lg:col-span-7 bg-[#111116] flex flex-col items-center justify-center p-5">
                <div
                  style={{
                    aspectRatio: selectedVideo.aspect === '9:16' ? '9 / 16' : '16 / 9',
                  }}
                  className={`relative ${
                    selectedVideo.aspect === '9:16'
                      ? 'h-[min(70vh,780px)] w-auto max-w-full'
                      : 'w-full aspect-video'
                  } rounded-[18px] overflow-hidden border border-[#B79BFF]/15 shadow-2xl bg-[#111116]`}
                >
                  {customEmbeds[selectedVideo.id] ? (
                    <iframe
                      src={customEmbeds[selectedVideo.id]}
                      title={selectedVideo.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <>
                      <video
                        src={selectedVideo.videoSrc}
                        poster={selectedVideo.thumbnail}
                        autoPlay
                        muted={isMutedPreview}
                        loop
                        playsInline
                        className={`w-full h-full ${
                          selectedVideo.fit === 'contain' ? 'object-contain' : 'object-cover'
                        }`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#111116]/85 via-transparent to-[#111116]/30 pointer-events-none" />

                      <div className="absolute top-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono-tabular text-[#F2EEE6]">
                        <span className="bg-[#111116]/75 px-2.5 py-1 rounded-full border border-[#B79BFF]/10">
                          {selectedVideo.aspect} MASTER
                        </span>
                        <button
                          type="button"
                          onClick={() => setIsMutedPreview((m) => !m)}
                          className="p-2 bg-[#111116]/75 rounded-full border border-[#B79BFF]/10 text-[#F2EEE6] hover:text-[#B79BFF] cursor-pointer"
                          aria-label={isMutedPreview ? 'Unmute video' : 'Mute video'}
                        >
                          {isMutedPreview ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5 text-[#B79BFF]" />
                          )}
                        </button>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 bg-[#111116]/80 backdrop-blur-sm border border-[#B79BFF]/10 rounded-xl p-3 pointer-events-none">
                        <div className="text-[10px] font-mono-tabular text-[#B79BFF] mb-0.5">
                          {selectedVideo.timelineMarkers[activeMarkerIdx]?.time} ·{' '}
                          {selectedVideo.timelineMarkers[activeMarkerIdx]?.label}
                        </div>
                        <p className="text-xs text-[#F2EEE6] leading-snug">
                          {selectedVideo.timelineMarkers[activeMarkerIdx]?.detail}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right 5 Cols: Cut-by-Cut Timeline Breakdown & Live Video Embedder */}
              <div className="lg:col-span-5 p-6 bg-[#111116] border-l border-[#B79BFF]/10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <div className="text-xs font-mono-tabular text-[#B79BFF] mb-1">
                      {selectedVideo.aspect} portfolio video · Muted looping preview
                    </div>
                    <h4 className="font-display text-lg font-bold text-[#F2EEE6]">
                      Video Details
                    </h4>
                  </div>

                  <div className="space-y-2.5">
                    {selectedVideo.timelineMarkers.map((marker, idx) => (
                      <button
                        key={marker.time}
                        type="button"
                        onClick={() => {
                          setActiveMarkerIdx(idx);
                          setPlayheadProgress((idx + 1) * 25);
                        }}
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          activeMarkerIdx === idx
                            ? 'bg-[#B79BFF]/10 border-[#B79BFF] text-[#F2EEE6]'
                            : 'bg-[#17171D] border-[#B79BFF]/10 text-[#F2EEE6] hover:border-[#B79BFF]/25'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs font-mono-tabular text-[#B79BFF] mb-1">
                          <span>{marker.time}</span>
                          <span>Cut 0{idx + 1}</span>
                        </div>
                        <div className="text-sm font-semibold text-[#F2EEE6] mb-1">
                          {marker.label}
                        </div>
                        <div className="text-xs text-[#A1A1AA] leading-relaxed">
                          {marker.detail}
                        </div>
                      </button>
                    ))}
                  </div>

                  {/* Scrubber & Custom YouTube Short URL Loader */}
                  <div className="pt-3 border-t border-[#B79BFF]/10 space-y-3">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setIsPlayingPreview((p) => !p)}
                        className="px-3 py-1.5 text-xs font-mono-tabular font-semibold bg-[#B79BFF] text-[#111116] rounded cursor-pointer whitespace-nowrap"
                      >
                        {isPlayingPreview ? 'Pause Scrubber' : 'Resume Scrubber'}
                      </button>
                      <div className="flex-1 h-2 bg-[#F2EEE6]/10 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#B79BFF] transition-all duration-400"
                          style={{ width: `${playheadProgress}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono-tabular text-[#A1A1AA]">
                        {selectedVideo.duration}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                      <input
                        type="text"
                        value={customYoutubeInput}
                        onChange={(e) => setCustomYoutubeInput(e.target.value)}
                        placeholder="Paste any YouTube Short URL..."
                        className="flex-1 px-3 py-1.5 text-xs bg-[#17171D] border border-[#B79BFF]/15 rounded text-[#F2EEE6] placeholder:text-[#A1A1AA]/60 focus:outline-none focus:border-[#B79BFF]"
                      />
                      <button
                        type="button"
                        onClick={() => handleApplyCustomEmbed(selectedVideo.id)}
                        className="px-3.5 py-1.5 text-xs font-semibold bg-[#B79BFF] text-[#111116] rounded hover:bg-[#A1A1AA] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Load 9:16 Short
                      </button>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#B79BFF]/10">
                  <a
                    href={selectedVideo.defaultYoutubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 px-4 text-xs font-semibold bg-[#B79BFF] text-[#111116] rounded-lg hover:bg-[#A1A1AA] transition-colors inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Visit HACKS EDITZ on YouTube (@hack_edit311)</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Original PDF Preview Modal */}
      {isDossierOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#111116]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Deergh Hadiyal PDF Portfolio Preview"
        >
          <div className="w-full max-w-[1100px] bg-[#111116] border border-[#B79BFF]/15 rounded-2xl overflow-hidden shadow-2xl my-auto">
            <div className="px-6 py-4 bg-[#111116] border-b border-[#B79BFF]/10 flex items-center justify-between gap-4 no-print">
              <div className="text-xs font-mono-tabular text-[#B79BFF]">
                DEERGH_HADIYAL_VIDEO_EDITOR_RESUME.PDF · ORIGINAL PDF
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={PORTFOLIO_PDF_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 py-1.5 text-xs font-semibold bg-[#F2EEE6]/10 hover:bg-[#F2EEE6]/20 text-[#F2EEE6] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open PDF</span>
                </a>
                <a
                  href={PORTFOLIO_PDF_URL}
                  download="Deergh_Hadiyal_Video_Editor_Resume.pdf"
                  className="px-3.5 py-1.5 text-xs font-semibold bg-[#B79BFF] hover:bg-[#A1A1AA] text-[#111116] rounded-lg inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsDossierOpen(false)}
                  className="p-1.5 text-[#F2EEE6] hover:text-[#F2EEE6] bg-[#F2EEE6]/5 rounded-lg cursor-pointer"
                  aria-label="Close dossier preview"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <iframe
              src={PORTFOLIO_PDF_URL}
              title="Original Deergh Hadiyal video editor resume PDF"
              className="block h-[78vh] w-full border-0 bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
}

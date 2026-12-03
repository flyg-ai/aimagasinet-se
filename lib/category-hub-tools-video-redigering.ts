/**
 * Verktygsprofiler för /ai-verktyg/video-redigering — utskild ur ai-video
 * (2026-12-03) för att skilja videoredigering/klippning från videoproduktion.
 * Mergas in i REVIEW_KNOWN av lib/review-profiles.ts. Pris och fakta verifierat
 * mot respektive tjänsts egen prissida 2026-12-03.
 */
import type { ReviewProfile } from './review-profiles';

export const CATEGORY_HUB_REVIEW_KNOWN_VIDEO_REDIGERING: Record<string, Partial<ReviewProfile>> = {
  submagic: {
    logo: 'bg-fuchsia-600',
    ctaName: 'Submagic',
    fallbackUrl: 'https://submagic.co',
    company: 'Submagic',
    model: 'Iris',
    useCases: ['Textning av långa poddinspelningar', 'Magic Clips kortklipp', 'Snabb AI-redigering för TikTok/Reels/Shorts'],
    tags: ['AI-captions', 'Magic Clips', 'Kortformat', 'Automatisk redigering'],
    pros: ['Mycket snabb väg från rå inspelning till publiceringsklart klipp', 'Stark automatisk captioning'],
    cons: ['Ingen egen tidslinje för att bygga video från grunden', 'Saknar realtidssamarbete för team'],
    offer: { title: 'Starter från 12 USD/mån (årsvis)', price: 'Starter 19 USD/mån · Pro 39 USD/mån (månadsvis)', bestFor: 'Kortklipp ur långa inspelningar' },
    label: 'Bäst för Magic Clips',
    score: 8.6,
  },
  opusclip: {
    logo: 'bg-violet-600',
    ctaName: 'OpusClip',
    fallbackUrl: 'https://www.opus.pro',
    company: 'OpusClip',
    model: 'ClipAnything',
    useCases: ['Klippa poddar och YouTube-videor till kortformat', 'Hitta virala ögonblick i långt källmaterial', 'Teamarbete kring återkommande kortklippsproduktion'],
    tags: ['ClipAnything', 'Viralitetspoäng', 'Multi-speaker', 'B-roll'],
    pros: ['Träffsäker AI-klippning som sparar manuell genomgångstid', 'Viralitetspoäng ger snabb prioritering bland förslag'],
    cons: ['Kreditbaserad prissättning är svårare att överblicka än ett rent abonnemang', 'De bästa teamfunktionerna kräver Pro eller högre'],
    offer: { title: 'Gratisnivå finns', price: 'Starter 15 USD/mån · Pro 29 USD/mån', bestFor: 'Poddare och YouTubers som klipper långt källmaterial' },
    label: 'Bäst för virala klipp',
    score: 8.7,
  },
  veed: {
    logo: 'bg-blue-600',
    ctaName: 'VEED',
    fallbackUrl: 'https://www.veed.io',
    company: 'VEED.IO Ltd.',
    model: 'VEED Fabric AI',
    founded: 2018,
    hq: 'London, Storbritannien',
    useCases: ['Bygga video från grunden med flera spår', 'Undertextning och flerspråkig lokalisering', 'Marknadsföringsklipp med AI-genererade inslag'],
    tags: ['Tidslinjeredigering', 'AI-röster', '50+ språk', '4K-export'],
    pros: ['Bredare funktionsyta än renodlade klippverktyg — fungerar som fullständig redigerare', 'Inbyggd flerspråkig översättning och dubbning'],
    cons: ['Gratisnivån begränsar videolängd', 'Pris per redigerar-konto gör det dyrare för större team'],
    offer: { title: 'Gratisnivå finns', price: 'Creator 25 USD/mån · Pro 45 USD/mån (per konto)', bestFor: 'Fullständig redigering med flerspråkig textning' },
    label: 'Bäst fullständig redigerare',
    score: 8.4,
  },
  clipchamp: {
    logo: 'bg-sky-600',
    ctaName: 'Clipchamp',
    fallbackUrl: 'https://clipchamp.com',
    company: 'Microsoft',
    model: 'Clipchamp AI',
    useCases: ['Enkel klippning och textning för Microsoft 365-användare', 'Snabba interna videor på jobbet eller i skolan', 'Nybörjarvänlig video utan separat inköp'],
    tags: ['Gratis', 'AI-undertexter', 'Microsoft 365', 'AI-röstpålägg'],
    pros: ['Ovanligt generös gratisnivå, inklusive AI-funktioner utan vattenstämpel', 'Ingår i Microsoft 365-abonnemang många redan betalar för'],
    cons: ['Saknar innehållsdriven AI-klippning som Submagic/OpusClip erbjuder', 'Full AI-videoskapande på jobb/skola kräver separat Copilot-licens'],
    offer: { title: 'Gratis grundversion', price: 'Gratis · Premium ingår i Microsoft 365', bestFor: 'Den som redan har Microsoft 365' },
    label: 'Bäst gratisalternativ',
    score: 7.6,
  },
};

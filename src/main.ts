import {
  Scene, PerspectiveCamera, WebGLRenderer, SRGBColorSpace,
  ACESFilmicToneMapping, PCFSoftShadowMap, Color, FogExp2, Raycaster, Vector2
} from 'three';
import { createControls } from './controls';
import { buildGallery } from './gallery';
import { ExhibitViewer } from './exhibit-viewer';
import type { ArtworkMeta } from './types';
import type { ExhibitManifest } from './exhibit-types';

async function fetchMetadata(): Promise<ArtworkMeta[]> {
  const url = `${import.meta.env.BASE_URL}metadata.json`;
  const r = await fetch(url);
  return r.ok ? r.json() : [];
}

// ── Halloween palette definitions ────────────────────────────────────────────
const DAY = {
  bg:         new Color(0x1a1020), // dusk purple
  fogDensity: 0.014,
  ambInt:     0.32,
  hemiInt:    0.28,
  sunInt:     0.22,
  nightInt:   0.35,
  techInt:    0.8,
  washInt:    0.55,
  exposure:   1.35,
};
const NIGHT = {
  bg:         new Color(0x07040c), // haunted night
  fogDensity: 0.024,
  ambInt:     0.10,
  hemiInt:    0.08,
  sunInt:     0.03,
  nightInt:   1.4,
  techInt:    2.6,
  washInt:    1.6,
  exposure:   1.05,
};

function lerp(a: number, b: number, t: number) { return a + (b - a) * t; }

// ── Day/Night toggle button (fully inline styles) ─────────────────────────────
function createDayNightButton(onToggle: (isNight: boolean) => void): HTMLButtonElement {
  const btn = document.createElement('button');
  Object.assign(btn.style, {
    position:       'fixed',
    top:            '14px',
    right:          '14px',
    zIndex:         '500',
    background:     'rgba(22,24,29,0.88)',
    color:          '#e7e7ea',
    border:         '1px solid rgba(255,255,255,0.14)',
    borderRadius:   '8px',
    padding:        '8px 14px',
    fontSize:       '13px',
    fontWeight:     '600',
    fontFamily:     'Inter, system-ui, Arial',
    cursor:         'pointer',
    backdropFilter: 'blur(6px)',
    display:        'flex',
    alignItems:     'center',
    gap:            '6px',
    transition:     'border-color 0.2s',
    userSelect:     'none',
  });
  let night = true;
  btn.innerHTML = '👻 <span>Haunt Mode</span>';

  btn.addEventListener('click', () => {
    night = !night;
    btn.innerHTML = night ? '👻 <span>Haunt Mode</span>' : '🎃 <span>Dusk Mode</span>';
    onToggle(night);
  });
  btn.addEventListener('mouseenter', () => { btn.style.borderColor = '#5ab0ff'; });
  btn.addEventListener('mouseleave', () => { btn.style.borderColor = 'rgba(255,255,255,0.14)'; });

  document.body.appendChild(btn);
  return btn;
}

// ─────────────────────────────────────────────────────────────────────────────

// Map tech objects to exhibits
const techExhibitMap: Record<string, ExhibitManifest> = {
  'crt-monitor': {
    id: 'crt-monitor',
    title: 'CRT Monitor',
    wing: 'communities',
    yearsActive: [1970, 2010],
    era: '1970s-2000s',
    summary: 'Cathode Ray Tube monitors dominated displays for 50+ years with their bulky glass tubes and electron beams.',
    whyItDied: 'Too heavy, deep, and power-hungry. LCD panels were thin, light, and cheaper to manufacture.',
    whatReplacedIt: 'LCD, LED, and OLED displays',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/crt-monitor/entry.html`,
  },
  'modem': {
    id: 'dial-up-modem',
    title: '56K Dial-Up Modem',
    wing: 'communities',
    yearsActive: [1980, 2010],
    era: '1980s-2000s',
    summary: 'The iconic screeching sound of connecting to the internet through your phone line at a blazing 56 Kbps.',
    whyItDied: 'Broadband (DSL, cable) offered 100x faster speeds without tying up phone lines.',
    whatReplacedIt: 'DSL, cable internet, fiber optic, 4G/5G',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/dial-up-modem/entry.html`,
  },
  'old-computer': {
    id: 'desktop-pc',
    title: 'Desktop PC Tower',
    wing: 'communities',
    yearsActive: [1980, 2015],
    era: '1980s-2010s',
    summary: 'The beige tower PC that ran home internet, office software, and early multimedia, anchoring the dial-up and early broadband era.',
    whyItDied: 'Laptops, tablets, and smartphones took over',
    whatReplacedIt: 'Mobile devices',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/desktop-pc/entry.html`,
  },
  'router': {
    id: 'wifi-router',
    title: 'WiFi Router',
    wing: 'communities',
    yearsActive: [1997, 2020],
    era: '1990s-2020s',
    summary: 'The home Wi-Fi router that replaced Ethernet cables with wireless networking, letting multiple devices share one internet connection.',
    whyItDied: 'Still exists but modern mesh systems replaced single routers',
    whatReplacedIt: 'Mesh WiFi systems',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/wifi-router/entry.html`,
  },
  'floppy-disk': {
    id: 'floppy-disk',
    title: '3.5" Floppy Disk',
    wing: 'communities',
    yearsActive: [1980, 2010],
    era: '1980s-2000s',
    summary: 'The 3.5-inch floppy disk stored 1.44 MB of files, making it a staple for software, schoolwork, and saves before USB drives.',
    whyItDied: 'USB drives offered 1000x more storage in smaller form',
    whatReplacedIt: 'USB flash drives, cloud storage',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/floppy-disk/entry.html`,
  },
};

// Map paintings to exhibits - expanded mapping
const exhibitMap: Record<string, ExhibitManifest> = {
  '01.jpg': {
    id: 'geocities-homepage',
    title: 'Geocities Personal Homepage',
    wing: 'websites',
    yearsActive: [1994, 2009],
    era: '1990s-dialup',
    summary: 'A classic personal homepage from the Geocities era, complete with under construction GIFs, visitor counters, and rainbow dividers.',
    whyItDied: 'Yahoo acquired Geocities in 1999 and shut it down in 2009, citing business model challenges. Millions of personal pages vanished overnight.',
    whatReplacedIt: 'Social media profiles (Facebook, MySpace) replaced personal homepages as the primary means of self-expression online.',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/geocities-homepage/entry.html`,
  },
  '02.jpg': {
    id: 'aim-messenger',
    title: 'AOL Instant Messenger (AIM)',
    wing: 'messengers',
    yearsActive: [1997, 2017],
    era: '2000s-broadband-early',
    summary: 'The iconic instant messenger that defined a generation. Away messages, buddy icons, and the unforgettable door slam sound.',
    whyItDied: 'Competition from SMS, Facebook Messenger, and other platforms. AOL discontinued AIM in December 2017.',
    whatReplacedIt: 'WhatsApp, Facebook Messenger, iMessage, and Discord became the dominant messaging platforms.',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/aim-messenger/entry.html`,
  },
  '03.jpg': {
    id: 'winamp-player',
    title: 'Winamp Media Player',
    wing: 'operating-systems',
    yearsActive: [1997, 2013],
    era: '2000s-broadband-early',
    summary: 'The legendary MP3 player with customizable skins that really whipped the llama\'s ass. Defined music listening for a generation.',
    whyItDied: 'Competition from iTunes, streaming services like Spotify, and mobile devices. AOL\'s acquisition and mismanagement didn\'t help.',
    whatReplacedIt: 'Spotify, Apple Music, and YouTube became the dominant music platforms. VLC Player took over for local file playback.',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/winamp-player/entry.html`,
  },
  '04.jpg': {
    id: 'myspace-profile',
    title: 'MySpace Profile',
    wing: 'communities',
    yearsActive: [2003, 2011],
    era: '2000s-social',
    summary: 'Customize your profile with HTML/CSS, choose your Top 8 friends, and auto-play music for every visitor!',
    whyItDied: 'Facebook\'s cleaner interface and better privacy won. Plus, everyone\'s parents joined MySpace.',
    whatReplacedIt: 'Facebook became the dominant social network, followed by Instagram and Twitter.',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/myspace-profile/entry.html`,
  },
  '05.jpg': {
    id: 'napster',
    title: 'Napster File Sharing',
    wing: 'websites',
    yearsActive: [1999, 2001],
    era: '2000s',
    summary: 'The revolutionary peer-to-peer file sharing service that let 80 million users download free MP3s.',
    whyItDied: 'Sued by record companies for copyright infringement. RIAA won a $26 million judgment in 2001.',
    whatReplacedIt: 'LimeWire, Kazaa, then legal services like iTunes and Spotify',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/napster/entry.html`,
  },
  '06.jpg': {
    id: 'ask-jeeves',
    title: 'Ask Jeeves Search Engine',
    wing: 'websites',
    yearsActive: [1996, 2006],
    era: '1990s-2000s',
    summary: 'Ask your butler anything! The friendly search engine where you could ask questions in plain English.',
    whyItDied: 'Google\'s algorithm was faster and more accurate. Jeeves was fired in 2006.',
    whatReplacedIt: 'Google Search became dominant, followed by Bing',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/ask-jeeves/entry.html`,
  },
  '07.jpg': {
    id: 'msn-messenger',
    title: 'MSN Messenger',
    wing: 'messengers',
    yearsActive: [1999, 2013],
    era: '2000s',
    summary: 'The colorful instant messenger from Microsoft. Nudges, winks, and custom emoticons defined online chat.',
    whyItDied: 'Microsoft merged it into Skype in 2013 as mobile messaging took over.',
    whatReplacedIt: 'Skype, WhatsApp, Facebook Messenger',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/msn-messenger/entry.html`,
  },
  '08.jpg': {
    id: 'internet-explorer',
    title: 'Internet Explorer 6',
    wing: 'websites',
    yearsActive: [1995, 2015],
    era: '1990s-2010s',
    summary: 'The browser that dominated the web with 95% market share, then became a web developer\'s nightmare.',
    whyItDied: 'Security vulnerabilities, lack of standards support, and competition from Firefox and Chrome.',
    whatReplacedIt: 'Google Chrome, Mozilla Firefox, Microsoft Edge',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/internet-explorer/entry.html`,
  },
  '09.jpg': {
    id: 'adobe-flash',
    title: 'Adobe Flash Player',
    wing: 'websites',
    yearsActive: [1996, 2020],
    era: '1990s-2010s',
    summary: 'Powered interactive web content, games, and animations for 25 years. Constant security updates required.',
    whyItDied: 'Security flaws, mobile incompatibility (iPhone never supported it), HTML5 replaced its functionality.',
    whatReplacedIt: 'HTML5, WebGL, Unity WebGL',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/adobe-flash/entry.html`,
  },
  '10.jpeg': {
    id: 'dial-up-modem',
    title: '56K Dial-Up Modem',
    wing: 'communities',
    yearsActive: [1980, 2010],
    era: '1980s-2000s',
    summary: 'The iconic screeching sound of connecting to the internet through your phone line at a blazing 56 Kbps.',
    whyItDied: 'Broadband (DSL, cable) offered much faster speeds without tying up phone lines.',
    whatReplacedIt: 'DSL, cable internet, fiber optic, 4G/5G',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/dial-up-modem/entry.html`,
  },
  '11.jpeg': {
    id: 'livejournal',
    title: 'LiveJournal',
    wing: 'communities',
    yearsActive: [1999, 2017],
    era: '2000s',
    summary: 'The original blogging platform where users shared personal journals with custom moods and music.',
    whyItDied: 'Competition from newer blogging and social platforms eroded its Western user base; ownership shifted to Russia.',
    whatReplacedIt: 'WordPress, Tumblr, and later social media platforms',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/livejournal/entry.html`,
  },
  '12.jpeg': {
    id: 'friendster',
    title: 'Friendster',
    wing: 'communities',
    yearsActive: [2002, 2015],
    era: '2000s',
    summary: 'The first major social network with 115 million users. Paved the way for MySpace and Facebook.',
    whyItDied: 'Technical problems and slow load times drove users to MySpace, then Facebook crushed both.',
    whatReplacedIt: 'MySpace, then Facebook',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/friendster/entry.html`,
  },
  '13.jpeg': {
    id: 'netscape-navigator',
    title: 'Netscape Navigator',
    wing: 'websites',
    yearsActive: [1994, 2008],
    era: '1990s-2000s',
    summary: 'The browser that won the first browser war with 90% market share, then lost everything to Internet Explorer.',
    whyItDied: 'Microsoft bundled IE with Windows for free. Netscape couldn\'t compete and was acquired by AOL.',
    whatReplacedIt: 'Internet Explorer, then Firefox (Netscape\'s open-source successor)',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/netscape-navigator/entry.html`,
  },
  '14.jpeg': {
    id: 'realplayer',
    title: 'RealPlayer',
    wing: 'websites',
    yearsActive: [1995, 2010],
    era: '1990s-2000s',
    summary: 'Stream video over dial-up! Just wait for the endless buffering... buffering... buffering...',
    whyItDied: 'Better codecs (Flash, HTML5), faster internet made buffering obsolete, bloatware reputation.',
    whatReplacedIt: 'YouTube, Flash Video, HTML5 video',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/realplayer/entry.html`,
  },
  '15.jpeg': {
    id: 'irc-mirc',
    title: 'IRC / mIRC',
    wing: 'messengers',
    yearsActive: [1988, 2010],
    era: '1990s-2000s',
    summary: 'The original group chat. Channels, ops, kicks, bans, and ASCII art ruled the early internet.',
    whyItDied: 'Modern messaging apps offered better UX. Discord is basically IRC with a modern UI.',
    whatReplacedIt: 'Slack, Discord, Microsoft Teams',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/irc-mirc/entry.html`,
  },
  '16.jpeg': {
    id: 'bebo',
    title: 'Bebo',
    wing: 'communities',
    yearsActive: [2005, 2013],
    era: '2000s',
    summary: 'British social network where you could "Luv" profiles, customize skins, and take endless quizzes.',
    whyItDied: 'Facebook\'s global expansion crushed regional social networks. AOL bought and killed it.',
    whatReplacedIt: 'Facebook, Twitter',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/bebo/entry.html`,
  },
  '17.jpeg': {
    id: 'stumbleupon',
    title: 'StumbleUpon',
    wing: 'websites',
    yearsActive: [2002, 2018],
    era: '2000s-2010s',
    summary: 'Click Stumble! and discover random interesting websites. The original content discovery engine.',
    whyItDied: 'Social media feeds replaced random discovery. Sold and relaunched as Mix.com (also died).',
    whatReplacedIt: 'Reddit, Twitter, TikTok algorithm, YouTube recommendations',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/stumbleupon/entry.html`,
  },
  '18.jpeg': {
    id: 'digg',
    title: 'Digg',
    wing: 'websites',
    yearsActive: [2004, 2012],
    era: '2000s-2010s',
    summary: 'User-submitted stories get "dugg" to the front page. Powered a generation of internet power users.',
    whyItDied: 'Digg v4 redesign was a disaster. Users fled to Reddit. Sold for $500k after being valued at $160M.',
    whatReplacedIt: 'Reddit became the dominant social news site',
    mode: 'reconstructed',
    entry: `${import.meta.env.BASE_URL}exhibits/digg/entry.html`,
  },
};

// Painting file -> custom exhibit folder (matches public/metadata.json order)
const customExhibitFolders: Record<string, string> = {
  '01.jpg': 'geocities-homepage', '02.jpg': 'aim-messenger', '03.jpg': 'winamp-player',
  '04.jpg': 'myspace-profile', '05.jpg': 'napster', '06.jpg': 'ask-jeeves',
  '07.jpg': 'msn-messenger', '08.jpg': 'internet-explorer', '09.jpg': 'adobe-flash',
  '10.jpeg': 'dial-up-modem', '11.jpeg': 'livejournal', '12.jpeg': 'friendster',
  '13.jpeg': 'netscape-navigator', '14.jpeg': 'realplayer', '15.jpeg': 'irc-mirc',
  '16.jpeg': 'bebo', '17.jpeg': 'stumbleupon', '18.jpeg': 'digg',
  '19.jpeg': 'google-reader', '20.jpeg': 'yahoo-answers', '21.jpeg': 'vine',
  '22.jpeg': 'club-penguin', '23.jpeg': 'habbo-hotel', '24.jpeg': 'second-life',
  '25.jpeg': 'myspace-music', '26.jpeg': 'limewire', '27.jpeg': 'kazaa',
  '28.jpg': 'floppy-disk-ui', '29.jpeg': 'clippy', '30.jpeg': 'windows-xp',
  '31.jpeg': 'blackberry', '32.jpeg': 'hotmail', '33.jpeg': 'yahoo-messenger',
  '34.jpeg': 'skype-classic', '35.jpeg': 'tumblr-golden', '36.jpeg': 'orkut',
  '37.jpeg': 'hi5', '38.jpeg': 'xanga', '39.jpeg': 'delicious',
  '40.jpeg': 'flickr', '41.jpeg': 'photobucket', '42.jpeg': 'megaupload',
  '43.jpeg': 'rapidshare', '44.jpeg': 'grooveshark', '45.jpeg': 'lastfm',
  '46.jpeg': 'pandora', '47.jpeg': 'windows-media', '48.jpeg': 'itunes-classic',
  '49.jpeg': 'ipod', '50.jpeg': 'zune', '51.jpeg': 'nokia-symbian', '52.jpeg': 'palm-pilot',
  '53.jpeg': 'windows-mobile', '54.jpeg': 'mxit', '55.jpeg': 'icq', '56.jpeg': 'trillian',
  '57.jpeg': 'pidgin', '58.jpeg': 'miranda-im', '59.jpeg': 'windows-live-spaces', '60.jpeg': 'google-wave',
  '61.jpeg': 'google-buzz', '62.jpeg': 'google-plus', '63.jpeg': 'meerkat', '64.jpeg': 'periscope',
  '65.jpeg': 'snapchat-stories', '66.jpeg': 'instagram-chronological', '67.jpeg': 'twitter-fail-whale',
  '68.jpeg': 'facebook-poke', '69.jpeg': 'farmville',
  '70.jpeg': 'zynga-era', '71.jpeg': 'flash-game-portals', '72.jpeg': 'miniclip',
  '73.jpeg': 'newgrounds', '74.jpeg': 'addicting-games', '75.jpeg': 'google-plus-circles',
  '76.jpeg': 'path-app', '77.jpeg': 'draw-something', '78.jpeg': 'instagram-filters',
  '79.jpeg': 'vine-6-second', '80.jpeg': 'pinterest-boards', '81.jpeg': 'spotify-social',
  '82.jpeg': 'yik-yak', '83.jpeg': 'secret-app', '84.jpeg': 'ask-fm',
  '85.jpeg': 'snapchat-stories-origin', '86.jpeg': 'tinder-swipe', '87.jpeg': 'slack-launch',
  '88.jpeg': 'product-hunt', '89.jpeg': 'medium-early', '90.jpeg': 'periscope-live',
  '91.jpeg': 'pokemon-go', '92.jpeg': 'clubhouse-audio', '93.jpeg': 'instagram-reels',
  '94.jpeg': 'discord-servers', '95.jpeg': 'zoom-gallery', '96.jpeg': 'twitter-spaces',
  '97.jpeg': 'bereal', '98.jpeg': 'threads-launch', '99.jpeg': 'bluesky-federation',
  '100.jpeg': 'ustream',
};

function humanizeImageName(file: string): string {
  return file
    .replace(/\.[^.]+$/, '')
    .replace(/^\d+[_-]?/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

function legacyArtworkKey(file: string): string | null {
  const match = file.match(/^0*(\d+)/i);
  if (!match) return null;
  const n = parseInt(match[1], 10);
  if (Number.isNaN(n)) return null;
  const padded = String(n).padStart(2, '0');
  if (customExhibitFolders[`${padded}.jpg`]) return `${padded}.jpg`;
  if (customExhibitFolders[`${padded}.jpeg`]) return `${padded}.jpeg`;
  if (customExhibitFolders[`${n}.jpg`]) return `${n}.jpg`;
  if (customExhibitFolders[`${n}.jpeg`]) return `${n}.jpeg`;
  return null;
}

// Wire custom exhibits; fall back to the template for paintings without one yet
function ensureAllExhibitsMapped(artworks: ArtworkMeta[]) {
  artworks.forEach(artwork => {
    const legacyKey = legacyArtworkKey(artwork.file);
    const folder = customExhibitFolders[artwork.file] ?? (legacyKey ? customExhibitFolders[legacyKey] : undefined);
    const displayName = artwork.title?.trim() || humanizeImageName(artwork.file) || artwork.file;

    if (folder) {
      const existing = exhibitMap[artwork.file] ?? (legacyKey ? exhibitMap[legacyKey] : undefined);
      const yearsMatch = artwork.author?.match(/(\d{4})-(\d{4})/);
      const mapped: ExhibitManifest = {
        ...(existing && existing.id === folder ? existing : {
          id: folder,
          title: displayName,
          wing: 'websites',
          yearsActive: [parseInt(yearsMatch?.[1] || '1990'), parseInt(yearsMatch?.[2] || '2020')] as [number, number],
          era: '2000s',
          summary: `Explore ${displayName} - a piece of internet history that shaped our digital world.`,
          whyItDied: 'Technology evolved and user preferences changed over time.',
          whatReplacedIt: 'Modern alternatives with improved features and capabilities.',
          mode: 'reconstructed' as const,
        }),
        title: displayName,
        entry: `${import.meta.env.BASE_URL}exhibits/${folder}/entry.html`,
      };
      exhibitMap[artwork.file] = mapped;
      return;
    }

    if (!exhibitMap[artwork.file]) {
      const yearsMatch = artwork.author?.match(/(\d{4})-(\d{4})/);
      const years = yearsMatch ? `${yearsMatch[1]}-${yearsMatch[2]}` : '1990-2020';
      const params = new URLSearchParams({
        tech: displayName,
        years: years,
      });

      exhibitMap[artwork.file] = {
        id: displayName.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: displayName,
        wing: 'websites',
        yearsActive: [
          parseInt(yearsMatch?.[1] || '1990'),
          parseInt(yearsMatch?.[2] || '2020'),
        ],
        era: '2000s',
        summary: `Explore ${displayName} - a piece of internet history that shaped our digital world.`,
        whyItDied: 'Technology evolved and user preferences changed over time.',
        whatReplacedIt: 'Modern alternatives with improved features and capabilities.',
        mode: 'reconstructed',
        entry: `${import.meta.env.BASE_URL}exhibits/auto-exhibit.html?${params.toString()}`,
      };
    }
  });
}

// Create instructions overlay
function createInstructions() {
  const instructions = document.createElement('div');
  Object.assign(instructions.style, {
    position: 'fixed',
    bottom: '20px',
    left: '50%',
    transform: 'translateX(-50%)',
    background: 'rgba(22, 24, 29, 0.92)',
    color: '#e7e7ea',
    padding: '12px 20px',
    borderRadius: '8px',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    fontSize: '14px',
    fontFamily: 'Inter, system-ui, Arial',
    zIndex: '100',
    backdropFilter: 'blur(8px)',
    textAlign: 'center',
    animation: 'fadeIn 1s ease',
  });
  Object.assign(instructions.style, { border: '1px solid rgba(255,140,0,0.45)', boxShadow: '0 0 24px rgba(255,120,0,0.18)' });
  instructions.innerHTML = '<span style="color:#ff3a1a;text-shadow:0 0 14px rgba(255,0,0,.45)">☠ <strong>Dead Internet Museum</strong></span><br><span style="color:#ffb3a0;letter-spacing:.12em;text-transform:uppercase;font-size:12px">The Internet Never Forgets</span><br><span style="color:#d8cfc4">Wander the haunted halls — click an exhibit, then press <strong style="color:#ff7a00">Explore</strong>.</span>';
  document.body.appendChild(instructions);
  
  // Add fade-in animation
  const style = document.createElement('style');
  style.textContent = `
    @keyframes fadeIn {
      from { opacity: 0; transform: translateX(-50%) translateY(20px); }
      to { opacity: 1; transform: translateX(-50%) translateY(0); }
    }
  `;
  document.head.appendChild(style);
  
  // Auto-hide after 10 seconds
  setTimeout(() => {
    instructions.style.transition = 'opacity 0.5s';
    instructions.style.opacity = '0';
    setTimeout(() => instructions.remove(), 500);
  }, 10000);
}

function setLoadingStatus(text: string) {
  const el = document.getElementById('loading-status');
  if (el) el.textContent = text;
}

function hideLoadingScreen() {
  const el = document.getElementById('loading-screen');
  if (!el) return;
  el.classList.add('hidden');
  setTimeout(() => el.remove(), 400);
}

async function start() {
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const renderer = new WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = DAY.exposure;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;

  const scene = new Scene();
  const camera = new PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 400);

  setLoadingStatus('Loading exhibit metadata...');
  await new Promise<void>((r) => requestAnimationFrame(() => r()));
  const artworks = await fetchMetadata();
  
  // Ensure all 100 paintings have exhibits mapped
  ensureAllExhibitsMapped(artworks);
  
  const imagesBase = `${import.meta.env.BASE_URL}images`;
  setLoadingStatus('Building haunted museum...');
  await new Promise<void>((r) => requestAnimationFrame(() => r()));
  const { suggestedSpawn, bounds, colliders, proximityPoints, rooms, lightingRefs, frames, techObjects, ghosts, tickables } =
    await buildGallery(scene, { imagesBase, artworks, renderer });
  camera.position.copy(suggestedSpawn);
  
  console.log(`🎃 Dead Internet Museum loaded! ${frames?.length || 0} exhibits ready.`);
  console.log('👻 Explore 100 haunted dead-internet technologies - click, then Explore.');
  
  // Initialize exhibit viewer
  const exhibitViewer = new ExhibitViewer();

  // ── Explore prompt (shown when a painting/tech object is clicked) ──────────
  const explorePrompt = document.createElement('div');
  Object.assign(explorePrompt.style, {
    position: 'fixed',
    left: '50%',
    bottom: '72px',
    transform: 'translateX(-50%) translateY(12px)',
    background: 'rgba(22, 24, 29, 0.95)',
    color: '#e7e7ea',
    padding: '18px 20px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.14)',
    fontFamily: 'Inter, system-ui, Arial',
    zIndex: '600',
    backdropFilter: 'blur(10px)',
    minWidth: '320px',
    maxWidth: 'min(520px, calc(100vw - 32px))',
    boxShadow: '0 12px 40px rgba(0, 0, 0, 0.45)',
    display: 'none',
    opacity: '0',
    transition: 'opacity 0.2s ease, transform 0.2s ease',
  });

  explorePrompt.innerHTML = `
    <div style="display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:8px;">
      <div>
        <div id="explore-prompt-title" style="font-size:18px;font-weight:700;line-height:1.2;color:#fff;"></div>
        <div id="explore-prompt-years" style="font-size:12px;color:#9ca3af;margin-top:4px;"></div>
      </div>
      <button id="explore-prompt-close" aria-label="Close" style="background:transparent;border:none;color:#9ca3af;font-size:20px;line-height:1;cursor:pointer;padding:0 2px;">×</button>
    </div>
    <div id="explore-prompt-summary" style="font-size:14px;line-height:1.5;color:#d1d5db;margin-bottom:14px;"></div>
    <div style="display:flex;gap:10px;justify-content:flex-end;">
      <button id="explore-prompt-cancel" style="background:rgba(255,255,255,0.06);color:#e7e7ea;border:1px solid rgba(255,255,255,0.14);border-radius:8px;padding:9px 14px;font-size:13px;font-weight:600;cursor:pointer;font-family:inherit;">Cancel</button>
      <button id="explore-prompt-open" style="background:#5ab0ff;color:#0b1118;border:none;border-radius:8px;padding:9px 16px;font-size:13px;font-weight:700;cursor:pointer;font-family:inherit;">Explore</button>
    </div>
  `;
  document.body.appendChild(explorePrompt);

  const exploreTitleEl = explorePrompt.querySelector('#explore-prompt-title') as HTMLDivElement;
  const exploreYearsEl = explorePrompt.querySelector('#explore-prompt-years') as HTMLDivElement;
  const exploreSummaryEl = explorePrompt.querySelector('#explore-prompt-summary') as HTMLDivElement;
  const exploreOpenBtn = explorePrompt.querySelector('#explore-prompt-open') as HTMLButtonElement;
  const exploreCloseBtn = explorePrompt.querySelector('#explore-prompt-close') as HTMLButtonElement;
  const exploreCancelBtn = explorePrompt.querySelector('#explore-prompt-cancel') as HTMLButtonElement;

  let pendingExplore: ExhibitManifest | null = null;

  const hideExplorePrompt = () => {
    pendingExplore = null;
    explorePrompt.style.opacity = '0';
    explorePrompt.style.transform = 'translateX(-50%) translateY(12px)';
    setTimeout(() => {
      if (!pendingExplore) explorePrompt.style.display = 'none';
    }, 200);
  };

  const showExplorePrompt = (exhibit: ExhibitManifest) => {
    pendingExplore = exhibit;
    exploreTitleEl.textContent = exhibit.title;
    exploreYearsEl.textContent = `${exhibit.yearsActive[0]}–${exhibit.yearsActive[1]} • ${exhibit.era}`;
    exploreSummaryEl.textContent = exhibit.summary;
    exploreOpenBtn.textContent = 'Explore App UI';
    exploreOpenBtn.disabled = false;
    exploreOpenBtn.style.opacity = '1';
    exploreOpenBtn.style.cursor = 'pointer';
    explorePrompt.style.display = 'block';
    requestAnimationFrame(() => {
      explorePrompt.style.opacity = '1';
      explorePrompt.style.transform = 'translateX(-50%) translateY(0)';
    });
  };

  exploreCloseBtn.addEventListener('click', hideExplorePrompt);
  exploreCancelBtn.addEventListener('click', hideExplorePrompt);
  exploreOpenBtn.addEventListener('click', () => {
    if (!pendingExplore) return;
    const exhibit = pendingExplore;
    const entry = exhibit.entry || `${import.meta.env.BASE_URL}exhibits/auto-exhibit.html?tech=${encodeURIComponent(exhibit.title)}`;
    hideExplorePrompt();
    exhibitViewer.open(exhibit, entry);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && pendingExplore && !exhibitViewer.isOpen()) {
      hideExplorePrompt();
    }
  });
  
  // Raycaster for click detection
  const raycaster = new Raycaster();
  const mouse = new Vector2();

  // Collect billboard meshes (tech object name labels)
  const billboards: import('three').Object3D[] = [];
  scene.traverse((obj) => {
    if (obj.userData['isBillboard']) billboards.push(obj);
  });

  const { update, setBounds, setColliders } = createControls(
    camera,
    renderer.domElement,
    bounds,
    colliders,
    proximityPoints,
    rooms,
    billboards
  );
  setBounds(bounds);
  setColliders(colliders);

  // ── Day/Night transition state ──────────────────────────────────────────────
  let nightT     = 1.0;   // 0 = full day, 1 = full night
  let nightTarget = 1.0;
  const TRANSITION_SPEED = 0.8; // fraction per second

  createDayNightButton((isNight) => { nightTarget = isNight ? 1 : 0; });

  // Apply initial dark mode immediately
  scene.background = NIGHT.bg.clone();
  (scene.fog as FogExp2).density = NIGHT.fogDensity;
  lightingRefs.amb.intensity = NIGHT.ambInt;
  lightingRefs.hemi.intensity = NIGHT.hemiInt;
  lightingRefs.sun.intensity = NIGHT.sunInt;
  lightingRefs.nightFill.intensity = NIGHT.nightInt;
  renderer.toneMappingExposure = NIGHT.exposure;
  for (const sl of lightingRefs.techLights) sl.intensity = NIGHT.techInt;
  for (const wl of lightingRefs.pictureWashLights) wl.intensity = NIGHT.washInt;
  
  // Show instructions after a brief delay (skip when returning from an exhibit)
  const skipIntro = new URLSearchParams(window.location.search).get('skipIntro') === '1';
  if (!skipIntro) setTimeout(createInstructions, 2000);

  let horrorAudioCtx: AudioContext | null = null;
  const playHorrorSong = () => {
    try {
      horrorAudioCtx = horrorAudioCtx || new (window.AudioContext || (window as any).webkitAudioContext)();
      const ctx = horrorAudioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const now = ctx.currentTime;
      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, now);
      master.gain.exponentialRampToValueAtTime(0.18, now + 0.8);
      master.gain.exponentialRampToValueAtTime(0.0001, now + 6.5);
      master.connect(ctx.destination);

      const makeOsc = (type: OscillatorType, freq: number, detune=0, gain=0.08) => {
        const o = ctx.createOscillator(); const g = ctx.createGain();
        o.type = type; o.frequency.setValueAtTime(freq, now); o.detune.setValueAtTime(detune, now);
        g.gain.setValueAtTime(gain, now); o.connect(g); g.connect(master); o.start(now); o.stop(now + 6.6);
        return o;
      };
      // eerie drone + dissonant tones
      const o1 = makeOsc('sawtooth', 55, 0, 0.05);
      o1.frequency.exponentialRampToValueAtTime(49, now + 6);
      makeOsc('sine', 110, -7, 0.035);
      makeOsc('triangle', 164.81, 5, 0.02); // dissonant
      makeOsc('sine', 233.08, -12, 0.015); // creepy interval
      const hi = makeOsc('sine', 880, 0, 0.008);
      hi.frequency.exponentialRampToValueAtTime(660, now + 3);
      hi.frequency.exponentialRampToValueAtTime(990, now + 6);

      // noise burst (whispery)
      const bufferSize = ctx.sampleRate * 2;
      const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i=0;i<bufferSize;i++) data[i] = (Math.random()*2-1) * (1 - i/bufferSize);
      const noise = ctx.createBufferSource(); noise.buffer = buffer;
      const ng = ctx.createGain(); ng.gain.setValueAtTime(0.04, now); ng.gain.exponentialRampToValueAtTime(0.0001, now + 2.5);
      const bp = ctx.createBiquadFilter(); bp.type='bandpass'; bp.frequency.setValueAtTime(1200, now); bp.Q.setValueAtTime(0.8, now);
      noise.connect(bp); bp.connect(ng); ng.connect(master); noise.start(now); noise.stop(now + 2.6);
    } catch {}
  };

  // Click handler for paintings AND tech objects
  canvas.addEventListener('click', (event) => {
    if (exhibitViewer.isOpen()) return; // Don't process clicks when exhibit is open
    if (pendingExplore) {
      hideExplorePrompt();
      return;
    }

    // Calculate mouse position in normalized device coordinates
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    // Raycast from camera
    raycaster.setFromCamera(mouse, camera);

    // Check paintings first
    if (frames && frames.length > 0) {
      // Only check nearby paintings for performance
      const nearbyFrames = frames
        .map(f => ({ frame: f, dist: f.position.distanceTo(camera.position) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 30)
        .map(x => x.frame);

      const intersects = raycaster.intersectObjects(nearbyFrames.map(f => f.imageMesh));

      if (intersects.length > 0) {
        const clickedFrame = nearbyFrames.find(f => f.imageMesh === intersects[0].object);
        if (clickedFrame && clickedFrame.userData.artworkMeta) {
          const artwork = clickedFrame.userData.artworkMeta as ArtworkMeta;
          const exhibit = exhibitMap[artwork.file];

          if (exhibit) {
            showExplorePrompt(exhibit);
          }
          return; // Found a painting, stop checking
        }
      }
    }

    // Check tech objects if no painting was clicked
    if (techObjects && techObjects.length > 0) {
      const nearbyTech = techObjects
        .map(t => ({ ...t, dist: t.position.distanceTo(camera.position) }))
        .filter(t => t.dist < 20) // Only check tech within 20m
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 10);

      const techIntersects = raycaster.intersectObjects(nearbyTech.map(t => t.mesh));

      if (techIntersects.length > 0) {
        const clicked = nearbyTech.find(t => t.mesh === techIntersects[0].object);
        if (clicked) {
          const exhibit = techExhibitMap[clicked.techType];
          if (exhibit) {
            showExplorePrompt(exhibit);
          }
        }
        return; // Found a tech object, stop checking
      }
    }

    // Check ghosts
    if (ghosts && ghosts.length > 0) {
      const ghostMeshes: any[] = [];
      ghosts.forEach((g: any) => g.traverse((c: any) => { if (c.isMesh) ghostMeshes.push(c); }));
      const ghostHits = raycaster.intersectObjects(ghostMeshes, false);
      if (ghostHits.length > 0) {
        playHorrorSong();
      }
    }
  });
  
  // Change cursor on hover - throttled for performance (checks paintings AND tech)
  let hoverCheckTime = 0;
  canvas.addEventListener('mousemove', (event) => {
    if (exhibitViewer.isOpen() || pendingExplore) return;
    
    // Throttle hover checks to every 200ms
    const now = performance.now();
    if (now - hoverCheckTime < 200) return;
    hoverCheckTime = now;
    
    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    
    raycaster.setFromCamera(mouse, camera);
    
    let hovering = false;
    
    // Check paintings
    if (frames && frames.length > 0) {
      const nearbyFrames = frames
        .map(f => ({ frame: f, dist: f.position.distanceTo(camera.position) }))
        .sort((a, b) => a.dist - b.dist)
        .slice(0, 20)
        .map(x => x.frame);
      
      const intersects = raycaster.intersectObjects(nearbyFrames.map(f => f.imageMesh));
      hovering = intersects.length > 0;
    }
    
    // Check tech objects if not already hovering
    if (!hovering && techObjects && techObjects.length > 0) {
      const nearbyTech = techObjects
        .map(t => ({ ...t, dist: t.position.distanceTo(camera.position) }))
        .filter(t => t.dist < 15)
        .slice(0, 10);

      const techIntersects = raycaster.intersectObjects(nearbyTech.map(t => t.mesh));
      hovering = techIntersects.length > 0;
    }

    // Check ghosts
    if (!hovering && ghosts && ghosts.length > 0) {
      const ghostMeshes: any[] = [];
      ghosts.forEach((g: any) => g.traverse((c: any) => { if (c.isMesh) ghostMeshes.push(c); }));
      const ghostHits = raycaster.intersectObjects(ghostMeshes, false);
      hovering = ghostHits.length > 0;
    }

    canvas.style.cursor = hovering ? 'pointer' : 'crosshair';
  });

  window.addEventListener('resize', () => {
    renderer.setSize(window.innerWidth, window.innerHeight);
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
  });

  // Ghost proximity messages (different per ghost)
  const ghostLines = [
    '👻 I kept dial-up hidden from everyone... the screech was my lullaby.',
    '👻 They buried Flash, but I still remember every click-to-play plugin.',
    '👻 I cached your old GeoCities page... under construction, forever.',
    '👻 I was the last friend online on AIM... BRB never came back.',
    '👻 I haunt the floppy disk... 1.44MB of secrets, still unread.',
    '👻 I saw the Blue Screen once... and it stared back.',
  ];
  const ghostMessage = document.createElement('div');
  Object.assign(ghostMessage.style, {
    position: 'fixed',
    left: '50%',
    top: '18%',
    transform: 'translateX(-50%) translateY(-8px)',
    background: 'rgba(20, 10, 30, 0.92)',
    color: '#f3e8ff',
    padding: '14px 18px',
    borderRadius: '12px',
    border: '1px solid rgba(255, 120, 0, 0.45)',
    boxShadow: '0 0 24px rgba(255, 80, 0, 0.18)',
    fontFamily: 'Inter, system-ui, Arial',
    fontSize: '14px',
    fontWeight: '600',
    zIndex: '650',
    opacity: '0',
    pointerEvents: 'none',
    transition: 'opacity 0.25s ease, transform 0.25s ease',
    textAlign: 'center',
    maxWidth: 'min(90vw, 420px)',
  });
  document.body.appendChild(ghostMessage);
  let ghostMsgTimer: number | null = null;
  let lastGhostMsgAt = 0;
  const showGhostMessage = (text: string) => {
    const nowMs = performance.now();
    if (nowMs - lastGhostMsgAt < 6000) return;
    lastGhostMsgAt = nowMs;
    ghostMessage.textContent = text;
    ghostMessage.style.opacity = '1';
    ghostMessage.style.transform = 'translateX(-50%) translateY(0)';
    if (ghostMsgTimer) window.clearTimeout(ghostMsgTimer);
    ghostMsgTimer = window.setTimeout(() => {
      ghostMessage.style.opacity = '0';
      ghostMessage.style.transform = 'translateX(-50%) translateY(-8px)';
    }, 3200);
  };

  let last = performance.now();

  const loop = (now: number) => {
    const dt = Math.min((now - last) / 1000, 0.05); last = now;

    // Lazy load images for nearby paintings
    if (frames && frames.length > 0) {
      const LOAD_DISTANCE = 15; // Load images within 15 meters
      frames.forEach(frame => {
        const distance = frame.position.distanceTo(camera.position);
        if (distance < LOAD_DISTANCE && !frame.isImageLoaded()) {
          frame.loadImage();
        }
      });
    }

    // Animate Halloween ghosts + proximity message
    if (ghosts && ghosts.length > 0) {
      let nearest: any = null;
      let nearestD2 = 9; // within 3m
      ghosts.forEach((g: any, i: number) => {
        g.position.y = 0.25 + Math.sin(now * 0.0012 + (g.userData.floatOffset || 0)) * 0.12;
        g.rotation.y += dt * 0.25;
        if (g.userData.ghostLineIndex == null) g.userData.ghostLineIndex = i % ghostLines.length;
        const dx = g.position.x - camera.position.x;
        const dz = g.position.z - camera.position.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < nearestD2) { nearestD2 = d2; nearest = g; }
      });
      if (nearest) showGhostMessage(ghostLines[nearest.userData.ghostLineIndex % ghostLines.length]);
    }

    // Animate scary decor (flicker lights, glitch panels, haze, drips)
    if (tickables && tickables.length > 0) {
      tickables.forEach((t: any) => t.tick(now, dt));
    }

    // Lerp day/night transition
    if (nightT !== nightTarget) {
      nightT += (nightTarget - nightT) * Math.min(TRANSITION_SPEED * dt * 3, 1);
      if (Math.abs(nightT - nightTarget) < 0.001) nightT = nightTarget;

      const t = nightT;
      scene.background = DAY.bg.clone().lerp(NIGHT.bg, t);
      (scene.fog as FogExp2).density = lerp(DAY.fogDensity, NIGHT.fogDensity, t);
      lightingRefs.amb.intensity      = lerp(DAY.ambInt,    NIGHT.ambInt,    t);
      lightingRefs.hemi.intensity     = lerp(DAY.hemiInt,   NIGHT.hemiInt,   t);
      lightingRefs.sun.intensity      = lerp(DAY.sunInt,    NIGHT.sunInt,    t);
      lightingRefs.nightFill.intensity = lerp(DAY.nightInt,   NIGHT.nightInt,   t);
      renderer.toneMappingExposure    = lerp(DAY.exposure,   NIGHT.exposure,   t);
      // Tech-object spotlights — ramp up in Haunt Mode
      const si = lerp(DAY.techInt, NIGHT.techInt, t);
      for (const sl of lightingRefs.techLights) sl.intensity = si;
      // Room-level painting wash lights
      const wi = lerp(DAY.washInt, NIGHT.washInt, t);
      for (const wl of lightingRefs.pictureWashLights) wl.intensity = wi;
    }

    update(dt);
    renderer.render(scene, camera);
    requestAnimationFrame(loop);
  };

  setLoadingStatus('Opening the doors...');
  hideLoadingScreen();
  requestAnimationFrame(loop);
}

start();
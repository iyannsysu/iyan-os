import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  Award,
  BatteryFull,
  Bell,
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Command,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  Eye,
  FileKey2,
  FolderOpen,
  Gamepad2,
  Globe2,
  HardDrive,
  Headphones,
  Images,
  LayoutGrid,
  LockKeyhole,
  Maximize2,
  MemoryStick,
  MessageCircle,
  Minimize2,
  MonitorDot,
  Music2,
  Network,
  Play,
  Power,
  Radio,
  RotateCcw,
  Search,
  Settings,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
  TerminalSquare,
  Trophy,
  TvMinimalPlay,
  UserRound,
  Volume1,
  Volume2,
  VolumeX,
  Wifi,
  X,
  Zap,
} from 'lucide-react';
import './styles.css';

const APP_META = {
  profile: { title: 'IYAN.OS / PROFILE', shortTitle: 'Profile', subtitle: 'Personal profile', icon: UserRound, offset: { x: 60, y: -4 } },
  who: { title: 'WHO_IS_IYAN', shortTitle: 'Who is Iyan', subtitle: 'Personal folder', icon: FolderOpen, offset: { x: -55, y: 10 } },
  terminal: { title: 'IYAN_TERMINAL', shortTitle: 'Terminal', subtitle: 'Command interface', icon: Terminal, offset: { x: -20, y: 8 } },
  memories: { title: 'MEMORIES.ARCHIVE', shortTitle: 'Memories', subtitle: 'Visual archive', icon: Images, offset: { x: 20, y: 2 } },
  social: { title: 'SOCIAL_LINKS.NET', shortTitle: 'Social', subtitle: 'Connection manager', icon: Network, offset: { x: 80, y: 8 } },
  system: { title: 'SYSTEM_INFO', shortTitle: 'System info', subtitle: 'Hardware & achievements', icon: Cpu, offset: { x: -65, y: -8 } },
  game: { title: 'PLAYGROUND.EXE', shortTitle: 'Playground', subtitle: 'Gaming profile', icon: Gamepad2, offset: { x: -95, y: -25 } },
  music: { title: 'MOOD_PLAYER', shortTitle: 'Music', subtitle: 'Currently listening', icon: Music2, offset: { x: 100, y: 20 } },
  youtube: { title: 'WATCH_LATER', shortTitle: 'YouTube', subtitle: 'Favorite channels', icon: TvMinimalPlay, offset: { x: 75, y: -15 } },
  secret: { title: 'IYAN_CORE.SYS', shortTitle: 'Secret', subtitle: 'Restricted file', icon: FileKey2, offset: { x: 0, y: 0 } },
  settings: { title: 'SYSTEM SETTINGS', shortTitle: 'Settings', subtitle: 'IYAN.OS preferences', icon: Settings, offset: { x: 35, y: 10 } },
};

const DESKTOP_APPS = ['who', 'profile', 'terminal', 'memories', 'social', 'system', 'game', 'music', 'youtube'];
const PINNED_APPS = ['profile', 'terminal', 'memories', 'social'];
const BIRTH_DATE = { year: 2005, month: 2, day: 27 };

function usePersistentState(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initialValue : JSON.parse(saved);
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // The desktop still works when storage is unavailable.
    }
  }, [key, value]);

  return [value, setValue];
}

function getAge(today = new Date()) {
  let age = today.getFullYear() - BIRTH_DATE.year;
  const birthdayHasPassed = today.getMonth() > BIRTH_DATE.month
    || (today.getMonth() === BIRTH_DATE.month && today.getDate() >= BIRTH_DATE.day);
  if (!birthdayHasPassed) age -= 1;
  return age;
}

const MEMORY_ITEMS = [
  { src: '/memory-01.webp', title: 'Warm hello', note: 'A soft opening frame.' },
  { src: '/memory-02.webp', title: 'Low-battery mode', note: 'Social energy at one percent.' },
  { src: '/memory-03.webp', title: 'Pink signal', note: 'Thinking in pastel.' },
  { src: '/memory-04.webp', title: 'Crimson hour', note: 'A different kind of quiet.' },
  { src: '/memory-05.webp', title: 'Waiting mode', note: 'Somewhere between bored and curious.' },
  { src: '/memory-06.webp', title: 'Soft spot', note: 'A small archive of affection.' },
  { src: '/memory-07.webp', title: 'Resident archive', note: 'Classic survival energy.' },
  { src: '/memory-08.webp', title: 'Red protocol', note: 'Focus mode: active.' },
];

let audioContext;
function systemSound(kind = 'click') {
  try {
    audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
    const notes = kind === 'success' ? [440, 660, 880] : kind === 'boot' ? [220, 440, 620] : [540];
    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + index * 0.08;
      oscillator.type = kind === 'click' ? 'square' : 'sine';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(kind === 'click' ? 0.025 : 0.045, start);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + (kind === 'click' ? 0.045 : 0.16));
      oscillator.connect(gain).connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + 0.18);
    });
  } catch {
    // Audio is an optional enhancement.
  }
}

function BootScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const started = Date.now();
    const timer = window.setInterval(() => {
      const elapsed = Date.now() - started;
      setProgress(Math.min(100, Math.round((elapsed / 2600) * 100)));
      if (elapsed >= 2600) {
        window.clearInterval(timer);
        window.setTimeout(onComplete, 180);
      }
    }, 42);
    return () => window.clearInterval(timer);
  }, [onComplete]);

  return (
    <main className="boot-screen" aria-label="IYAN.OS startup screen">
      <div className="boot-glow" />
      <div className="boot-shell">
        <div className="boot-mark boot-mark-image" aria-hidden="true"><img src="/icon-192.png" alt="" /></div>
        <p className="boot-kicker">PERSONAL SYSTEM</p>
        <h1>IYAN<span>.OS</span></h1>
        <div className="boot-terminal" aria-live="polite">
          <p><span>01</span> Loading personality modules...</p>
          <p><span>02</span> Mounting /memories/archive...</p>
          <p><span>03</span> Syncing mood with Hindia...</p>
          <p><span>04</span> Initializing personal desktop...</p>
        </div>
        <div className="boot-progress" aria-label={`Loading ${progress}%`}><div style={{ width: `${progress}%` }} /></div>
        <div className="boot-meta"><span>BUILD 2005.03</span><span>{String(progress).padStart(3, '0')}%</span></div>
        <button className="skip-boot" onClick={onComplete}>SKIP INTRO</button>
      </div>
    </main>
  );
}

function DesktopIcon({ appId, onOpen }) {
  const app = APP_META[appId];
  const Icon = app.icon;
  return (
    <button className="desktop-icon" onClick={() => onOpen(appId)} aria-label={`Open ${app.shortTitle}`}>
      <span className={`desktop-icon-art icon-${appId}`}><Icon size={26} strokeWidth={1.7} /></span>
      <span>{appId === 'who' ? 'WHO_IS_IYAN' : app.shortTitle}</span>
    </button>
  );
}

function AppWindow({ appId, active, maximized, zIndex, onFocus, onClose, onMinimize, onMaximize, children }) {
  const app = APP_META[appId];
  const Icon = app.icon;
  const [offset, setOffset] = useState(app.offset);
  const drag = useRef(null);

  function startDrag(event) {
    if (event.target.closest('button') || maximized || window.innerWidth < 760) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, ox: offset.x, oy: offset.y };
  }

  function moveDrag(event) {
    if (!drag.current || drag.current.pointerId !== event.pointerId) return;
    setOffset({ x: drag.current.ox + event.clientX - drag.current.x, y: drag.current.oy + event.clientY - drag.current.y });
  }

  function endDrag(event) {
    if (drag.current?.pointerId === event.pointerId) drag.current = null;
  }

  return (
    <section
      className={`app-window ${active ? 'active' : ''} ${maximized ? 'maximized' : ''} app-${appId}`}
      style={{ '--window-x': `${offset.x}px`, '--window-y': `${offset.y}px`, zIndex }}
      onPointerDown={onFocus}
      aria-label={app.title}
    >
      <header className="window-bar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
        <div className="window-title">
          <span className="window-app-icon"><Icon size={14} /></span>
          <div><strong>{app.title}</strong><small>{app.subtitle}</small></div>
        </div>
        <div className="window-controls">
          <button onClick={onMinimize} aria-label="Minimize window"><Minimize2 size={13} /></button>
          <button onClick={onMaximize} aria-label={maximized ? 'Restore window' : 'Maximize window'}><Maximize2 size={12} /></button>
          <button className="window-close" onClick={onClose} aria-label="Close window"><X size={14} /></button>
        </div>
      </header>
      <div className="window-content">{children}</div>
      <footer className="window-status"><span><i className="status-light" /> SYSTEM ONLINE</span><span>IYAN.OS 2.1</span></footer>
    </section>
  );
}

function ProfileApp({ openApp }) {
  const age = getAge();
  return (
    <div className="profile-layout">
      <aside className="profile-sidebar">
        <div className="avatar-orbit profile-photo-wrap">
          <img className="profile-photo" src="/avatar.webp" alt="Iyan's profile avatar" />
          <i className="orbit-dot" />
        </div>
        <div className="profile-name">
          <span className="online-line"><i /> LOCAL USER</span>
          <h2>Iyan</h2>
          <p>27 March 2005 · {age} years old</p>
        </div>
        <div className="system-facts">
          <div><span>STATUS</span><strong>ONLINE</strong></div>
          <div><span>MODE</span><strong>CHILL</strong></div>
          <div><span>BUILD</span><strong>2005.03</strong></div>
        </div>
        <button className="folder-button" onClick={() => openApp('who')}>
          <FolderOpen size={18} /><span><strong>WHO_IS_IYAN</strong><small>Open personal file</small></span><ChevronRight size={16} />
        </button>
      </aside>

      <div className="profile-main">
        <div className="content-heading">
          <div><span className="section-index">01 / OVERVIEW</span><h3>Personal dashboard</h3></div>
          <span className="live-badge"><Activity size={13} /> LIVE</span>
        </div>
        <div className="profile-cards">
          <button className="info-card identity-card" onClick={() => openApp('who')}>
            <span className="card-number">01</span><UserRound size={21} /><span className="card-label">IDENTITY</span><strong>Iyan</strong>
            <p>Born 27 March 2005 · {age} years old. Gamer by hobby.</p><span className="card-link">VIEW FILE <ChevronRight size={13} /></span>
          </button>
          <button className="info-card game-card" onClick={() => openApp('game')}>
            <span className="card-number">02</span><Gamepad2 size={21} /><span className="card-label">PLAYGROUND</span><strong>Mobile Legends</strong>
            <p>“Main buat seru-seruan, bukan sekadar menang.”</p><span className="card-link">RUN APP <ChevronRight size={13} /></span>
          </button>
          <button className="info-card music-card" onClick={() => openApp('music')}>
            <span className="card-number">03</span><Headphones size={21} /><span className="card-label">CURRENTLY LISTENING</span><strong>Hindia</strong>
            <p>Music for certain moments.</p><span className="card-link">OPEN PLAYER <ChevronRight size={13} /></span>
          </button>
          <button className="info-card youtube-card" onClick={() => openApp('youtube')}>
            <span className="card-number">04</span><TvMinimalPlay size={21} /><span className="card-label">YOUTUBE</span><strong>Jelol · Windah</strong>
            <p>For the quiet hours with nothing to do.</p><span className="card-link">WATCH LIST <ChevronRight size={13} /></span>
          </button>
        </div>
        <div className="profile-launchers">
          <button onClick={() => openApp('terminal')}><Terminal size={15} /> Open terminal</button>
          <button onClick={() => openApp('memories')}><Images size={15} /> Browse memories</button>
          <button onClick={() => openApp('social')}><Network size={15} /> Social links</button>
        </div>
      </div>
    </div>
  );
}

function WhoApp({ onFindSecret }) {
  return (
    <div className="who-app">
      <nav className="breadcrumbs" aria-label="File location"><span>IYAN_OS</span><ChevronRight size={13} /><span>USERS</span><ChevronRight size={13} /><strong>WHO_IS_IYAN</strong></nav>
      <article className="personal-file">
        <div className="file-stamp"><Eye size={15} /> PERSONAL / READ ONLY</div>
        <p className="file-path">/users/iyan/about-me.txt</p>
        <h2>Built in<br /><em>2005.</em></h2>
        <div className="file-copy">
          <p>Gamer by hobby.</p><p>Mobile Legends by choice.</p><p>Hindia when the mood hits.</p><p>YouTube when there’s nothing to do.</p>
        </div>
        <blockquote>“That’s basically me.”</blockquote>
        <button className="secret-trigger" onClick={onFindSecret}><Search size={16} /><span>[ FIND SOMETHING HIDDEN ]</span><i /></button>
      </article>
      <aside className="file-inspector">
        <span className="inspector-label">FILE INSPECTOR</span>
        <dl><div><dt>Type</dt><dd>Human</dd></div><div><dt>Born</dt><dd>27.03.2005</dd></div><div><dt>Age</dt><dd>{getAge()}</dd></div><div><dt>Mood</dt><dd>Variable</dd></div></dl>
        <div className="file-hint"><Sparkles size={16} /><p>Some files don’t show up until you look for them.</p></div>
      </aside>
    </div>
  );
}

function GameApp() {
  return (
    <div className="game-app">
      <div className="game-hero">
        <div className="game-symbol"><Gamepad2 size={34} /><span /></div>
        <div><span className="section-index">02 / PLAYGROUND</span><h2>Mobile Legends</h2><p>MAIN GAME · CASUAL QUEUE</p></div>
        <span className="queue-status"><i /> READY</span>
      </div>
      <div className="game-grid">
        <div className="game-statement"><span>PLAYER PHILOSOPHY</span><blockquote>“Main buat seru-seruan,<br />bukan sekadar menang.”</blockquote></div>
        <div className="stat-panel">
          <div><span>PRIORITY</span><strong>FUN &gt; RANK</strong><i style={{ width: '92%' }} /></div>
          <div><span>PLAY STYLE</span><strong>ADAPTIVE</strong><i style={{ width: '76%' }} /></div>
          <div><span>VIBE</span><strong>NO PRESSURE</strong><i style={{ width: '84%' }} /></div>
        </div>
      </div>
      <div className="game-footer-strip"><Zap size={15} /> <span>SESSION NOTE</span><strong>Good games are the ones worth remembering.</strong></div>
    </div>
  );
}

function Equalizer() {
  const bars = useMemo(() => [44, 78, 56, 92, 64, 34, 84, 58, 72, 42, 88, 62, 76, 50, 68, 38], []);
  return <div className="equalizer" aria-label="Animated music visualization">{bars.map((height, index) => <i key={index} style={{ '--bar-height': `${height}%`, '--delay': `${index * -0.09}s` }} />)}</div>;
}

function MusicApp({ soundEnabled }) {
  return (
    <div className="music-app">
      <div className="album-visual"><div className="album-orb"><span>H</span><i /></div><p>MOOD SIGNAL / ACTIVE</p></div>
      <div className="player-panel">
        <span className="section-index">03 / CURRENTLY LISTENING</span><h2>Hindia</h2><p className="track-note">Music for certain moments.</p>
        <Equalizer /><div className="track-line"><i /><span>Somewhere between noise and clarity</span><time>∞</time></div>
        <div className="player-controls" aria-label="Decorative player controls">
          <button aria-label="Previous track">‹</button><button className="play-button" onClick={() => soundEnabled && systemSound('success')} aria-label="Play mood signal"><Play size={18} fill="currentColor" /></button><button aria-label="Next track">›</button>
        </div>
      </div>
    </div>
  );
}

function YouTubeApp() {
  const creators = [
    { name: 'Jelol', code: 'JL', note: 'Queued for later', color: 'cyan' },
    { name: 'Windah Basudara', code: 'WB', note: 'Always in the watchlist', color: 'violet' },
  ];
  return (
    <div className="youtube-app">
      <div className="youtube-heading"><div><span className="section-index">04 / WATCH LATER</span><h2>Favorite channels</h2></div><Radio size={23} /></div>
      <p className="youtube-intro">YouTube when there’s nothing to do — or when one video somehow becomes ten.</p>
      <div className="creator-list">
        {creators.map((creator, index) => (
          <a className={`creator-row ${creator.color}`} key={creator.name} href={`https://www.youtube.com/results?search_query=${encodeURIComponent(creator.name)}`} target="_blank" rel="noreferrer">
            <span className="creator-index">0{index + 1}</span><span className="creator-avatar">{creator.code}</span>
            <span className="creator-info"><strong>{creator.name}</strong><small>{creator.note}</small></span><span className="creator-action">OPEN CHANNEL <ExternalLink size={13} /></span>
          </a>
        ))}
      </div>
      <div className="watch-footer"><Play size={14} /> AUTOPLAY IS A LIFESTYLE CHOICE</div>
    </div>
  );
}

function MemoriesApp() {
  const [selectedIndex, setSelectedIndex] = useState(null);
  const selected = selectedIndex === null ? null : MEMORY_ITEMS[selectedIndex];
  const showPrevious = () => setSelectedIndex(index => (index - 1 + MEMORY_ITEMS.length) % MEMORY_ITEMS.length);
  const showNext = () => setSelectedIndex(index => (index + 1) % MEMORY_ITEMS.length);

  useEffect(() => {
    if (selectedIndex === null) return undefined;
    const handleKey = event => {
      if (event.key === 'Escape') setSelectedIndex(null);
      if (event.key === 'ArrowLeft') showPrevious();
      if (event.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedIndex]);

  return (
    <div className="memories-app">
      <header className="memories-heading">
        <div><span className="section-index">05 / VISUAL ARCHIVE</span><h2>Memories</h2><p>Eight frames stored locally inside IYAN.OS.</p></div>
        <span className="memory-count">08 FILES</span>
      </header>
      <div className="memory-grid">
        {MEMORY_ITEMS.map((item, index) => (
          <button className="memory-card" key={item.src} onClick={() => setSelectedIndex(index)}>
            <img src={item.src} alt={item.title} loading="lazy" />
            <span className="memory-overlay"><small>FRAME {String(index + 1).padStart(2, '0')}</small><strong>{item.title}</strong></span>
          </button>
        ))}
      </div>
      {selected && (
        <div className="memory-viewer" role="dialog" aria-modal="true" aria-label={selected.title}>
          <button className="memory-close" onClick={() => setSelectedIndex(null)} aria-label="Close memory"><X size={18} /></button>
          <button className="memory-nav memory-previous" onClick={showPrevious} aria-label="Previous memory"><ArrowLeft size={18} /></button>
          <img src={selected.src} alt={selected.title} />
          <div className="memory-caption"><span>FRAME {String(selectedIndex + 1).padStart(2, '0')} / 08</span><h3>{selected.title}</h3><p>{selected.note}</p><small>Use arrow keys to explore.</small></div>
          <button className="memory-nav memory-next" onClick={showNext} aria-label="Next memory"><ArrowRight size={18} /></button>
        </div>
      )}
    </div>
  );
}

function SocialApp({ notify }) {
  const [copied, setCopied] = useState(null);

  async function copyText(value, key, label) {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(key);
      notify(`${label} copied`, `${value} is ready to paste.`);
      window.setTimeout(() => setCopied(current => current === key ? null : current), 1800);
    } catch {
      notify('Copy unavailable', `Copy this manually: ${value}`);
    }
  }

  const connected = [
    { name: 'Facebook', icon: Globe2, handle: 'asuna.iyan', url: 'https://www.facebook.com/asuna.iyan' },
    { name: 'TikTok', icon: Music2, handle: '@satriyan2777', url: 'https://www.tiktok.com/@satriyan2777' },
    { name: 'Instagram', icon: Images, handle: '@satriyan2700', url: 'https://www.instagram.com/satriyan2700?igsh=MXp0c3podnJoZ3Z5' },
    { name: 'Discord', icon: MessageCircle, handle: 'riyannn27', copyValue: 'riyannn27' },
    { name: 'WhatsApp', icon: Smartphone, handle: '+62 821-6142-9908', url: 'https://wa.me/6282161429908' },
    { name: 'YouTube', icon: TvMinimalPlay, handle: '@iyan2727', url: 'https://youtube.com/@iyan2727?si=UZ0CSSwujNvhBP8z' },
  ];

  return (
    <div className="social-app">
      <header className="social-heading"><div><span className="section-index">06 / CONNECTIONS</span><h2>Social links</h2><p>Verified profiles and direct contact channels.</p></div><Network size={25} /></header>
      <a className="social-primary" href="https://github.com/iyannsysu" target="_blank" rel="noreferrer">
        <Database size={25} /><span><small>GITHUB / CONNECTED</small><strong>@iyannsysu</strong><em>Source code and public projects</em></span><ExternalLink size={17} />
      </a>
      <div className="social-links-grid">
        {connected.map(item => {
          const Icon = item.icon;
          const content = <><Icon size={18} /><span><small>{item.name.toUpperCase()} / CONNECTED</small><strong>{item.handle}</strong></span>{copied === item.name ? <CheckCircle2 size={15} /> : item.url ? <ExternalLink size={15} /> : <Copy size={15} />}</>;
          return item.url
            ? <a className="social-link-card" href={item.url} target="_blank" rel="noreferrer" key={item.name}>{content}</a>
            : <button className="social-link-card" type="button" onClick={() => copyText(item.copyValue, item.name, item.name)} key={item.name}>{content}</button>;
        })}
      </div>
      <button className="share-address" onClick={() => copyText('https://iyan-os.vercel.app', 'website', 'Website address')}>{copied === 'website' ? <CheckCircle2 size={16} /> : <Copy size={16} />} {copied === 'website' ? 'ADDRESS COPIED' : 'COPY WEBSITE ADDRESS'}</button>
    </div>
  );
}

function TerminalApp({ openApp, findSecret, setSound, soundEnabled, setTheme }) {
  const [history, setHistory] = useState([
    { type: 'system', text: 'IYAN.OS Terminal v2.1 — secure local session' },
    { type: 'system', text: 'Type “help” to list available commands.' },
  ]);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [history]);

  function output(lines) {
    setHistory(current => [...current, ...lines.map(text => ({ type: 'output', text }))]);
  }

  function execute(raw) {
    const command = raw.trim();
    if (!command) return;
    const [base, ...args] = command.toLowerCase().split(/\s+/);
    setHistory(current => [...current, { type: 'command', text: command }]);
    setInput('');

    const openCommands = { about: 'who', games: 'game', game: 'game', music: 'music', youtube: 'youtube', memories: 'memories', socials: 'social', social: 'social', system: 'system', settings: 'settings' };
    if (openCommands[base]) {
      output([`Opening ${APP_META[openCommands[base]].title}...`]);
      window.setTimeout(() => openApp(openCommands[base]), 180);
      return;
    }

    switch (base) {
      case 'help':
        output(['AVAILABLE COMMANDS', 'about · games · music · youtube · memories', 'socials · system · settings · secret · contact', 'whoami · birthday · neofetch · date · ls · pwd', 'theme default|deep|mono · sound on|off · clear']);
        break;
      case 'whoami':
        output(['iyan', `Born 27 March 2005 · ${getAge()} years old · gamer by hobby · currently online`]);
        break;
      case 'birthday':
        output([`27 March 2005 · ${getAge()} years old`, 'Age is calculated automatically by IYAN.OS.']);
        break;
      case 'contact':
        output(['GitHub: @iyannsysu', 'Instagram: @satriyan2700', 'TikTok: @satriyan2777', 'Discord: riyannn27', 'YouTube: @iyan2727', 'Run “socials” to open every verified link.']);
        break;
      case 'ls':
        output(['profile/  memories/  socials.net  playground.exe', 'music.player  youtube.list  system.info  secret.locked']);
        break;
      case 'pwd':
        output(['/home/iyan']);
        break;
      case 'neofetch':
        output(['IYAN.OS 2.1 / BUILD 2005.03', 'Host: iyan-os.vercel.app', 'Shell: iyan-terminal', 'Theme: Cyan Violet / Dark', 'Packages: 11 interactive apps', 'Status: CHILL']);
        break;
      case 'date':
        output([new Intl.DateTimeFormat('id-ID', { dateStyle: 'full', timeStyle: 'medium' }).format(new Date())]);
        break;
      case 'theme':
        if (['default', 'deep', 'mono'].includes(args[0])) { setTheme(args[0]); output([`Wallpaper theme changed to ${args[0]}.`]); }
        else output(['Usage: theme default|deep|mono']);
        break;
      case 'sound':
        if (args[0] === 'on') { setSound(true); output(['System sound enabled.']); }
        else if (args[0] === 'off') { setSound(false); output(['System sound muted.']); }
        else output([`Sound is currently ${soundEnabled ? 'ON' : 'OFF'}. Try: sound on`]);
        break;
      case 'secret':
        output(['Scanning hidden sectors...']);
        window.setTimeout(findSecret, 280);
        break;
      case 'clear':
        setHistory([]);
        break;
      case 'sudo':
        output(['Nice try. Iyan already owns this system.']);
        break;
      default:
        output([`Command not found: ${base}`, 'Type “help” for available commands.']);
    }
  }

  return (
    <div className="terminal-app" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-toolbar"><span><i /> LOCALHOST</span><span>UTF-8</span></div>
      <div className="terminal-output" ref={scrollRef}>
        {history.map((line, index) => (
          <p className={line.type} key={`${line.text}-${index}`}>{line.type === 'command' && <span>iyan@iyan-os:~$ </span>}{line.text}</p>
        ))}
        <form onSubmit={event => { event.preventDefault(); execute(input); }}>
          <label htmlFor="terminal-command">iyan@iyan-os:~$</label>
          <input id="terminal-command" ref={inputRef} value={input} onChange={event => setInput(event.target.value)} autoComplete="off" spellCheck="false" autoFocus />
          <i />
        </form>
      </div>
      <div className="terminal-shortcuts"><span>QUICK RUN</span>{['help', 'neofetch', 'memories', 'secret'].map(item => <button key={item} onClick={() => execute(item)}>{item}</button>)}</div>
    </div>
  );
}

function SystemInfoApp({ achievements, uptime, installApp, canInstall }) {
  const completed = achievements.length;
  return (
    <div className="system-info-app">
      <header className="system-info-heading"><div><span className="section-index">07 / SYSTEM INFO</span><h2>IYAN.OS 2.1</h2><p>Personal system diagnostics and achievements.</p></div><Cpu size={27} /></header>
      <div className="system-metrics">
        <div><MemoryStick size={18} /><span>MEMORY</span><strong>08 visual files</strong></div>
        <div><HardDrive size={18} /><span>STORAGE</span><strong>Local & private</strong></div>
        <div><Globe2 size={18} /><span>HOST</span><strong>Vercel Edge</strong></div>
        <div><Activity size={18} /><span>UPTIME</span><strong>{uptime}</strong></div>
      </div>
      <div className="achievement-section">
        <div className="achievement-heading"><Trophy size={17} /><span>ACHIEVEMENTS</span><strong>{completed} / 5</strong></div>
        <div className="achievement-list">
          <div className="achievement complete"><CheckCircle2 size={17} /><span><strong>First Boot</strong><small>Start IYAN.OS for the first time.</small></span></div>
          <div className={`achievement ${achievements.includes('terminal') ? 'complete' : ''}`}><Command size={17} /><span><strong>Terminal Pilot</strong><small>Open the command interface.</small></span></div>
          <div className={`achievement ${achievements.includes('memories') ? 'complete' : ''}`}><Images size={17} /><span><strong>Memory Lane</strong><small>Browse the visual archive.</small></span></div>
          <div className={`achievement ${achievements.includes('curious') ? 'complete' : ''}`}><Search size={17} /><span><strong>Curious Mind</strong><small>Find the restricted personal file.</small></span></div>
          <div className={`achievement ${achievements.includes('collector') ? 'complete' : ''}`}><Sparkles size={17} /><span><strong>Artifact Collector</strong><small>Collect the secret system artifact.</small></span></div>
        </div>
      </div>
      <button className="install-system" onClick={installApp}><Download size={17} /><span><strong>{canInstall ? 'INSTALL IYAN.OS' : 'IYAN.OS IS PWA READY'}</strong><small>{canInstall ? 'Add the desktop to this device.' : 'Use your browser menu to install this app.'}</small></span></button>
    </div>
  );
}

function SecretApp({ artifact, onCollect }) {
  return (
    <div className={`secret-app ${artifact ? 'artifact-collected' : ''}`}>
      <div className="secret-grid" aria-hidden="true" />
      <div className="secret-unlocked">
        <div className="secret-icon"><Award size={34} /></div><span>ACHIEVEMENT 004</span><h2>YOU FOUND<br />THE REAL IYAN.</h2>
        <p>You’re not supposed to be here. Since you are:</p><blockquote>Stay curious. Stay weird. Don’t take the rank too seriously.</blockquote>
        <div className="secret-code"><TerminalSquare size={15} /><code>iyan://core/personality/unlocked</code></div>
        <button className="collect-button" onClick={onCollect} disabled={artifact}><Sparkles size={16} /> {artifact ? 'ARTIFACT COLLECTED' : 'COLLECT SECRET ARTIFACT'}</button>
      </div>
      <div className="secret-side"><span>CORE READOUT</span><div><strong>2005</strong><small>ORIGIN</small></div><div><strong>01</strong><small>HIDDEN FILE</small></div><div><strong>∞</strong><small>CURIOSITY</small></div></div>
    </div>
  );
}

function Toggle({ checked, onChange, label }) {
  return <button className={`toggle-control ${checked ? 'checked' : ''}`} role="switch" aria-checked={checked} aria-label={label} onClick={onChange}><i /></button>;
}

function SettingsApp({ wallpaperMode, setWallpaperMode, soundEnabled, toggleSound, installApp, canInstall }) {
  return (
    <div className="settings-app">
      <div className="settings-heading"><Settings size={22} /><div><h2>System preferences</h2><p>Make the desktop feel more like yours.</p></div></div>
      <div className="setting-row">
        <div><MonitorDot size={18} /><span><strong>Wallpaper filter</strong><small>Change the treatment of the original IYAN.OS wallpaper.</small></span></div>
        <div className="segmented-control" role="group" aria-label="Wallpaper filter">{['default', 'deep', 'mono'].map(mode => <button key={mode} className={wallpaperMode === mode ? 'selected' : ''} aria-pressed={wallpaperMode === mode} onClick={() => setWallpaperMode(mode)}>{mode}</button>)}</div>
      </div>
      <div className="setting-row compact-setting">
        <div>{soundEnabled ? <Volume1 size={18} /> : <VolumeX size={18} />}<span><strong>Interface sound</strong><small>Boot tones and interface feedback. Off by default.</small></span></div>
        <Toggle checked={soundEnabled} onChange={toggleSound} label="Toggle interface sound" />
      </div>
      <div className="setting-row compact-setting">
        <div><ShieldCheck size={18} /><span><strong>Privacy mode</strong><small>No trackers. No analytics. Just IYAN.OS.</small></span></div><span className="setting-value">ON</span>
      </div>
      <button className="settings-install" onClick={installApp}><Smartphone size={18} /><span><strong>{canInstall ? 'Install web app' : 'Install on device'}</strong><small>Add IYAN.OS to your home screen.</small></span><Download size={15} /></button>
      <div className="system-about"><Cpu size={20} /><div><span>IYAN.OS</span><strong>Version 2.1 · Build 2005.03</strong><small>Interactive profile · Offline-ready PWA.</small></div></div>
      <p className="wallpaper-credit">Original wallpaper and app icon created specifically for IYAN.OS.</p>
    </div>
  );
}

function SecretScanner({ onComplete }) {
  const [step, setStep] = useState(0);
  const completeRef = useRef(onComplete);
  const messages = ['SCANNING PERSONAL FILES', 'DECRYPTING HIDDEN MEMORY', 'SIGNATURE FOUND'];

  useEffect(() => {
    completeRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const one = window.setTimeout(() => setStep(1), 720);
    const two = window.setTimeout(() => setStep(2), 1450);
    const done = window.setTimeout(() => completeRef.current(), 2350);
    return () => [one, two, done].forEach(timer => window.clearTimeout(timer));
  }, []);
  return (
    <div className="secret-scanner" role="status" aria-live="polite"><div className="scanner-noise" /><div className="scanner-content"><Search size={25} /><span>HIDDEN_OBJECT_SCAN</span><strong>{messages[step]}</strong><div className="scanner-progress"><i /></div><small>Do not close IYAN.OS</small></div></div>
  );
}

function NotificationStack({ notifications, dismiss }) {
  return (
    <aside className="notification-stack" aria-live="polite">
      {notifications.map(item => (
        <div className="system-notification" key={item.id}>
          <span className="notification-icon">{item.kind === 'achievement' ? <Trophy size={17} /> : <Bell size={17} />}</span>
          <div><small>{item.kind === 'achievement' ? 'ACHIEVEMENT UNLOCKED' : 'IYAN.OS'}</small><strong>{item.title}</strong><p>{item.message}</p></div>
          <button onClick={() => dismiss(item.id)} aria-label="Dismiss notification"><X size={13} /></button>
        </div>
      ))}
    </aside>
  );
}

function CommandPalette({ openApp, onClose, wallpaperMode, setWallpaperMode, soundEnabled, toggleSound, onLock }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const paletteRef = useRef(null);
  const closeRef = useRef(onClose);
  const modes = ['default', 'deep', 'mono'];
  const nextMode = modes[(modes.indexOf(wallpaperMode) + 1) % modes.length];
  const appItems = [...DESKTOP_APPS, 'settings'].map(appId => ({
    id: appId,
    title: APP_META[appId].shortTitle,
    description: APP_META[appId].subtitle,
    icon: APP_META[appId].icon,
    run: () => openApp(appId),
  }));
  const actionItems = [
    { id: 'sound', title: soundEnabled ? 'Mute interface sound' : 'Enable interface sound', description: 'Toggle optional audio feedback', icon: soundEnabled ? Volume2 : VolumeX, run: toggleSound },
    { id: 'theme', title: `Switch to ${nextMode} wallpaper`, description: `Current visual mode: ${wallpaperMode}`, icon: MonitorDot, run: () => setWallpaperMode(nextMode) },
    { id: 'lock', title: 'Lock desktop', description: 'Protect the current IYAN.OS session', icon: LockKeyhole, run: onLock },
  ];
  const normalizedQuery = query.trim().toLowerCase();
  const results = [...appItems, ...actionItems].filter(item => `${item.title} ${item.description}`.toLowerCase().includes(normalizedQuery));

  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    inputRef.current?.focus();
    const closeOnEscape = event => event.key === 'Escape' && closeRef.current();
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, []);

  function trapFocus(event) {
    if (event.key !== 'Tab') return;
    const focusable = [...paletteRef.current.querySelectorAll('input, button:not(:disabled)')];
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }

  function run(item) {
    item.run();
    onClose();
  }

  return (
    <div className="command-backdrop" onPointerDown={event => event.target === event.currentTarget && onClose()}>
      <section ref={paletteRef} className="command-palette" role="dialog" aria-modal="true" aria-label="IYAN.OS command center" onKeyDown={trapFocus}>
        <header className="command-search"><Search size={19} /><input ref={inputRef} value={query} onChange={event => setQuery(event.target.value)} onKeyDown={event => event.key === 'Enter' && results[0] && run(results[0])} placeholder="Search apps and system actions..." aria-label="Search apps and actions" /><kbd>ESC</kbd></header>
        <div className="command-results">
          <span className="command-label">{normalizedQuery ? `${results.length} RESULTS` : 'APPS & QUICK ACTIONS'}</span>
          {results.map(item => {
            const Icon = item.icon;
            return <button key={item.id} onClick={() => run(item)}><span className="command-result-icon"><Icon size={18} /></span><span><strong>{item.title}</strong><small>{item.description}</small></span><ChevronRight size={15} /></button>;
          })}
          {!results.length && <div className="command-empty"><Search size={22} /><strong>No command found</strong><small>Try “terminal”, “memories”, or “settings”.</small></div>}
        </div>
        <footer><span><kbd>↵</kbd> Open first result</span><span><kbd>Ctrl</kbd> <kbd>K</kbd> Toggle command center</span></footer>
      </section>
    </div>
  );
}

function QuickPanel({ time, soundEnabled, toggleSound, wallpaperMode, setWallpaperMode, openApp, onClose }) {
  const modes = ['default', 'deep', 'mono'];
  const nextMode = modes[(modes.indexOf(wallpaperMode) + 1) % modes.length];
  const fullDate = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(time);
  const fullTime = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(time).replaceAll('.', ':');

  return (
    <aside className="quick-panel" aria-label="Quick settings">
      <header><CalendarDays size={19} /><div><strong>{fullTime}</strong><small>{fullDate}</small></div><button onClick={onClose} aria-label="Close quick settings"><X size={14} /></button></header>
      <div className="quick-status"><span><i /> SYSTEM ONLINE</span><span>PRIVATE SESSION</span></div>
      <div className="quick-actions">
        <button className={soundEnabled ? 'enabled' : ''} aria-pressed={soundEnabled} onClick={toggleSound}>{soundEnabled ? <Volume2 size={19} /> : <VolumeX size={19} />}<span>Sound</span><small>{soundEnabled ? 'On' : 'Off'}</small></button>
        <button onClick={() => setWallpaperMode(nextMode)}><MonitorDot size={19} /><span>Visual</span><small>{wallpaperMode}</small></button>
        <button onClick={() => { openApp('terminal'); onClose(); }}><Terminal size={19} /><span>Terminal</span><small>Open</small></button>
        <button onClick={() => { openApp('settings'); onClose(); }}><Settings size={19} /><span>Settings</span><small>Open</small></button>
      </div>
    </aside>
  );
}

function LockScreen({ time, onUnlock }) {
  const date = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(time);
  const clock = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).format(time).replace('.', ':');
  const unlockRef = useRef(onUnlock);
  const unlockButtonRef = useRef(null);

  useEffect(() => {
    unlockRef.current = onUnlock;
  }, [onUnlock]);

  useEffect(() => {
    unlockButtonRef.current?.focus();
    const unlockWithKeyboard = event => ['Enter', ' '].includes(event.key) && unlockRef.current();
    window.addEventListener('keydown', unlockWithKeyboard);
    return () => window.removeEventListener('keydown', unlockWithKeyboard);
  }, []);

  return (
    <section className="lock-screen" role="dialog" aria-modal="true" aria-label="IYAN.OS locked" onKeyDown={event => { if (event.key === 'Tab') { event.preventDefault(); unlockButtonRef.current?.focus(); } }}>
      <div className="lock-noise" />
      <div className="lock-clock"><strong>{clock}</strong><span>{date}</span></div>
      <div className="lock-user"><img src="/avatar.webp" alt="Iyan" /><span><i /> LOCAL USER</span><h2>Iyan</h2><p>Session protected · IYAN.OS 2.1</p><button ref={unlockButtonRef} onClick={onUnlock}><LockKeyhole size={16} /> UNLOCK DESKTOP</button><small>Press Enter or Space to continue</small></div>
      <div className="lock-status"><Wifi size={15} /><BatteryFull size={16} /><span>100%</span></div>
    </section>
  );
}

function PowerMenu({ onClose, onReboot, openSettings, onLock }) {
  return (
    <div className="power-menu">
      <div className="power-user"><img src="/avatar.webp" alt="" /><div><strong>Iyan</strong><small>Local user · Online</small></div></div>
      <button onClick={() => { openSettings(); onClose(); }}><Settings size={17} /><span>System settings</span></button>
      <button onClick={onReboot}><RotateCcw size={17} /><span>Restart IYAN.OS</span></button>
      <button onClick={onLock}><LockKeyhole size={17} /><span>Lock desktop</span></button>
      <div className="power-build">IYAN.OS · BUILD 2005.03</div>
    </div>
  );
}

function Desktop({ onReboot, installPrompt, setInstallPrompt }) {
  const [openApps, setOpenApps] = useState(['profile']);
  const [minimized, setMinimized] = useState([]);
  const [maximized, setMaximized] = useState([]);
  const [activeApp, setActiveApp] = useState('profile');
  const [time, setTime] = useState(new Date());
  const [powerOpen, setPowerOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [quickOpen, setQuickOpen] = useState(false);
  const [locked, setLocked] = useState(false);
  const [searchingSecret, setSearchingSecret] = useState(false);
  const [artifact, setArtifact] = usePersistentState('iyan-os:artifact', false);
  const [wallpaperMode, setWallpaperMode] = usePersistentState('iyan-os:wallpaper', 'default');
  const [soundEnabled, setSoundEnabled] = usePersistentState('iyan-os:sound', false);
  const [notifications, setNotifications] = useState([]);
  const [achievements, setAchievements] = usePersistentState('iyan-os:achievements', ['boot']);
  const startedAt = useRef(Date.now());

  function notify(title, message, kind = 'info') {
    const id = `${Date.now()}-${Math.random()}`;
    setNotifications(current => [...current.slice(-2), { id, title, message, kind }]);
    window.setTimeout(() => setNotifications(current => current.filter(item => item.id !== id)), 5200);
  }

  useEffect(() => {
    const timer = window.setInterval(() => setTime(new Date()), 1000);
    const welcome = window.setTimeout(() => notify('Welcome back, Iyan.', 'Personal system is ready. Press Ctrl + K to launch anything.'), 650);
    return () => { window.clearInterval(timer); window.clearTimeout(welcome); };
  }, []);

  useEffect(() => {
    const handleShortcut = event => {
      if (!locked && (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen(current => !current);
        setPowerOpen(false);
        setQuickOpen(false);
      }
      if (event.key === 'Escape') {
        setPowerOpen(false);
        setQuickOpen(false);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, [locked]);

  function unlockAchievement(id, title, message) {
    if (achievements.includes(id)) return;
    setAchievements(current => [...new Set([...current, id])]);
    notify(title, message, 'achievement');
    if (soundEnabled) systemSound('success');
  }

  function openApp(appId) {
    if (soundEnabled) systemSound('click');
    setOpenApps(current => current.includes(appId) ? [...current.filter(id => id !== appId), appId] : [...current, appId]);
    setMinimized(current => current.filter(id => id !== appId));
    setActiveApp(appId);
    setPowerOpen(false);
    setQuickOpen(false);
    setCommandOpen(false);
    if (appId === 'terminal') unlockAchievement('terminal', 'Terminal Pilot', 'Command interface initialized.');
    if (appId === 'memories') unlockAchievement('memories', 'Memory Lane', 'The visual archive is now open.');
  }

  function closeApp(appId) {
    if (soundEnabled) systemSound('click');
    setOpenApps(current => current.filter(id => id !== appId));
    setMinimized(current => current.filter(id => id !== appId));
    setActiveApp(current => current === appId ? null : current);
  }

  function focusApp(appId) {
    setOpenApps(current => [...current.filter(id => id !== appId), appId]);
    setActiveApp(appId);
    setPowerOpen(false);
    setQuickOpen(false);
    setCommandOpen(false);
  }

  function minimizeApp(appId) {
    setMinimized(current => [...new Set([...current, appId])]);
    setActiveApp(null);
  }

  function activateTaskbarApp(appId) {
    const isOpen = openApps.includes(appId);
    const isMinimized = minimized.includes(appId);
    if (!isOpen || isMinimized) openApp(appId);
    else if (activeApp === appId) minimizeApp(appId);
    else focusApp(appId);
  }

  function toggleMaximize(appId) {
    setMaximized(current => current.includes(appId) ? current.filter(id => id !== appId) : [...current, appId]);
  }

  function toggleSound(value) {
    const next = typeof value === 'boolean' ? value : !soundEnabled;
    setSoundEnabled(next);
    if (next) {
      systemSound('boot');
      notify('Interface sound enabled', 'Audio feedback is now active.');
    } else notify('Interface sound muted', 'IYAN.OS will stay quiet.');
  }

  function beginSecretSearch() {
    if (!searchingSecret) setSearchingSecret(true);
  }

  function completeSecretSearch() {
    setSearchingSecret(false);
    unlockAchievement('curious', 'Curious Mind', 'You found the restricted personal file.');
    openApp('secret');
  }

  function collectArtifact() {
    setArtifact(true);
    unlockAchievement('collector', 'Artifact Collector', 'Secret system artifact collected.');
  }

  function lockDesktop() {
    setPowerOpen(false);
    setQuickOpen(false);
    setCommandOpen(false);
    setLocked(true);
  }

  async function installApp() {
    if (installPrompt) {
      await installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      notify(choice.outcome === 'accepted' ? 'Installation started' : 'Installation cancelled', choice.outcome === 'accepted' ? 'IYAN.OS is being added to your device.' : 'You can install it later from Settings.');
      setInstallPrompt(null);
    } else {
      notify('Install from your browser', 'Choose “Add to Home Screen” or “Install app” in the browser menu.');
    }
  }

  function renderContent(appId) {
    const uptime = `${Math.floor((Date.now() - startedAt.current) / 60000)}m ${Math.floor(((Date.now() - startedAt.current) % 60000) / 1000)}s`;
    switch (appId) {
      case 'profile': return <ProfileApp openApp={openApp} />;
      case 'who': return <WhoApp onFindSecret={beginSecretSearch} />;
      case 'game': return <GameApp />;
      case 'music': return <MusicApp soundEnabled={soundEnabled} />;
      case 'youtube': return <YouTubeApp />;
      case 'memories': return <MemoriesApp />;
      case 'social': return <SocialApp notify={notify} />;
      case 'terminal': return <TerminalApp openApp={openApp} findSecret={beginSecretSearch} setSound={toggleSound} soundEnabled={soundEnabled} setTheme={setWallpaperMode} />;
      case 'system': return <SystemInfoApp achievements={achievements} uptime={uptime} installApp={installApp} canInstall={Boolean(installPrompt)} />;
      case 'secret': return <SecretApp artifact={artifact} onCollect={collectArtifact} />;
      case 'settings': return <SettingsApp wallpaperMode={wallpaperMode} setWallpaperMode={setWallpaperMode} soundEnabled={soundEnabled} toggleSound={() => toggleSound()} installApp={installApp} canInstall={Boolean(installPrompt)} />;
      default: return null;
    }
  }

  const dateLabel = new Intl.DateTimeFormat('id-ID', { weekday: 'short', day: '2-digit', month: 'short' }).format(time);
  const timeLabel = new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', hour12: false }).format(time).replace('.', ':');

  return (
    <main className={`desktop wallpaper-${wallpaperMode} ${artifact ? 'artifact-mode' : ''}`}>
      <div className="wallpaper" /><div className="wallpaper-grid" />
      <header className="top-panel">
        <button className="os-wordmark" onClick={() => { setPowerOpen(value => !value); setQuickOpen(false); setCommandOpen(false); }} aria-label="Open system menu" aria-expanded={powerOpen}><img src="/favicon.png" alt="" /> IYAN.OS</button>
        <button className="panel-center" onClick={() => { setCommandOpen(true); setPowerOpen(false); setQuickOpen(false); }} aria-label="Open command center" aria-haspopup="dialog" aria-expanded={commandOpen}><Search size={12} /><span>SEARCH IYAN.OS</span><i /> <strong>CTRL + K</strong></button>
        <div className="system-tray">
          <Wifi size={14} />
          <button className="tray-sound" onClick={() => toggleSound()} aria-label={soundEnabled ? 'Mute sound' : 'Enable sound'}>{soundEnabled ? <Volume2 size={14} /> : <VolumeX size={14} />}</button>
          <BatteryFull size={15} /><span className="panel-date">{dateLabel}</span><strong>{timeLabel}</strong>
        </div>
      </header>

      <section className="desktop-icons" aria-label="Desktop applications">
        {DESKTOP_APPS.map(appId => <DesktopIcon key={appId} appId={appId} onOpen={openApp} />)}
        <button className="desktop-icon trash-icon" onClick={() => openApp('settings')} aria-label="Open settings"><span className="desktop-icon-art"><Settings size={25} strokeWidth={1.7} /></span><span>Settings</span></button>
      </section>

      <div className="desktop-signature" aria-hidden="true"><span>PERSONAL SYSTEM / 002</span><strong>IYAN.OS</strong><small>Not just a profile.</small></div>

      <section className="windows-layer" aria-label="Open windows">
        {openApps.map((appId, index) => minimized.includes(appId) ? null : (
          <AppWindow key={appId} appId={appId} active={activeApp === appId} maximized={maximized.includes(appId)} zIndex={20 + index} onFocus={() => focusApp(appId)} onClose={() => closeApp(appId)} onMinimize={() => minimizeApp(appId)} onMaximize={() => toggleMaximize(appId)}>{renderContent(appId)}</AppWindow>
        ))}
      </section>

      {powerOpen && <PowerMenu onClose={() => setPowerOpen(false)} onReboot={onReboot} openSettings={() => openApp('settings')} onLock={lockDesktop} />}
      {quickOpen && <QuickPanel time={time} soundEnabled={soundEnabled} toggleSound={() => toggleSound()} wallpaperMode={wallpaperMode} setWallpaperMode={setWallpaperMode} openApp={openApp} onClose={() => setQuickOpen(false)} />}
      {commandOpen && <CommandPalette openApp={openApp} onClose={() => setCommandOpen(false)} wallpaperMode={wallpaperMode} setWallpaperMode={setWallpaperMode} soundEnabled={soundEnabled} toggleSound={() => toggleSound()} onLock={lockDesktop} />}
      {searchingSecret && <SecretScanner onComplete={completeSecretSearch} />}
      <NotificationStack notifications={notifications} dismiss={id => setNotifications(current => current.filter(item => item.id !== id))} />

      <nav className="taskbar" aria-label="Taskbar">
        <button className={`start-button ${powerOpen ? 'active' : ''}`} onClick={() => { setPowerOpen(value => !value); setQuickOpen(false); setCommandOpen(false); }} aria-label="System menu" aria-expanded={powerOpen}><Power size={17} /></button>
        <div className="taskbar-rule" />
        <div className="task-apps pinned-apps" aria-label="Pinned applications">
          {PINNED_APPS.map(appId => {
            const app = APP_META[appId];
            const Icon = app.icon;
            const isMinimized = minimized.includes(appId);
            const isActive = activeApp === appId && !isMinimized;
            return <button key={appId} className={`${isActive ? 'active' : ''} ${isMinimized ? 'minimized' : ''}`} onClick={() => activateTaskbarApp(appId)} title={app.shortTitle} aria-label={isActive ? `Minimize ${app.shortTitle}` : `Open ${app.shortTitle}`}><Icon size={17} /><span>{app.shortTitle}</span></button>;
          })}
        </div>
        <div className="taskbar-rule running-rule" />
        <div className="task-apps running-apps" aria-label="Running applications">
          {openApps.filter(appId => !PINNED_APPS.includes(appId)).map(appId => {
            const app = APP_META[appId];
            const Icon = app.icon;
            const isMinimized = minimized.includes(appId);
            const isActive = activeApp === appId && !isMinimized;
            return <button key={appId} className={`${isActive ? 'active' : ''} ${isMinimized ? 'minimized' : ''}`} onClick={() => activateTaskbarApp(appId)} aria-label={isActive ? `Minimize ${app.shortTitle}` : `Open ${app.shortTitle}`}><Icon size={17} /><span>{app.shortTitle}</span></button>;
          })}
        </div>
        <div className="taskbar-spacer" />
        <button className={`task-settings ${commandOpen ? 'active' : ''}`} onClick={() => { setCommandOpen(value => !value); setPowerOpen(false); setQuickOpen(false); }} aria-label="Open command center" aria-haspopup="dialog" aria-expanded={commandOpen}><LayoutGrid size={16} /></button>
        <button className="task-settings app-settings-button" onClick={() => openApp('settings')} aria-label="Open settings"><Settings size={16} /></button>
        <button className={`task-clock ${quickOpen ? 'active' : ''}`} onClick={() => { setQuickOpen(value => !value); setPowerOpen(false); setCommandOpen(false); }} aria-label="Open quick settings" aria-expanded={quickOpen}><span>{timeLabel}</span><small>{dateLabel}</small></button>
      </nav>
      {locked && <LockScreen time={time} onUnlock={() => setLocked(false)} />}
    </main>
  );
}

function App() {
  const [booted, setBooted] = useState(false);
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    const installHandler = event => {
      event.preventDefault();
      setInstallPrompt(event);
    };
    window.addEventListener('beforeinstallprompt', installHandler);
    return () => window.removeEventListener('beforeinstallprompt', installHandler);
  }, []);

  return booted
    ? <Desktop onReboot={() => setBooted(false)} installPrompt={installPrompt} setInstallPrompt={setInstallPrompt} />
    : <BootScreen onComplete={() => setBooted(true)} />;
}

if ('serviceWorker' in navigator && import.meta.env.PROD) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);

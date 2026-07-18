// ── THEME: restore saved preference before first render ──
(function() {
  const saved = localStorage.getItem('se_pref_theme');
  if (saved === 'light') document.documentElement.dataset.theme = 'light';
})();
// SVG icon library — load icons-registry.js before this script.
if (typeof window.STORYENGINE_ICON_REGISTRY === 'undefined') {
  throw new Error('StoryTool: load icons-registry.js before script.js');
}
const ICONS = window.STORYENGINE_ICON_REGISTRY;

function ic(name, size) {
  const svg = ICONS[name];
  if (!svg) return '';
  if (size) {
    return svg.replace('width="', `width="${size}"`).replace('height="', `height="${size}"`);
  }
  return svg;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// API CONFIG — Claude key: Settings, localStorage, or local-dev-api.js → window.__SE_DEV_CLAUDE_KEY__
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const API_KEY_DEFAULT = '';
// Anthropic model ids: https://docs.anthropic.com/en/docs/about-claude/models
/** Anthropic Messages API — versioned id avoids alias / rollout mismatches */
const MODEL = 'claude-haiku-4-5-20251001';
const OPENAI_MODEL = 'gpt-4o-mini';
// https://ai.google.dev/gemini-api/docs/models
const GEMINI_MODEL = 'gemini-2.5-flash';
// https://docs.x.ai/docs/models
const GROK_MODEL = 'grok-2-latest';
// https://docs.mistral.ai/getting-started/models/
const MISTRAL_MODEL = 'mistral-small-latest';

/** Base URL for local dev (matches serve-lan.ps1 / npm start). Set in index.html as window.__SE_LOCAL_DEV_URL__ */
function getLocalDevUrl() {
  try {
    const u = typeof window !== 'undefined' && window.__SE_LOCAL_DEV_URL__;
    if (u && String(u).trim()) return String(u).trim().replace(/\/$/, '');
  } catch (_) {}
  return 'http://localhost:8788';
}

function getApiKey() {
  try {
    const dev = typeof window !== 'undefined' && window.__SE_DEV_CLAUDE_KEY__;
    if (dev && String(dev).trim()) return String(dev).trim();
  } catch (_) {}
  const fromSettingsClaude = (localStorage.getItem('se_api_claude') || '').trim();
  const fromRoom = (localStorage.getItem('se_api_key') || '').trim();
  return fromSettingsClaude || fromRoom || API_KEY_DEFAULT;
}

function getActiveProviderId() {
  return (localStorage.getItem('se_active_api') || 'claude').trim() || 'claude';
}

function hasActiveProviderKey() {
  const activeId = getActiveProviderId();
  if (activeId === 'claude') return !!getApiKey();
  return !!(localStorage.getItem(`se_api_${activeId}`) || '').trim();
}

/** Reads :root motion tokens from style.css (honors prefers-reduced-motion). */
function seMotionTokens() {
  const s = getComputedStyle(document.documentElement);
  const g = (p, fb) => s.getPropertyValue(p).trim() || fb;
  return {
    easeOut: g('--ease-out-soft', 'cubic-bezier(0.16, 1, 0.3, 1)'),
    dMicro: g('--dur-micro', '0.14s'),
    dShort: g('--dur-short', '0.22s'),
    dMed: g('--dur-medium', '0.32s'),
    dEmph: g('--dur-emphasis', '0.48s'),
  };
}

async function callAI(system, user, maxTokens = 600) {
  showProgress();
  try {
    const key = getApiKey();
    if (!key) {
      throw new Error('Add your Claude API key in Settings (or pick another active provider).');
    }
    const headers = {
      'Content-Type': 'application/json',
      'x-api-key': key,
      'anthropic-version': '2023-06-01',
      'anthropic-dangerous-direct-browser-access': 'true'
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers,
      body: JSON.stringify({ model: MODEL, max_tokens: maxTokens, system, messages: [{ role: 'user', content: user }] })
    });
    if (!r.ok) {
      const err = await r.json().catch(() => ({}));
      throw new Error(err?.error?.message || `API error ${r.status}`);
    }
    const d = await r.json();
    return d.content?.[0]?.text || '';
  } finally {
    hideProgress();
  }
}

// SE_callAI is set after window.callAI (provider router) is defined Ã¢â‚¬â€ see end of callAI override block.

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// NODE DEFINITIONS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const CATS = {
  world:     { label: 'WORLD',     color: '#3b82f6', rgb: '59,130,246',   icon: ic('location') },
  character: { label: 'CHARACTER', color: '#f87171', rgb: '248,113,113',  icon: ic('person') },
  director:  { label: 'DIRECTOR',  color: '#f59e0b', rgb: '245,158,11',   icon: ic('director') },
  scene:     { label: 'SCENE',     color: '#34d399', rgb: '52,211,153',   icon: ic('mood') },
  narrative: { label: 'NARRATIVE', color: '#a78bfa', rgb: '167,139,250',  icon: ic('eye') },
  beat:      { label: 'BEAT',      color: '#f59e0b', rgb: '245,158,11',   icon: ic('beat') },
  custom:    { label: 'CUSTOM',    color: '#e2e8f0', rgb: '226,232,240',  icon: ic('custom') },
};

// Per node-type unique colors Ã¢â‚¬â€ curated palette
const NODE_COLORS = {
  location:    { color: '#38bdf8', rgb: '56,189,248'   }, // sky blue
  era:         { color: '#818cf8', rgb: '129,140,248'  }, // indigo
  weather:     { color: '#7dd3fc', rgb: '125,211,252'  }, // light blue
  time:        { color: '#c084fc', rgb: '192,132,252'  }, // violet
  person:      { color: '#f87171', rgb: '248,113,113'  }, // red
  emotion:     { color: '#fb7185', rgb: '251,113,133'  }, // rose
  animal:      { color: '#fdba74', rgb: '253,186,116'  }, // orange
  director:    { color: '#fbbf24', rgb: '251,191,36'   }, // amber
  genre:       { color: '#34d399', rgb: '52,211,153'   }, // emerald
  mood:        { color: '#2dd4bf', rgb: '45,212,191'   }, // teal
  prop:        { color: '#86efac', rgb: '134,239,172'  }, // light green
  action:      { color: '#4ade80', rgb: '74,222,128'   }, // green
  conflict:    { color: '#f43f5e', rgb: '244,63,94'    }, // crimson
  backstory:   { color: '#e879f9', rgb: '232,121,249'  }, // fuchsia
  consequence: { color: '#a78bfa', rgb: '167,139,250'  }, // purple
  beat:        { color: '#f59e0b', rgb: '245,158,11'   }, // gold
  custom:      { color: '#e2e8f0', rgb: '226,232,240'  }, // will be overridden per instance
  preview:     { color: '#a78bfa', rgb: '167,139,250'  }, // purple
  script:      { color: '#a78bfa', rgb: '167,139,250'  }, // purple
  scriptWriter:{ color: '#34d399', rgb: '52,211,153'   }, // emerald
  directorPrompt:{ color: '#fbbf24', rgb: '251,191,36'  }, // amber
};

// Auto-assign unique colors to custom nodes from a rotating palette
const CUSTOM_PALETTE = [
  { color: '#60a5fa', rgb: '96,165,250'   },
  { color: '#f472b6', rgb: '244,114,182'  },
  { color: '#a3e635', rgb: '163,230,53'   },
  { color: '#fb923c', rgb: '251,146,60'   },
  { color: '#22d3ee', rgb: '34,211,238'   },
  { color: '#c4b5fd', rgb: '196,181,253'  },
  { color: '#fde68a', rgb: '253,230,138'  },
  { color: '#6ee7b7', rgb: '110,231,183'  },
];
let customColorIdx = 0;
function nextCustomColor() {
  const c = CUSTOM_PALETTE[customColorIdx % CUSTOM_PALETTE.length];
  customColorIdx++;
  return c;
}

const NODE_DEFS = [
  // WORLD
  { type:'location', cat:'world', icon:ic('location'), label:'Location', fields:[
    {k:'name',l:'Place',t:'input',p:'Mumbai, 1993'},
    {k:'realm',l:'Realm',t:'tags',o:['Land','Water','Air','Space','Underground','Digital','Fictional']},
    {k:'geography',l:'Geography',t:'select',o:['Urban','Rural','Coastal','Desert','Forest','Arctic','Mountain','Island','Dystopian','Alien']},
    {k:'desc',l:'Description',t:'textarea',p:'Describe the feeling of this place...'},
  ]},
  { type:'era', cat:'world', icon:ic('era'), label:'Era', fields:[
    {k:'year',l:'Year',t:'input',p:'1993'},
    {k:'period',l:'Period',t:'select',o:['Ancient','Medieval','Colonial','Industrial','Modern','Contemporary','Near-Future','Far-Future','Post-Apocalyptic','Alternate History']},
  ]},
  { type:'weather', cat:'world', icon:ic('weather'), label:'Weather', fields:[
    {k:'cond',l:'Condition',t:'tags',o:['Monsoon','Snow','Heat','Fog','Storm','Clear','Overcast','Wind']},
    {k:'intensity',l:'Intensity',t:'tags',o:['Gentle','Moderate','Severe','Apocalyptic']},
  ]},
  { type:'time', cat:'world', icon:ic('time'), label:'Time of Day', fields:[
    {k:'tod',l:'Time',t:'tags',o:['Dawn','Morning','Noon','Afternoon','Dusk','Evening','Night','Midnight']},
  ]},

  // CHARACTER
  { type:'person', cat:'character', icon:ic('person'), label:'Character', fields:[
    {k:'name',l:'Name',t:'input',p:'Character name'},
    {k:'age',l:'Age',t:'input',p:'35'},
    {k:'archetype',l:'Archetype',t:'tags',o:['Hero','Shadow','Mentor','Trickster','Guardian','Herald','Shapeshifter','Ally']},
    {k:'psychology',l:'Core Psychology',t:'textarea',p:"Deepest wound? Greatest desire? What would they never admit?"},
    {k:'speech',l:'Speech Style',t:'tags',o:['Verbose','Minimal','Poetic','Blunt','Evasive','Formal','Crude']},
    {k:'state',l:'Current State',t:'tags',o:['Grieving','Desperate','Calm','Manic','Resigned','Hopeful','Broken','Dangerous']},
    {k:'backstory',l:'Backstory',t:'textarea',p:'Family, childhood, defining events...'},
  ]},
  { type:'emotion', cat:'character', icon:ic('emotion'), label:'Emotion', fields:[
    {k:'primary',l:'Emotion',t:'tags',o:['Fear','Grief','Rage','Love','Shame','Joy','Despair','Hope','Guilt','Longing']},
    {k:'intensity',l:'Intensity',t:'tags',o:['Suppressed','Simmering','Overwhelmed','Explosive']},
  ]},
  { type:'animal', cat:'character', icon:ic('animal'), label:'Animal', fields:[
    {k:'species',l:'Species',t:'input',p:'Dog, crow, horse...'},
    {k:'role',l:'Role',t:'tags',o:['Companion','Symbol','Threat','Observer','Catalyst']},
  ]},

  // DIRECTOR
  { type:'director', cat:'director', icon:ic('director'), label:'Director', fields:[
    {k:'intent',l:'Plot Intent / Direction',t:'textarea',p:'What is the driving force of this story? What must happen? What feeling must the audience leave with?'},
    {k:'tone',l:'Tone',t:'tags',o:['Tragic','Hopeful','Ironic','Dark','Poetic','Raw','Lyrical','Absurdist']},
    {k:'influence',l:'Film Reference',t:'input',p:'e.g. Tarkovsky, Parasite, Blade Runner'},
  ]},

  // SCENE
  { type:'genre', cat:'scene', icon:ic('genre'), label:'Genre', fields:[
    {k:'primary',l:'Genre',t:'tags',o:['Drama','Thriller','Horror','Romance','Sci-Fi','Fantasy','Crime','War','Western','Mystery']},
    {k:'tone',l:'Tone',t:'tags',o:['Dark','Hopeful','Tragic','Ironic','Absurdist','Poetic','Raw']},
  ]},
  { type:'mood', cat:'scene', icon:ic('mood'), label:'Mood', fields:[
    {k:'mood',l:'Mood',t:'tags',o:['Tense','Melancholic','Euphoric','Dread','Nostalgic','Romantic','Isolated','Chaotic']},
    {k:'palette',l:'Visual Palette',t:'input',p:'e.g. muted reds, fluorescent haze'},
  ]},
  { type:'prop', cat:'scene', icon:ic('prop'), label:'Props', fields:[
    {k:'items',l:'Props & Symbols',t:'textarea',p:'List props and their symbolic weight...'},
  ]},
  { type:'action', cat:'scene', icon:ic('action'), label:'Action / Event', fields:[
    {k:'event',l:'What Happens',t:'textarea',p:'Describe the inciting action...'},
    {k:'stakes',l:'Stakes',t:'tags',o:['Life/Death','Love','Power','Identity','Freedom','Truth','Belonging']},
  ]},

  // NARRATIVE
  { type:'conflict', cat:'narrative', icon:ic('conflict'), label:'Conflict', fields:[
    {k:'type',l:'Type',t:'tags',o:['Man vs Man','Man vs Self','Man vs Society','Man vs Nature','Man vs Fate','Man vs Machine']},
    {k:'desc',l:'Describe',t:'textarea',p:'What is the central tension?'},
  ]},
  { type:'backstory', cat:'narrative', icon:ic('backstory'), label:'Backstory', fields:[
    {k:'event',l:'Past Event',t:'textarea',p:'What happened before that haunts this scene?'},
    {k:'who',l:'Who Knows',t:'tags',o:['All Characters','One Character','Audience Only','No One Yet']},
  ]},
  { type:'consequence', cat:'narrative', icon:ic('consequence'), label:'Consequence', fields:[
    {k:'what',l:'What Changes',t:'textarea',p:'How does the world shift after this?'},
  ]},

  // BEAT Ã¢â‚¬â€ Script Writer & Script Generator first in library
  { type:'scriptWriter', cat:'beat', icon:ic('edit'), label:'Script Writer', fields:[
    {k:'title', l:'Working title', t:'input', p:'Scene or draft title...'},
  ]},
  { type:'script', cat:'beat', icon:ic('script'), label:'Script Generator', fields:[
    {k:'format',   l:'Format',         t:'tags', o:['Movie','Short Film','Play','Instagram Reel','Podcast','Novel','TV Episode']},
    {k:'audience', l:'Target Audience',t:'tags', o:['Children','Teen','Adult','General']},
    {k:'duration', l:'Duration',       t:'tags', o:['30 sec','1 min','5 min','15 min','Feature']},
    {k:'tone',     l:'Tone',           t:'tags', o:['Serious','Comedic','Thriller','Romance','Horror','Documentary']},
    {k:'toneVoice',l:'Tone of Voice',  t:'tags', o:['Poetic','Simple Beginner English','For Kids','Cinematic','Neutral','Humorous','Minimalist']},
    {k:'dialogue', l:'Dialogue Style', t:'tags', o:['Formal','Casual','Period-accurate','Minimal dialogue']},
    {k:'content',  l:'Script',         t:'textarea', p:'Hit generate to create the full scene script...'},
  ]},
  { type:'beat', cat:'beat', icon:ic('beat'), label:'Story Beat', fields:[
    {k:'content',l:'Scene Content',t:'textarea',p:'The generated or written beat content...'},
    {k:'act',l:'Act',t:'tags',o:['Act I','Act II','Act III']},
    {k:'emotion',l:'Emotional Shift',t:'input',p:'e.g. hope Ã¢â€ â€™ despair'},
  ]},
  { type:'preview', cat:'beat', icon:ic('preview'), label:'Story Preview', fields:[
    {k:'format',   l:'Format',         t:'tags', o:['Movie','Short Film','Play','Instagram Reel','Podcast','Novel','TV Episode']},
    {k:'audience', l:'Target Audience',t:'tags', o:['Children','Teen','Adult','General']},
    {k:'duration', l:'Duration',       t:'tags', o:['30 sec','1 min','5 min','15 min','Feature']},
    {k:'tone',     l:'Tone',           t:'tags', o:['Serious','Comedic','Thriller','Romance','Horror','Documentary']},
    {k:'dialogue', l:'Dialogue Style', t:'tags', o:['Formal','Casual','Period-accurate','Minimal dialogue']},
    {k:'content',  l:'Preview',        t:'textarea', p:'Hit generate to create a preview synopsis...'},
  ]},

  // CUSTOM
  { type:'custom', cat:'custom', icon:ic('custom'), label:'Custom', fields:[] },
  { type:'directorPrompt', cat:'director', icon:ic('wand'), label:"Director's Prompt", fields:[
    {k:'format',   l:'Format',         t:'tags', o:['Movie','Short Film','Play','Instagram Reel','Podcast','Novel','TV Episode']},
    {k:'duration', l:'Duration',       t:'tags', o:['30 sec','1 min','5 min','15 min','Feature']},
    {k:'tone',     l:'Tone',           t:'tags', o:['Serious','Comedic','Thriller','Romance','Horror','Documentary']},
  ]},
];

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// STATE
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const S = {
  nodes: {},
  wires: [],
  selected: null,
  selectedNodes: [],
  ctxTarget: null,
  pan: { x: 80, y: 60 },
  scale: 1,
  nodeCount: 0,
  leftVisible: false,
  rightVisible: false,
  focusMode: false,
  writerActiveNodeId: null,
  writerEnvActive: false,
  dockOpen: false,
  cmdOpen: false,
  shortcutsOpen: false,
  genTab: 'script',
  editorAutoNodes: true,
  editorNodeIds: [],
  editorSyncTimer: null,
  mouseX: 0,
  mouseY: 0,
  groups: {},
};

// Ã¢â€â‚¬Ã¢â€â‚¬ Undo/Redo Ã¢â€â‚¬Ã¢â€â‚¬
const history = [];
let historyIndex = -1;
let historyPaused = false;
let autosaveTimer = null;
const CANVAS_AUTOSAVE_KEY = 'se_canvas_autosave_v1';
const CANVAS_RECENT_KEY = 'se_canvas_recent_v1';
const CANVAS_RECENT_MAX = 10;

function snapshotState() {
  if (historyPaused) return;
  const snap = JSON.stringify({
    nodes: S.nodes,
    wires: S.wires,
    groups: S.groups,
    nodeCount: S.nodeCount,
  });
  // Drop any future states
  history.splice(historyIndex + 1);
  history.push(snap);
  if (history.length > 80) history.shift();
  else historyIndex++;
  scheduleCanvasAutosave();
}

function restoreSnapshot(snap) {
  historyPaused = true;
  // Clear canvas DOM
  document.querySelectorAll('.node-card, .group-node').forEach(e => e.remove());
  const state = JSON.parse(snap);
  S.wires = state.wires;
  S.nodeCount = state.nodeCount;
  S.nodes = {};
  S.groups = {};
  S.selected = null; S.selectedNodes = [];
  // Restore nodes
  Object.values(state.nodes).forEach(n => {
    createNode(n.type, n.cat, n.x, n.y, { ...n.data, __restoreId: n.id });
  });
  // Restore groups
  Object.values(state.groups || {}).forEach(g => {
    // Recreate group box
    const el = document.createElement('div');
    el.className = 'group-node'; el.id = g.id;
    el.style.left=g.x+'px'; el.style.top=g.y+'px';
    el.style.width=g.w+'px'; el.style.height=g.h+'px';
    const label = document.createElement('div');
    label.className = 'group-label'; label.contentEditable='true';
    label.textContent = g.name;
    label.onpointerdown = e => e.stopPropagation();
    label.addEventListener('keydown', e => { if(e.key==='Delete'||e.key==='Backspace') e.stopPropagation(); });
    el.appendChild(label);
    const portIn = document.createElement('div');
    portIn.className='group-port in'; portIn.dataset.id=g.id; portIn.dataset.dir='in';
    portIn.onpointerdown = e => startWire(e, g.id);
    const portOut = document.createElement('div');
    portOut.className='group-port out'; portOut.dataset.id=g.id; portOut.dataset.dir='out';
    portOut.onpointerdown = e => startWire(e, g.id);
    el.appendChild(portIn); el.appendChild(portOut);
    el.addEventListener('click', e => {
      if(e.target===label||e.target.classList.contains('group-port')) return;
      document.querySelectorAll('.group-node').forEach(g=>g.classList.remove('selected'));
      el.classList.add('selected'); selectedGroup=g.id;
    });
    makeDraggableGroup(el, g.id);
    g.nodeIds.forEach(id => { const nel=document.getElementById(id); if(nel) nel.dataset.inGroup=g.id; });
    document.getElementById('canvas').insertBefore(el, document.getElementById('canvas').firstChild);
    S.groups[g.id] = g;
  });
  redrawWires();
  historyPaused = false;
}

function undo() {
  if (historyIndex <= 0) { notify('Nothing to undo'); return; }
  historyIndex--;
  restoreSnapshot(history[historyIndex]);
  notify('Undo');
}

function redo() {
  if (historyIndex >= history.length - 1) { notify('Nothing to redo'); return; }
  historyIndex++;
  restoreSnapshot(history[historyIndex]);
  notify('Redo');
}

const GRID = 48;
let tabSearchOpen = false;
let tabSearchX = 0, tabSearchY = 0;
let tsFocused = 0;
const recentNodes = []; // stores {type, cat} most recently used

function snap(v) { return Math.round(v / GRID) * GRID; }

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// LIVING BACKGROUND
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
(function initBg() {
  const cvs = document.getElementById('bg-canvas');
  const ctx = cvs.getContext('2d');
  let t = 0;

  function resize() { cvs.width = window.innerWidth; cvs.height = window.innerHeight; }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    ctx.clearRect(0, 0, cvs.width, cvs.height);
    t += 0.003;

    // Slow moving ambient gradients — theme-aware opacity
    const isLight = document.documentElement.dataset.theme === 'light';
    const g1 = ctx.createRadialGradient(
      cvs.width * (0.2 + 0.1 * Math.sin(t)),
      cvs.height * (0.3 + 0.1 * Math.cos(t * 0.7)),
      0,
      cvs.width * 0.3, cvs.height * 0.3, cvs.width * 0.6
    );
    g1.addColorStop(0, isLight ? 'rgba(29,78,216,0.06)' : 'rgba(59,130,246,0.012)');
    g1.addColorStop(1, 'transparent');
    ctx.fillStyle = g1;
    ctx.fillRect(0, 0, cvs.width, cvs.height);

    const g2 = ctx.createRadialGradient(
      cvs.width * (0.8 + 0.08 * Math.cos(t * 1.1)),
      cvs.height * (0.6 + 0.1 * Math.sin(t * 0.9)),
      0,
      cvs.width * 0.7, cvs.height * 0.6, cvs.width * 0.5
    );
    g2.addColorStop(0, isLight ? 'rgba(109,40,217,0.05)' : 'rgba(167,139,250,0.008)');
    g2.addColorStop(1, 'transparent');
    ctx.fillStyle = g2;
    ctx.fillRect(0, 0, cvs.width, cvs.height);

    requestAnimationFrame(draw);
  }
  draw();
})();

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// DOT GRID Ã¢â‚¬â€ velocity-reactive dots + soft mouse gradient
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
(function initGrid() {
  const cvs = document.getElementById('grid-canvas');
  const ctx = cvs.getContext('2d');

  let prevMx = 0, prevMy = 0, velX = 0, velY = 0, smoothVel = 0, decayVel = 0;

  function resize() {
    const w = document.getElementById('canvas-wrapper');
    cvs.width = w.offsetWidth;
    cvs.height = w.offsetHeight;
  }
  window.addEventListener('resize', resize);
  resize();

  function draw() {
    const isLightTheme = document.documentElement.dataset.theme === 'light';
    if (isLightTheme) {
      ctx.fillStyle = '#E8E5DE';
      ctx.fillRect(0, 0, cvs.width, cvs.height);
    } else {
      ctx.clearRect(0, 0, cvs.width, cvs.height);
    }

    const wrapper = document.getElementById('canvas-wrapper');
    const rect = wrapper.getBoundingClientRect();
    const mx = S.mouseX - rect.left;
    const my = S.mouseY - rect.top;

    // Velocity Ã¢â‚¬â€ fast attack, very slow decay for lingering dot glow
    velX = mx - prevMx; velY = my - prevMy;
    const vel = Math.sqrt(velX*velX + velY*velY);
    smoothVel += (Math.min(vel, 40) - smoothVel) * 0.12; // fast attack
    // decayVel: rises instantly with smoothVel, decays over ~3s
    if (smoothVel > decayVel) {
      decayVel = smoothVel; // snap up immediately
    } else {
      decayVel += (0 - decayVel) * 0.008; // very slow decay ~3s
    }
    prevMx = mx; prevMy = my;

    const offX = S.pan.x % (GRID * S.scale);
    const offY = S.pan.y % (GRID * S.scale);
    const step = GRID * S.scale;
    // Screen-space grid spacing shrinks when zoomed out — scale dots so they stay proportionate (not oversized vs cells).
    const dotScale = Math.max(0.14, Math.min(1.35, S.scale));

    // Grid lines — sharp 1px, subtle but clear
    ctx.strokeStyle = isLightTheme ? 'rgba(0,0,0,0.05)' : 'rgba(255,255,255,0.035)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = offX - step; x < cvs.width + step; x += step) {
      ctx.moveTo(Math.round(x) + 0.5, 0);
      ctx.lineTo(Math.round(x) + 0.5, cvs.height);
    }
    for (let y = offY - step; y < cvs.height + step; y += step) {
      ctx.moveTo(0, Math.round(y) + 0.5);
      ctx.lineTo(cvs.width, Math.round(y) + 0.5);
    }
    ctx.stroke();

    // Dot grid — Gaussian falloff; influence + dot radius track zoom via dotScale
    const influenceR = (200 + decayVel * 2.5) * dotScale;
    const sigma = influenceR * 0.48;
    const sigma2 = 2 * sigma * sigma;
    const BRIGHTNESS_MUL = 1.1;
    const DRAG_DOT_R_EXTRA = 1;
    const velBreath = decayVel * 0.003;
    for (let x = offX - step; x < cvs.width + step; x += step) {
      for (let y = offY - step; y < cvs.height + step; y += step) {
        const dx = x - mx, dy = y - my;
        const dist2 = dx * dx + dy * dy;
        const gauss = Math.exp(-dist2 / sigma2);
        let alpha = Math.min(1, (0.07 + gauss * 0.088) * BRIGHTNESS_MUL);
        let r =
          Math.max(0.3, 0.6 + gauss * (0.5 + velBreath) + gauss * DRAG_DOT_R_EXTRA) *
          dotScale;
        let fill = isLightTheme ? `rgba(0,0,0,${alpha * 0.55})` : `rgba(255,255,255,${alpha})`;
        let glowRadius = 0, glowColor = '';



        if (r > 0.1 && alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fillStyle = fill;
          ctx.fill();

          if (glowRadius > 0) {
            ctx.beginPath();
            ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
            ctx.fillStyle = glowColor;
            ctx.fill();
          }
        }
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

window.addEventListener('pointermove', e => { S.mouseX = e.clientX; S.mouseY = e.clientY; });

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// BUILD NODE LIBRARY
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function buildLib() {
  const lib = document.getElementById('node-lib');
  const groups = {};
  NODE_DEFS.forEach(d => { if (!groups[d.cat]) groups[d.cat] = []; groups[d.cat].push(d); });

  Object.entries(groups).forEach(([cat, nodes]) => {
    const c = CATS[cat];
    const sec = document.createElement('div');
    sec.className = 'lib-section';
    sec.innerHTML = `
      <div class="lib-section-header">
        <div class="lib-dot" style="background:${c.color}"></div>
        <span>${c.label}</span>
      </div>
      <div class="lib-items">
        ${nodes.map(n => {
          const typeC = NODE_COLORS[n.type] || { color: c.color, rgb: c.rgb };
          return `
          <div class="lib-item" draggable="true"
            data-type="${n.type}" data-cat="${n.cat}"
            ondragstart="onDragStart(event)"
            onclick="if(window.innerWidth < 768) { addNodeCenter('${n.type}','${n.cat}'); collapsePanel('left'); }"
            ondblclick="addNodeCenter('${n.type}','${n.cat}')">
            <div class="lib-icon" style="color:${typeC.color}">${n.icon}</div>
            <span>${n.label}</span>
          </div>`;
        }).join('')}
      </div>`;
    lib.appendChild(sec);
  });

  const wrapper = document.getElementById('canvas-wrapper');
  wrapper.addEventListener('dragover', e => e.preventDefault());
  wrapper.addEventListener('drop', onDrop);
}

function filterLib(q) {
  document.querySelectorAll('.lib-item').forEach(el => {
    const match = el.textContent.toLowerCase().includes(q.toLowerCase());
    el.style.display = match ? '' : 'none';
  });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// CANVAS PAN / ZOOM
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function initCanvas() {
  const w = document.getElementById('canvas-wrapper');
  let panning = false, sx, sy, sox, soy;
  let dragSelecting = false, dsx, dsy, dcx, dcy; // ds = start, dc = current

  // Create selection rect once
  const selRect = document.createElement('div');
  selRect.id = 'sel-rect';
  selRect.style.cssText = 'position:fixed;border:1.5px solid rgba(245,158,11,0.7);background:rgba(245,158,11,0.06);pointer-events:none;z-index:9999;border-radius:2px;display:none;';
  document.body.appendChild(selRect);

  function updateSelRect() {
    const x = Math.min(dsx, dcx), y = Math.min(dsy, dcy);
    const rw = Math.abs(dcx - dsx), rh = Math.abs(dcy - dsy);
    selRect.style.left   = x  + 'px';
    selRect.style.top    = y  + 'px';
    selRect.style.width  = rw + 'px';
    selRect.style.height = rh + 'px';
  }

  let activePointers = {};
  let initialPinchDist = 0, initialScale = 1, initialPinchCenter = {x:0, y:0};
  let pinchStartPan = {x:0, y:0};

  w.addEventListener('pointerdown', e => {
    const onCanvas = e.target === w || e.target.id === 'canvas' ||
                     e.target.id === 'wire-svg' || e.target.id === 'grid-canvas';
    if (!onCanvas) return;
    
    activePointers[e.pointerId] = e;
    
    const keys = Object.keys(activePointers);
    if (keys.length === 2) {
      panning = false; dragSelecting = false;
      w.style.cursor = '';
      const p1 = activePointers[keys[0]], p2 = activePointers[keys[1]];
      initialPinchDist = Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY);
      initialScale = S.scale;
      initialPinchCenter = { x: (p1.clientX + p2.clientX) / 2, y: (p1.clientY + p2.clientY) / 2 };
      pinchStartPan = { x: S.pan.x, y: S.pan.y };
      return;
    }
    
    if (keys.length === 1) {
      if (e.shiftKey) {
        dragSelecting = true;
        dsx = dcx = e.clientX; dsy = dcy = e.clientY;
        selRect.style.display = 'block';
        selRect.style.width = '0'; selRect.style.height = '0';
        selRect.style.left = dsx + 'px'; selRect.style.top = dsy + 'px';
        e.preventDefault(); e.stopPropagation();
      } else {
        panning = true;
        sx = e.clientX; sy = e.clientY;
        sox = S.pan.x; soy = S.pan.y;
        w.style.cursor = 'grabbing';
        deselectAll(); S.selectedNodes = [];
      }
      w.setPointerCapture(e.pointerId);
    }
  });

  window.addEventListener('pointermove', e => {
    if (activePointers[e.pointerId]) activePointers[e.pointerId] = e;
    
    const keys = Object.keys(activePointers);
    if (keys.length === 2) {
      const p1 = activePointers[keys[0]], p2 = activePointers[keys[1]];
      const dist = Math.hypot(p2.clientX - p1.clientX, p2.clientY - p1.clientY);
      const zoomDelta = dist / initialPinchDist;
      
      const minScale = getMinScale();
      const newScale = Math.max(minScale, Math.min(2.5, initialScale * zoomDelta));
      if (newScale === S.scale && zoomDelta === 1) return;
      
      const currentCenter = { x: (p1.clientX + p2.clientX) / 2, y: (p1.clientY + p2.clientY) / 2 };
      const dx = currentCenter.x - initialPinchCenter.x;
      const dy = currentCenter.y - initialPinchCenter.y;
      
      const rect = w.getBoundingClientRect();
      const mx = initialPinchCenter.x - rect.left;
      const my = initialPinchCenter.y - rect.top;
      
      S.pan.x = pinchStartPan.x + dx + (mx - pinchStartPan.x) * (1 - newScale / initialScale);
      S.pan.y = pinchStartPan.y + dy + (my - pinchStartPan.y) * (1 - newScale / initialScale);
      S.scale = newScale;
      
      applyTransform();
      document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
      return;
    }
    
    if (panning && keys.length === 1) {
      S.pan.x = sox + (e.clientX - sx);
      S.pan.y = soy + (e.clientY - sy);
      applyTransform();
    }
    if (dragSelecting && keys.length === 1) {
      dcx = e.clientX; dcy = e.clientY;
      updateSelRect();
    }
  });

  function handlePointerUp(e) {
    if (activePointers[e.pointerId]) delete activePointers[e.pointerId];
    
    const keys = Object.keys(activePointers);
    if (keys.length === 1) {
      const id = keys[0];
      sx = activePointers[id].clientX; sy = activePointers[id].clientY;
      sox = S.pan.x; soy = S.pan.y;
      if (!dragSelecting) { panning = true; w.style.cursor = 'grabbing'; }
    } else if (keys.length === 0) {
      if (panning) { panning = false; w.style.cursor = ''; }
      if (dragSelecting) {
        dragSelecting = false;
        selRect.style.display = 'none';
        const rx1 = Math.min(dsx, dcx), ry1 = Math.min(dsy, dcy);
        const rx2 = Math.max(dsx, dcx), ry2 = Math.max(dsy, dcy);
        const rw = rx2 - rx1, rh = ry2 - ry1;
        if (rw > 6 && rh > 6) {
          S.selectedNodes = [];
          document.querySelectorAll('.node-card').forEach(el => el.classList.remove('selected'));
          Object.values(S.nodes).forEach(n => {
            const el = document.getElementById(n.id);
            if (!el) return;
            const r = el.getBoundingClientRect();
            if (r.right > rx1 && r.left < rx2 && r.bottom > ry1 && r.top < ry2) {
              S.selectedNodes.push(n.id); el.classList.add('selected');
            }
          });
          const cnt = S.selectedNodes.length;
          if (cnt > 0) notify(`${cnt} card${cnt > 1 ? 's' : ''} selected -> Ctrl+G to group`);
        }
      }
    }
  }
  
  window.addEventListener('pointerup', handlePointerUp);
  window.addEventListener('pointercancel', handlePointerUp);

  w.addEventListener('wheel', e => {
    // Let textareas and output bodies scroll natively if hovering over a node
    if (e.target.closest('.node-card')) {
      return;
    }

    e.preventDefault();
    const delta = e.deltaY > 0 ? -0.06 : 0.06;
    const minScale = getMinScale();
    const newScale = Math.max(minScale, Math.min(2.5, S.scale + delta));
    if (newScale === S.scale) return;

    // Point under mouse in canvas space before scaling
    const rect = w.getBoundingClientRect();
    const mx = e.clientX - rect.left;
    const my = e.clientY - rect.top;

    // Adjust pan so the canvas point under the mouse stays fixed
    S.pan.x = mx - (mx - S.pan.x) * (newScale / S.scale);
    S.pan.y = my - (my - S.pan.y) * (newScale / S.scale);
    S.scale = newScale;

    applyTransform();
    document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
  }, { passive: false });
}

/** Bounding box of all node cards + group frames in canvas coordinates. */
function getCanvasContentBounds() {
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  let any = false;
  Object.values(S.nodes).forEach(n => {
    const el = document.getElementById(n.id);
    const w = el ? el.offsetWidth : 200;
    const h = el ? el.offsetHeight : 120;
    minX = Math.min(minX, n.x);
    minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + w);
    maxY = Math.max(maxY, n.y + h);
    any = true;
  });
  Object.values(S.groups || {}).forEach(g => {
    minX = Math.min(minX, g.x);
    minY = Math.min(minY, g.y);
    maxX = Math.max(maxX, g.x + g.w);
    maxY = Math.max(maxY, g.y + g.h);
    any = true;
  });
  if (!any) return null;
  return { minX, minY, maxX, maxY };
}

/** Lowest scale (max zoom-out) allowed before the grid looks overly dense; eases down with more items. */
function getZoomOutGridFloor() {
  const n =
    Object.keys(S.nodes).length + Object.keys(S.groups || {}).length;
  if (n <= 0) return 0.36;
  return Math.max(0.13, Math.min(0.34, 0.34 - Math.log10(n + 1) * 0.078));
}

// Dynamic minimum scale Ã¢â‚¬â€ never zoom out past a sane grid floor unless content needs it smaller
function getMinScale() {
  const wrapper = document.getElementById('canvas-wrapper');
  if (!wrapper) return 0.36;
  const vw = wrapper.offsetWidth;
  const vh = wrapper.offsetHeight;
  const gridFloor = getZoomOutGridFloor();

  const bounds = getCanvasContentBounds();
  if (!bounds) return gridFloor;

  const contentW = bounds.maxX - bounds.minX;
  const contentH = bounds.maxY - bounds.minY;
  if (contentW <= 0 || contentH <= 0) return gridFloor;

  const padding = 0.82;
  const scaleX = (vw * padding) / contentW;
  const scaleY = (vh * padding) / contentH;
  const fitScale = Math.min(scaleX, scaleY);
  const capped = Math.min(1, fitScale);
  if (capped < gridFloor) return capped;
  return Math.max(gridFloor, capped);
}

function applyTransform() {
  document.getElementById('canvas').style.transform = `translate(${S.pan.x}px,${S.pan.y}px) scale(${S.scale})`;
  redrawWires();
  // FTUX step 0 Ã¢â‚¬â€ detect first pan/zoom
  if (window._ftuxPanZoomWatcher && !window._ftuxPanZoomFired && typeof ftuxStep !== 'undefined' && ftuxStep === 0) {
    window._ftuxPanZoomFired = true;
    window._ftuxPanZoomWatcher = false;
    setTimeout(() => showFTUXStep(1), 600);
  }
}

function attachNodeResizeHandles(el, nodeId) {
  if (!el || el.querySelector('.node-resize-root')) return;
  const root = document.createElement('div');
  root.className = 'node-resize-root';
  /* Corners only — edge handles overlapped IN/OUT ports and stole pointer events */
  ['nw', 'ne', 'se', 'sw'].forEach(dir => {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'node-resize-handle';
    b.dataset.dir = dir;
    b.tabIndex = -1;
    b.setAttribute('aria-hidden', 'true');
    b.addEventListener('pointerdown', ev => beginNodeResize(ev, nodeId, dir));
    root.appendChild(b);
  });
  el.appendChild(root);
}

function beginNodeResize(ev, nodeId, dir) {
  ev.stopPropagation();
  ev.preventDefault();
  const el = document.getElementById(nodeId);
  const node = S.nodes[nodeId];
  if (!el || !node) return;
  el.classList.add('resizing');
  const minW = el.classList.contains('output-node') ? 260 : 160;
  const minH = 72;
  const left0 = parseInt(el.style.left, 10) || 0;
  const top0 = parseInt(el.style.top, 10) || 0;
  const w0 = el.offsetWidth;
  const h0 = el.offsetHeight;
  const sx = ev.clientX;
  const sy = ev.clientY;

  const right0 = left0 + w0;
  const bottom0 = top0 + h0;

  function onMove(me) {
    const dx = (me.clientX - sx) / S.scale;
    const dy = (me.clientY - sy) / S.scale;
    let left = left0;
    let top = top0;
    let nw = w0;
    let nh = h0;
    if (dir.includes('e')) nw = Math.max(minW, w0 + dx);
    if (dir.includes('w')) {
      nw = Math.max(minW, w0 - dx);
      left = left0 + (w0 - nw);
    }
    if (dir.includes('s')) nh = Math.max(minH, h0 + dy);
    if (dir.includes('n')) {
      nh = Math.max(minH, h0 - dy);
      top = top0 + (h0 - nh);
    }
    nw = Math.max(minW, snap(Math.round(nw)));
    nh = Math.max(minH, snap(Math.round(nh)));
    if (dir.includes('w')) left = snap(Math.round(right0 - nw));
    else left = snap(Math.round(left0));
    if (dir.includes('n')) top = snap(Math.round(bottom0 - nh));
    else top = snap(Math.round(top0));
    el.style.left = `${left}px`;
    el.style.top = `${top}px`;
    el.style.width = `${nw}px`;
    el.style.height = `${nh}px`;
    redrawWires();
  }

  function onUp() {
    document.removeEventListener('pointermove', onMove);
    document.removeEventListener('pointerup', onUp);
    document.removeEventListener('pointercancel', onUp);
    el.classList.remove('resizing');
    let w = el.offsetWidth;
    let h = el.offsetHeight;
    let lx = parseInt(el.style.left, 10) || 0;
    let ly = parseInt(el.style.top, 10) || 0;
    w = Math.max(minW, snap(Math.round(w)));
    h = Math.max(minH, snap(Math.round(h)));
    if (dir.includes('w')) lx = snap(Math.round(right0 - w));
    else lx = snap(Math.round(left0));
    if (dir.includes('n')) ly = snap(Math.round(bottom0 - h));
    else ly = snap(Math.round(top0));
    el.style.left = `${lx}px`;
    el.style.top = `${ly}px`;
    el.style.width = `${w}px`;
    el.style.height = `${h}px`;
    node.data = node.data || {};
    node.data.boxW = w;
    node.data.boxH = h;
    node.x = lx;
    node.y = ly;
    syncNodeDescLayoutFromCard(nodeId);
    redrawWires();
    snapshotState();
  }

  document.addEventListener('pointermove', onMove);
  document.addEventListener('pointerup', onUp);
  document.addEventListener('pointercancel', onUp);
}

// NODE CREATION
function onDragStart(e) {
  e.dataTransfer.setData('type', e.currentTarget.dataset.type);
  e.dataTransfer.setData('cat', e.currentTarget.dataset.cat);
}

function onDrop(e) {
  e.preventDefault();
  const type = e.dataTransfer.getData('type');
  const cat = e.dataTransfer.getData('cat');
  if (!type) return;
  const cr = document.getElementById('canvas').getBoundingClientRect();
  const x = snap((e.clientX - cr.left) / S.scale);
  const y = snap((e.clientY - cr.top) / S.scale);
  createNode(type, cat, x, y);
}

function addNodeCenter(type, cat) {
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth / 2 - S.pan.x) / S.scale - 90);
  const y = snap((w.offsetHeight / 2 - S.pan.y) / S.scale - 60);
  createNode(type, cat, x + Math.round(Math.random()*4)*GRID - 2*GRID, y + Math.round(Math.random()*4)*GRID);
}

function createNode(type, cat, x, y, initialData = {}) {
  const dataIn = { ...initialData };
  const restoreId = dataIn.__restoreId;
  if ('__restoreId' in dataIn) delete dataIn.__restoreId;
  const data = dataIn;

  let id;
  if (restoreId) {
    id = restoreId;
    const m = /^n(\d+)$/.exec(String(id));
    if (m) S.nodeCount = Math.max(S.nodeCount, +m[1]);
  } else {
    id = 'n' + (++S.nodeCount);
  }
  const def = NODE_DEFS.find(d => d.type === type);
  if (!def) return;
  const catC = CATS[cat] || CATS.custom;
  const typeC = type === 'custom'
    ? nextCustomColor()
    : (NODE_COLORS[type] || { color: catC.color, rgb: catC.rgb });
  const isBeat = cat === 'beat';

  const el = document.createElement('div');
  const isOutputNode = type === 'preview' || type === 'script' || type === 'scriptWriter';
  el.className = 'node-card' + (isOutputNode ? ' output-node' : '') + (type === 'directorPrompt' ? ' director-prompt-node' : '');
  el.id = id;
  el.dataset.cat = cat;
  el.dataset.type = type;
  el.style.left = x + 'px';
  el.style.top  = y + 'px';
  el.style.setProperty('--glow', typeC.color);
  el.style.setProperty('--glow-rgb', typeC.rgb);
  const boxW = data.boxW != null ? +data.boxW : 0;
  const boxH = data.boxH != null ? +data.boxH : 0;
  if (boxW >= 120) el.style.width = `${Math.round(boxW)}px`;
  if (boxH >= 48) el.style.height = `${Math.round(boxH)}px`;

  const name = data.name || (type === 'director' ? 'Director' : def.label);
  const desc = data._desc || '';

  if (type === 'directorPrompt') {
    const tagFieldDp = def.fields.find(f => f.t === 'tags');
    const activeTagsDp = tagFieldDp ? (data[tagFieldDp.k] || '').split(',').filter(Boolean).slice(0, 3) : [];
    el.className = 'node-card director-prompt-node';
    el.innerHTML = `
      <div class="node-top-bar" style="background:${typeC.color}"></div>
      <div class="node-head">
        <div class="node-head-icon" style="color:${typeC.color}">${def.icon}</div>
        <div class="node-head-info"><div class="node-name" id="name_${id}">${name}</div></div>
        <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">DIRECTOR</div>
      </div>
      <div class="node-desc-wrap">
        <textarea class="node-desc-ta" id="desc_${id}" spellcheck="false"
          placeholder="Story idea -> same as the bottom Director's Prompt dock..."
          oninput="onNodeDescInput('${id}',this)"
          onfocus="onNodeDescFocus('${id}')"
          onblur="onNodeDescBlur('${id}')"
          onkeydown="if(event.key==='Tab'){event.preventDefault()}"
        >${desc}</textarea>
        <div class="node-desc-gradient" id="descgrad_${id}" style="--g-rgb:${typeC.rgb}"></div>
      </div>
      <div class="node-tag-pills" id="pills_${id}">
        ${activeTagsDp.map(t => `<span class="node-pill" style="border-color:rgba(${typeC.rgb},0.25);color:${typeC.color}">${t}</span>`).join('')}
      </div>
      <button type="button" class="director-build-btn" onclick="runDirectorPromptBuild('${id}');event.stopPropagation();" onpointerdown="event.stopPropagation()"><span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg></span>BUILD STORY CARDS</button>
      <div class="node-port in" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
      <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    `;
    makeDraggable(el);
    attachNodeResizeHandles(el, id);
    el.addEventListener('click', e => {
      if (e.target.classList.contains('node-port') || e.target.classList.contains('director-build-btn')) return;
      if (e.shiftKey) {
        if (!S.selectedNodes.includes(id)) {
          S.selectedNodes.push(id);
          el.classList.add('selected');
          notify(`${S.selectedNodes.length} cards selected -> Ctrl+G to group`);
        } else {
          S.selectedNodes = S.selectedNodes.filter(x => x !== id);
          el.classList.remove('selected');
        }
      } else {
        S.selectedNodes = [];
        selectNode(id);
      }
    });
    el.addEventListener('dblclick', e => {
      if (e.target.classList.contains('node-port') || e.target.classList.contains('node-desc-ta')) return;
      e.stopPropagation();
      openNodePanel(id);
    });
    el.addEventListener('contextmenu', e => {
      e.preventDefault();
      S.ctxTarget = id;
      showCtx(e.clientX, e.clientY);
    });
    document.getElementById('canvas').appendChild(el);
    S.nodes[id] = { id, type, cat, def, typeC, data: { name, _desc: desc, ...data }, x, y };
    notify(`${def.label} added`);
    ftuxNotify('node', id);
    snapshotState();
    return id;
  }

  if (isOutputNode) {
    if (type === 'scriptWriter') {
      const writerScript = data.writerScript || '';
      const wc = writerScript.trim() ? writerScript.trim().split(/\s+/).filter(Boolean).length : 0;
      const pages = estimateScriptPagesFromText(writerScript);
      const firstLine = firstScriptPreviewLine(writerScript);
      const edited = data.writerMeta?.lastEditedAt;
      const rel = formatWriterRelativeTime(edited);
      const titleHint = (data.title || '').trim();
      const configHintsSw = titleHint ? titleHint : '';
      const bodyHtml = !writerScript.trim()
        ? `<span class="script-writer-empty-title">No script yet.</span><span class="script-writer-empty-sub">Double-click to open.</span>`
        : `<span class="script-writer-excerpt">${firstLine || '-'}</span><div class="script-writer-meta">${pages} page${pages === 1 ? '' : 's'} · ${wc} words${rel ? ` · Last edited ${rel}` : ''}</div>`;
      el.innerHTML = `
      <div class="node-top-bar" style="background:${typeC.color}"></div>
      <div class="node-head">
        <div class="node-head-icon script-writer-node-icon" style="color:${typeC.color}" aria-hidden="true">✍</div>
        <div class="node-head-info"><div class="node-name" id="name_${id}">${name}</div></div>
        <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">SCRIPT</div>
      </div>
      <div class="script-writer-node-rule"></div>
      <div id="outputcfg_${id}" class="node-output-meta" style="padding:4px 14px 6px;font-size:9px;letter-spacing:0.08em;color:rgba(255,255,255,0.35);min-height:16px;display:flex;align-items:center;gap:4px;">${configHintsSw || '✍ Script Writer'}</div>
      <div class="node-output-body script-writer-snippet" id="output_${id}" onpointerdown="event.stopPropagation()">
        ${bodyHtml}
      </div>
      <button type="button" class="node-output-gen-btn script-writer-open-btn" onclick="openScriptWriter('${id}')" onpointerdown="event.stopPropagation()"><span class="script-writer-play" aria-hidden="true">▶</span> OPEN WRITER</button>
      <div class="node-port in"  data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
      <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    `;
      makeDraggable(el);
      attachNodeResizeHandles(el, id);
      el.addEventListener('click', e => {
        if (e.target.classList.contains('node-port') || e.target.classList.contains('node-output-body') || e.target.classList.contains('script-writer-open-btn')) return;
        selectNode(id);
      });
      el.addEventListener('dblclick', e => {
        if (e.target.classList.contains('node-port')) return;
        e.stopPropagation();
        openScriptWriter(id);
      });
      const canvas = document.getElementById('canvas');
      canvas.appendChild(el);
      S.nodes[id] = {
        id, type, cat, x, y, def,
        data: {
          ...data,
          writerScript,
          writerMeta: data.writerMeta && typeof data.writerMeta === 'object'
            ? { notes: [], writerBeatOrder: [], ...data.writerMeta }
            : { notes: [], writerBeatOrder: [] },
        },
        typeC,
      };
      S.nodes[id].def = def;
      redrawWires();
      updateActDots();
      ftuxNotify('node', id);
      snapshotState();
      return id;
    }

    const genLabel = type === 'preview'
      ? `<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg></span>GENERATE PREVIEW`
      : `<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>GENERATE SCRIPT`;
    const genFn = type === 'preview' ? `generatePreviewNode('${id}')` : `generateScriptNode('${id}')`;
    const storedContent = data.content || '';
    const fmt = data.format || ''; const dur = data.duration || ''; const tone = data.tone || ''; const tov = data.toneVoice || '';
    const configHints = [fmt, dur, tone, tov].filter(Boolean).join(' · ');
    el.innerHTML = `
      <div class="node-top-bar" style="background:${typeC.color}"></div>
      <div class="node-head">
        <div class="node-head-icon" style="color:${typeC.color}">${def.icon}</div>
        <div class="node-head-info"><div class="node-name" id="name_${id}">${name}</div></div>
        <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">${type.toUpperCase()}</div>
      </div>
      <div id="outputcfg_${id}" class="node-output-meta" style="padding:4px 14px 6px;font-size:9px;letter-spacing:0.08em;color:rgba(255,255,255,0.35);min-height:16px;display:flex;align-items:center;gap:4px;">${configHints || `<svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor" style="opacity:0.4"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg> double-click to configure`}</div>
      <div class="node-output-body" id="output_${id}" onpointerdown="event.stopPropagation()">
        ${storedContent ? storedContent : `<span class="node-output-empty">Hit the button below to generate...</span>`}
      </div>
      <div class="node-output-actions">
        <button type="button" class="node-output-copy-btn" title="Copy output" aria-label="Copy text" onclick="copyOutputNodeText('${id}');event.stopPropagation();" onpointerdown="event.stopPropagation()"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg></button>
      <button class="node-output-gen-btn" onclick="${genFn}" onpointerdown="event.stopPropagation()">${genLabel}</button>
      </div>
      <div class="node-port in"  data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
      <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    `;
    makeDraggable(el);
    attachNodeResizeHandles(el, id);
    el.addEventListener('click', e => {
      if (e.target.classList.contains('node-port') || e.target.classList.contains('node-output-body')) return;
      selectNode(id);
    });
    el.addEventListener('dblclick', e => {
      if (e.target.classList.contains('node-port')) return;
      e.stopPropagation();
      openNodePanel(id);
    });
    const canvas = document.getElementById('canvas');
    canvas.appendChild(el);
    S.nodes[id] = { id, type, cat, x, y, def, data: { ...data, content: storedContent }, typeC };
    S.nodes[id].def = def;
    redrawWires();
    updateActDots();
    ftuxNotify('node', id);
    snapshotState();
    return id;
  }

  // Sample tag pills from first tag field
  const tagField = def.fields.find(f => f.t === 'tags');
  const activeTags = tagField ? (data[tagField.k] || '').split(',').filter(Boolean).slice(0,3) : [];

  el.innerHTML = `
    <div class="node-top-bar" style="background:${typeC.color}"></div>
    ${isBeat ? `<div class="beat-number" id="beatnum_${id}">BEAT -</div>` : ''}
    <div class="node-head">
      <div class="node-head-icon" style="color:${typeC.color}">${def.icon}</div>
      <div class="node-head-info">
        <div class="node-name" id="name_${id}">${name}</div>
      </div>
      <div class="node-cat-badge" style="background:rgba(${typeC.rgb},0.12);color:${typeC.color}">${type.toUpperCase()}</div>
    </div>
    <div class="node-desc-wrap">
      <textarea class="node-desc-ta" id="desc_${id}" spellcheck="false"
        placeholder="Describe this ${def.label.toLowerCase()}..."
        oninput="onNodeDescInput('${id}',this)"
        onfocus="onNodeDescFocus('${id}')"
        onblur="onNodeDescBlur('${id}')"
        onkeydown="if(event.key==='Tab'){event.preventDefault()}"
      >${desc}</textarea>
      <div class="node-desc-gradient" id="descgrad_${id}" style="--g-rgb:${typeC.rgb}"></div>
    </div>
    <div class="node-tag-pills" id="pills_${id}">
      ${activeTags.map(t => `<span class="node-pill" style="border-color:rgba(${typeC.rgb},0.25);color:${typeC.color}">${t}</span>`).join('')}
    </div>
    <div class="node-port in" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
    <div class="node-port out" data-id="${id}" onpointerdown="startWire(event,'${id}')"></div>
  `;

  makeDraggable(el);
  attachNodeResizeHandles(el, id);

  el.addEventListener('click', e => {
    if (e.target.classList.contains('node-port')) return;
    if (e.shiftKey) {
      if (!S.selectedNodes.includes(id)) {
        S.selectedNodes.push(id);
        el.classList.add('selected');
        notify(`${S.selectedNodes.length} cards selected -> Ctrl+G to group`);
      } else {
        S.selectedNodes = S.selectedNodes.filter(x => x !== id);
        el.classList.remove('selected');
      }
    } else {
      S.selectedNodes = [];
      selectNode(id);
    }
  });

  el.addEventListener('dblclick', e => {
    if (e.target.classList.contains('node-port') || e.target.classList.contains('node-desc-ta')) return;
    e.stopPropagation();
    openNodePanel(id);
    // FTUX hook Ã¢â‚¬â€ stopPropagation blocks document listener so notify here directly
    if (window._ftuxDblClickWatcher) {
      const cb = window._ftuxDblClickWatcher;
      window._ftuxDblClickWatcher = null;
      cb();
    }
  });

  el.addEventListener('contextmenu', e => {
    e.preventDefault();
    S.ctxTarget = id;
    showCtx(e.clientX, e.clientY);
  });

  document.getElementById('canvas').appendChild(el);

  S.nodes[id] = { id, type, cat, def, typeC,
    data: { name, _desc: desc, ...data },
    x, y
  };

  notify(`${def.label} added`);
  ftuxNotify('node', id);
  snapshotState();
  return id;
}

function syncNodeDescLayoutFromCard(nodeId) {
  const card = document.getElementById(nodeId);
  const ta = document.getElementById(`desc_${nodeId}`);
  if (!card || !ta) return;
  if (String(card.style.height || '').trim()) ta.style.height = '';
}

function onNodeDescInput(id, ta) {
  const node = S.nodes[id];
  if (!node) return;
  const card = document.getElementById(id);
  const cardHasFixedH = card && String(card.style.height || '').trim() !== '';
  // Auto-resize when card height is natural; if user resized the card, let flex/CSS own the textarea height
  const words = ta.value.trim().split(/\s+/).filter(Boolean);
  if (cardHasFixedH) {
    ta.style.height = '';
  } else if (words.length <= 150) {
    ta.style.height = 'auto';
    ta.style.height = Math.min(ta.scrollHeight, 200) + 'px';
  }
  node.data._desc = ta.value;
  // Pulse gradient
  const grad = document.getElementById('descgrad_' + id);
  if (grad) {
    grad.classList.remove('active');
    void grad.offsetWidth; // reflow
    grad.classList.add('active');
  }
  // Update tag pills from first tag field
  updateNodePills(id);
}

function onNodeDescFocus(id) {
  const grad = document.getElementById('descgrad_' + id);
  if (grad) grad.style.opacity = '0.5';
  document.getElementById(id)?.classList.add('editing');
}

function onNodeDescBlur(id) {
  const grad = document.getElementById('descgrad_' + id);
  if (grad) { grad.classList.remove('active'); grad.style.opacity = '0'; }
  document.getElementById(id)?.classList.remove('editing');
  snapshotState(); // snapshot when user stops typing
}

function updateOutputNodeConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const el = document.getElementById(`outputcfg_${id}`);
  if (!el) return;
  if (node.type === 'scriptWriter') {
    const titleHint = (node.data?.title || '').trim();
    el.textContent = titleHint || '✍ Working title · open writer to draft';
    return;
  }
  if (node.type !== 'preview' && node.type !== 'script') return;
  const fmt = node.data?.format || '';
  const dur = node.data?.duration || '';
  const tone = node.data?.tone || '';
  const tov = node.data?.toneVoice || '';
  const hints = [fmt, dur, tone, tov].filter(Boolean).join(' · ');
  el.innerHTML = hints || '<span style="display:inline-flex;align-items:center;gap:3px;opacity:0.4"><svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor"><path d="M19.14,12.94c0.04-0.3,0.06-0.61,0.06-0.94c0-0.32-0.02-0.64-0.07-0.94l2.03-1.58c0.18-0.14,0.23-0.41,0.12-0.61l-1.92-3.32c-0.12-0.22-0.37-0.29-0.59-0.22l-2.39,0.96c-0.5-0.38-1.03-0.7-1.62-0.94L14.4,2.81c-0.04-0.24-0.24-0.41-0.48-0.41h-3.84c-0.24,0-0.43,0.17-0.47,0.41L9.25,5.35C8.66,5.59,8.12,5.92,7.63,6.29L5.24,5.33c-0.22-0.08-0.47,0-0.59,0.22L2.74,8.87C2.62,9.08,2.66,9.34,2.86,9.48l2.03,1.58C4.84,11.36,4.8,11.69,4.8,12s0.02,0.64,0.07,0.94l-2.03,1.58c-0.18,0.14-0.23,0.41-0.12,0.61l1.92,3.32c0.12,0.22,0.37,0.29,0.59,0.22l2.39-0.96c0.5,0.38,1.03,0.7,1.62,0.94l0.36,2.54c0.05,0.24,0.24,0.41,0.48,0.41h3.84c0.24,0,0.44-0.17,0.47-0.41l0.36-2.54c0.59-0.24,1.13-0.56,1.62-0.94l2.39,0.96c0.22,0.08,0.47,0,0.59-0.22l1.92-3.32c0.12-0.22,0.07-0.47-0.12-0.61L19.14,12.94z M12,15.6c-1.98,0-3.6-1.62-3.6-3.6s1.62-3.6,3.6-3.6s3.6,1.62,3.6,3.6S13.98,15.6,12,15.6z"/></svg> double-click to configure</span>';
}

function refreshScriptWriterCard(id) {
  const node = S.nodes[id];
  if (!node || node.type !== 'scriptWriter') return;
  const out = document.getElementById(`output_${id}`);
  const cfg = document.getElementById(`outputcfg_${id}`);
  const writerScript = node.data.writerScript || '';
  const trimmed = writerScript.trim();
  const wc = trimmed ? trimmed.split(/\s+/).filter(Boolean).length : 0;
  const pages = estimateScriptPagesFromText(writerScript);
  const firstLine = firstScriptPreviewLine(writerScript);
  const edited = node.data.writerMeta?.lastEditedAt;
  const rel = formatWriterRelativeTime(edited);
  if (cfg) {
    const titleHint = (node.data.title || '').trim();
    cfg.textContent = titleHint || '✍ Script Writer · double-click to open';
  }
  if (out) {
    if (!trimmed) {
      out.innerHTML =
        `<span class="script-writer-empty-title">No script yet.</span>` +
        `<span class="script-writer-empty-sub">Double-click to open.</span>`;
    } else {
      out.innerHTML =
        `<span class="script-writer-excerpt">${firstLine || 'Ã¢â‚¬â€'}</span>` +
        `<div class="script-writer-meta">${pages} page${pages === 1 ? '' : 's'} · ${wc} words` +
        (rel ? ` · Last edited ${rel}` : '') +
        `</div>`;
    }
  }
}

function updateNodePills(id) {
  const node = S.nodes[id];
  if (!node) return;
  const tagField = node.def.fields.find(f => f.t === 'tags');
  const pills = document.getElementById('pills_' + id);
  if (!pills || !tagField) return;
  const active = (node.data[tagField.k] || '').split(',').filter(Boolean).slice(0,3);
  const { color, rgb } = node.typeC;
  pills.innerHTML = active.map(t =>
    `<span class="node-pill" style="border-color:rgba(${rgb},0.25);color:${color}">${t}</span>`
  ).join('');
}

// Open left panel with node-specific config on double-click
let nodePanelTimer = null;
// Open RIGHT panel with node-specific config on double-click
// Right panel stays open until dblclick on canvas or right edge strip
let rightPanelLocked = false;

function openNodePanel(id) {
  const node = S.nodes[id];
  if (!node) return;
  selectNode(id);
  rightPanelLocked = true;
  openRightPanel();
  renderRightNodeConfig(id);
}

function updateGridClass() {
  // Panels are fixed overlays Ã¢â‚¬â€ canvas never moves unless pinned
  // Pinned is handled separately via pinned-left/right/both classes
}

function openRightPanel() {
  const panel = document.getElementById('right-panel');
  S.rightVisible = true;
  panel.classList.add('open');
  updateGridClass();
  ftuxNotify('rightPanel');
}

function closeRightPanel() {
  rightPanelLocked = false;
  collapsePanel('right');
}

function renderRightNodeConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const cfg = document.getElementById('tab-config');
  cfg.style.setProperty('--cfg-accent', color);
  cfg.style.setProperty('--cfg-accent-rgb', rgb);

  // Switch to config tab
  document.querySelectorAll('.panel-tab').forEach((t,i) => t.classList.toggle('active', i===0));
  document.querySelectorAll('.panel-body').forEach(b => b.classList.remove('active'));
  cfg.classList.add('active');

  // Ã¢â€â‚¬Ã¢â€â‚¬ Header with icon + editable name Ã¢â€â‚¬Ã¢â€â‚¬
  let html = `<div class="cfg-root">
  <div class="cfg-node-header">
    <div class="cfg-node-icon-wrap" style="color:${color}">
      ${node.def.icon}
    </div>
    <div class="cfg-node-meta">
      <input class="cfg-name-input" value="${node.data.name || ''}"
        placeholder="${node.def.label}"
        oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
      <div class="cfg-node-subtitle">${node.def.label.toUpperCase()} Ã‚Â· ${(node.cat).toUpperCase()}</div>
    </div>
  </div>`;

  // Ã¢â€â‚¬Ã¢â€â‚¬ Custom node fields Ã¢â€â‚¬Ã¢â€â‚¬
  if (node.type === 'custom') {
    html += `<div class="cfg-section">`;
    html += renderCustomNodeFields(id, node);
    html += `</div>`;
  } else {
    // Ã¢â€â‚¬Ã¢â€â‚¬ Standard fields Ã¢â€â‚¬Ã¢â€â‚¬
    node.def.fields.forEach(f => {
      if (f.k === 'name') return;
      const val = node.data[f.k] || '';
      html += `<div class="cfg-section">
        <div class="cfg-label">${f.l}</div>`;

      if (f.t === 'input') {
        html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}"
          oninput="updateField('${id}','${f.k}',this.value)">`;
      } else if (f.t === 'textarea') {
        html += `<textarea class="cfg-textarea" spellcheck="false" placeholder="${f.p||''}"
          oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;
      } else if (f.t === 'select') {
        html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
          <option value="">Ã¢â‚¬â€ select Ã¢â‚¬â€</option>
          ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
        </select>`;
      } else if (f.t === 'tags') {
        const active = val.split(',').filter(Boolean);
        const custom = active.filter(a => !f.o.includes(a));
        html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
          ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}"
            onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
          ${custom.map(t=>`<span class="cfg-tag active"
            onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} Ãƒâ€”</span>`).join('')}
        </div>
        <div class="cfg-tag-input-row">
          <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
            onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
          <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
        </div>`;
      }
      html += `</div>`;
    });
  }

  // Ã¢â€â‚¬Ã¢â€â‚¬ Notes always at bottom Ã¢â€â‚¬Ã¢â€â‚¬
  const notes = node.data._notes || '';
  html += `<div class="cfg-notes-section">
    <div class="cfg-label">NOTES</div>
    <textarea class="cfg-textarea" spellcheck="false"
      placeholder="Extra notes fed into story generation..."
      oninput="updateField('${id}','_notes',this.value)">${notes}</textarea>
  </div>`;

  // Append an explicit delete button for iPad/Mobile users who don't have a Del key
  html += `
  <div class="cfg-delete-wrap">
    <button class="cfg-delete-btn"
      onclick="deleteNode('${id}'); closeRightPanel(); snapshotState();">DELETE NODE</button>
  </div></div>`;

  cfg.innerHTML = html;
}

function renderCustomNodeFields(id, node) {
  const fields = node.data._customFields || [];
  let html = '';
  fields.forEach((f, i) => {
    html += `<div class="cfg-custom-field">
      <div class="cfg-label">
        <span>${f.label}</span>
        <span class="cfg-label-actions" onclick="removeCustomField('${id}',${i})"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z"/></svg></span>
      </div>`;
    if (f.type === 'text') {
      html += `<input class="cfg-input" value="${f.value||''}" placeholder="Value..."
        oninput="updateCustomField('${id}',${i},this.value)">`;
    } else if (f.type === 'textarea') {
      html += `<textarea class="cfg-textarea" spellcheck="false" placeholder="Value..."
        oninput="updateCustomField('${id}',${i},this.value)">${f.value||''}</textarea>`;
    } else if (f.type === 'tags') {
      const active = (f.value||'').split(',').filter(Boolean);
      html += `<div class="cfg-tags" id="ctags_${id}_${i}">
        ${active.map(t=>`<span class="cfg-tag active" onclick="removeCustomTag('${id}',${i},'${t}',this)">${t} Ãƒâ€”</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add tag..." id="cti_${id}_${i}"
          onkeydown="if(event.key==='Enter')addCustomFieldTag('${id}',${i},this)">
        <button class="cfg-add-btn" onclick="addCustomFieldTag('${id}',${i},document.getElementById('cti_${id}_${i}'))">+</button>
      </div>`;
    }
    html += `</div>`;
  });

  // Add field buttons
  html += `<div class="cfg-add-btn-row">
    <button class="cfg-add-btn cfg-add-btn-wide" onclick="addCustomField('${id}','text')">+ Text</button>
    <button class="cfg-add-btn cfg-add-btn-wide" onclick="addCustomField('${id}','textarea')">+ Area</button>
    <button class="cfg-add-btn cfg-add-btn-wide" onclick="addCustomField('${id}','tags')">+ Tags</button>
  </div>`;
  return html;
}

function addCustomField(id, type) {
  const node = S.nodes[id];
  if (!node) return;
  if (!node.data._customFields) node.data._customFields = [];
  const label = prompt('Field label:') || 'Field';
  node.data._customFields.push({ label, type, value: '' });
  renderRightNodeConfig(id);
}

function updateCustomField(id, idx, val) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  node.data._customFields[idx].value = val;
}

function removeCustomField(id, idx) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  node.data._customFields.splice(idx, 1);
  renderRightNodeConfig(id);
}

function addCustomFieldTag(id, idx, input) {
  const v = input.value.trim();
  if (!v) return;
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  const f = node.data._customFields[idx];
  const tags = (f.value||'').split(',').filter(Boolean);
  if (!tags.includes(v)) { tags.push(v); f.value = tags.join(','); }
  input.value = '';
  renderRightNodeConfig(id);
}

function removeCustomTag(id, idx, tag, el) {
  const node = S.nodes[id];
  if (!node?.data._customFields) return;
  const f = node.data._customFields[idx];
  f.value = (f.value||'').split(',').filter(t => t !== tag).join(',');
  el.remove();
}

function renderNodePanelConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const lib = document.getElementById('node-lib');
  const header = document.querySelector('#left-panel .panel-header span');
  if (header) header.textContent = node.def.label.toUpperCase() + ' Ã¢â‚¬â€ CONFIG';

  // Replace node-lib content with this node's fields
  let html = `<div style="padding:12px 14px">
    <div style="font-family:'Syne',sans-serif;font-size:13px;font-weight:700;color:${color};margin-bottom:14px;display:flex;align-items:center;gap:8px">
      <span>${node.def.icon}</span>${node.data.name || node.def.label}
    </div>`;

  // Name field
  html += `<div style="margin-bottom:11px">
    <div class="cfg-label">NAME</div>
    <input class="cfg-input" value="${node.data.name || ''}" placeholder="${node.def.label}"
      oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
  </div>`;

  node.def.fields.forEach(f => {
    const val = node.data[f.k] || '';
    html += `<div style="margin-bottom:11px"><div class="cfg-label">${f.l}</div>`;
    if (f.t === 'input') {
      html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}" oninput="updateField('${id}','${f.k}',this.value)">`;
    } else if (f.t === 'textarea') {
      html += `<textarea class="cfg-textarea" spellcheck="false" placeholder="${f.p||''}" oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;
    } else if (f.t === 'select') {
      html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
        <option value="">Ã¢â‚¬â€ select Ã¢â‚¬â€</option>
        ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
      </select>`;
    } else if (f.t === 'tags') {
      const active = val.split(',').filter(Boolean);
      const custom = active.filter(a => !f.o.includes(a));
      html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
        ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}" onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
        ${custom.map(t=>`<span class="cfg-tag active" onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} Ãƒâ€”</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
          onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
        <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
      </div>`;
    }
    html += `</div>`;
  });
  html += `</div>`;

  // Temporarily replace lib content
  lib.innerHTML = html;
  lib.dataset.mode = 'node';
  lib.dataset.nodeId = id;
}

function restoreLibPanel() {
  // Left panel always shows node library Ã¢â‚¬â€ nothing to restore
}

function resetNodePanelTimer() {
  // No-op Ã¢â‚¬â€ right panel handles its own collapse
}

// Panel auto-collapse on mouseleave after 1s
function initPanelAutoCollapse() {
  let leftPinned = false, rightPinned = false;
  let leftLeaveTimer = null, rightLeaveTimer = null;

  const leftPanel  = document.getElementById('left-panel');
  const leftTrigger  = document.getElementById('left-trigger');
  const rightPanel = document.getElementById('right-panel');
  const rightTrigger = document.getElementById('right-trigger');

  // Ã¢â€â‚¬Ã¢â€â‚¬ LEFT Ã¢â€â‚¬Ã¢â€â‚¬
  leftTrigger?.addEventListener('mouseenter', () => {
    clearTimeout(leftLeaveTimer);
    if (!S.leftVisible) { S.leftVisible = true; leftPanel.classList.add('open'); updateGridClass(); }
  });
  leftTrigger?.addEventListener('click', e => {
    if (e.detail > 1) return;
    if (leftPinned) { leftPinned = false; leftTrigger.classList.remove('panel-pinned'); collapsePanel('left'); }
    else { leftPinned = true; leftTrigger.classList.add('panel-pinned'); S.leftVisible = true; leftPanel.classList.add('open'); }
    const app=document.getElementById('app');app.classList.toggle('pinned-left',leftPinned);app.classList.toggle('pinned-right',rightPinned);app.classList.toggle('pinned-both',leftPinned&&rightPinned);
  });
  leftTrigger?.addEventListener('dblclick', () => {
    leftPinned = !leftPinned;
    leftTrigger.classList.toggle('panel-pinned', leftPinned);
    if (leftPinned) { S.leftVisible = true; leftPanel.classList.add('open'); updateGridClass(); }
    else collapsePanel('left');
  });
  leftPanel?.addEventListener('mouseenter', () => clearTimeout(leftLeaveTimer));
  leftPanel?.addEventListener('mouseleave', () => {
    if (leftPinned) return;
    if (document.getElementById('ftux-tooltip')?.classList.contains('active')) return;
    leftLeaveTimer = setTimeout(() => collapsePanel('left'), 1000);
  });

  // Ã¢â€â‚¬Ã¢â€â‚¬ RIGHT Ã¢â€â‚¬Ã¢â€â‚¬
  rightTrigger?.addEventListener('mouseenter', () => {
    clearTimeout(rightLeaveTimer);
    if (!S.rightVisible) openRightPanel();
  });
  rightTrigger?.addEventListener('click', e => {
    if (e.detail > 1) return;
    if (rightPinned) { rightPinned = false; rightPanelLocked = false; rightTrigger.classList.remove('panel-pinned'); collapsePanel('right'); }
    else { rightPinned = true; rightPanelLocked = false; rightTrigger.classList.add('panel-pinned'); openRightPanel(); }
    const app=document.getElementById('app');app.classList.toggle('pinned-left',leftPinned);app.classList.toggle('pinned-right',rightPinned);app.classList.toggle('pinned-both',leftPinned&&rightPinned);
  });
  rightTrigger?.addEventListener('dblclick', () => {
    rightPinned = !rightPinned; rightPanelLocked = false;
    rightTrigger.classList.toggle('panel-pinned', rightPinned);
    if (rightPinned) openRightPanel(); else collapsePanel('right');
  });
  rightPanel?.addEventListener('mouseenter', () => clearTimeout(rightLeaveTimer));
  rightPanel?.addEventListener('mouseleave', () => {
    if (rightPinned || rightPanelLocked) return;
    if (document.getElementById('ftux-tooltip')?.classList.contains('active')) return;
    rightLeaveTimer = setTimeout(() => collapsePanel('right'), 1000);
  });

  // Canvas dblclick Ã¢â€ â€™ dismiss locked right panel if not pinned
  document.getElementById('canvas-wrapper')?.addEventListener('dblclick', e => {
    const onCanvas = ['canvas-wrapper','canvas','grid-canvas','wire-svg'].includes(e.target.id);
    if (onCanvas && rightPanelLocked && !rightPinned) closeRightPanel();
  });
}

function showPanel(side) {
  if (side === 'left'  && !S.leftVisible)  togglePanel('left');
  if (side === 'right' && !S.rightVisible) togglePanel('right');
}

function collapsePanel(side) {
  const panel = document.getElementById(side + '-panel');
  if (side === 'left') S.leftVisible = false;
  else S.rightVisible = false;
  panel?.classList.remove('open');
  updateGridClass();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// DRAG & SNAP
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function makeDraggable(el) {
  let dragging = false, sx, sy, ox, oy;
  let pendingGroupAccept = null;

  el.addEventListener('pointerdown', e => {
    if (e.target.classList.contains('node-port') || e.target.closest('.node-inline-edit') || e.target.closest('.node-resize-handle')) return;
    if (navigator.vibrate) navigator.vibrate(10); // Haptic feedback on hold
    dragging = true;
    sx = e.clientX; sy = e.clientY;
    ox = parseInt(el.style.left) || 0;
    oy = parseInt(el.style.top)  || 0;
    el.style.zIndex = 30;
    e.stopPropagation();
    el.setPointerCapture(e.pointerId);
  });

  el.addEventListener('pointermove', e => {
    if (!dragging) return;
    const dx = (e.clientX - sx) / S.scale;
    const dy = (e.clientY - sy) / S.scale;
    const nx = snap(ox + dx), ny = snap(oy + dy);
    el.style.left = nx + 'px';
    el.style.top  = ny + 'px';
    const id = el.id;
    if (S.nodes[id]) { S.nodes[id].x = nx; S.nodes[id].y = ny; }
    redrawWires();

    // Check if hovering over a group Ã¢â‚¬â€ show accept glow
    const nw = el.offsetWidth, nh = el.offsetHeight;
    pendingGroupAccept = checkGroupAccept(id, nx, ny, nw, nh);
  });

  el.addEventListener('pointerup', e => {
    if (!dragging) return;
    dragging = false;
    el.style.zIndex = '';
    el.releasePointerCapture(e.pointerId);

    // If released over a group Ã¢â‚¬â€ suck it in
    if (pendingGroupAccept) {
      document.querySelectorAll('.group-node.accepting').forEach(g => g.classList.remove('accepting'));
      // Pass current node canvas position as drop point
      const n = S.nodes[el.id];
      addNodeToGroup(el.id, pendingGroupAccept, n?.x, n?.y);
      if (navigator.vibrate) navigator.vibrate(20); // click in
      pendingGroupAccept = null;
    } else {
      document.querySelectorAll('.group-node.accepting').forEach(g => g.classList.remove('accepting'));
      snapshotState(); // snapshot after move
    }
  });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SELECTION & INLINE EDIT
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function selectNode(id) {
  deselectAll();
  S.selected = id;
  S.selectedNodes = [];
  document.getElementById(id)?.classList.add('selected', 'editing');
  // Always blur whatever is focused so Delete key works immediately
  if (document.activeElement && document.activeElement !== document.body) {
    document.activeElement.blur();
  }
  const configTabActive = document.querySelector('#right-panel .panel-tab[data-tab="config"]')?.classList.contains('active');
  if (S.rightVisible && configTabActive) renderRightNodeConfig(id);
}

function deselectAll() {
  document.querySelectorAll('.node-card').forEach(n => n.classList.remove('selected'));
  // Keep editing glow only on editing nodes
  S.selected = null;
}

function openInlineEdit(id) {
  document.querySelectorAll('.node-inline-edit').forEach(e => e.classList.remove('visible'));
  document.getElementById('edit_' + id)?.classList.add('visible');
  document.getElementById('ename_' + id)?.focus();
  selectNode(id);
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    const wv = document.getElementById('writer-view');
    if (wv?.classList.contains('visible')) {
      if (window.StoryWriterEnv?.handleEscape?.()) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      closeScriptWriter(true);
      return;
    }
    const mfm = document.getElementById('master-flow-modal');
    if (mfm && mfm.style.display === 'flex') {
      e.preventDefault();
      closeMasterFlowModal();
      return;
    }
    if (S.focusMode) {
      e.preventDefault();
      exitFocusMode();
      return;
    }
    document.querySelectorAll('.node-inline-edit').forEach(el => el.classList.remove('visible'));
    closeCmd();
    closeGenModal();
    closeSettings();
    closeHelp();
    closeTemplateGallery();
    closeTabSearch();
    if (S.dockOpen) toggleDock();
    document.getElementById('shortcut-guide').classList.remove('visible');
    S.shortcutsOpen = false;
  }
  // Only block shortcuts if user is typing in a panel input (seed, search, API key fields)
  const ae = document.activeElement;
  const isTyping = ae && ae !== document.body &&
    (ae.tagName === 'INPUT' || ae.tagName === 'TEXTAREA' || ae.contentEditable === 'true') &&
    (ae.closest('#left-panel') || ae.closest('#right-panel') || ae.closest('#prompt-dock-shell') || ae.closest('#command-bar') || ae.closest('#tab-search') ||
      ae.closest('#writer-view') || ae.closest('#settings-modal') || ae.closest('#gen-modal') || ae.closest('#help-modal') ||
      ae.closest('#template-gallery-modal') ||
      ae.classList.contains('node-desc-ta'));
  if (isTyping) return;
  if (S.writerEnvActive) return;

  const introEl = document.getElementById('ftux-intro');
  const introBlocking = introEl && !introEl.classList.contains('hidden');
  const modalOpen = !!document.querySelector('.modal-shell.visible');

  if (!introBlocking && !modalOpen) {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight' || e.key === 'ArrowUp' || e.key === 'ArrowDown') && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const step = e.shiftKey ? 48 : 14;
      if (e.key === 'ArrowLeft') S.pan.x += step;
      if (e.key === 'ArrowRight') S.pan.x -= step;
      if (e.key === 'ArrowUp') S.pan.y += step;
      if (e.key === 'ArrowDown') S.pan.y -= step;
      applyTransform();
      const zd = document.getElementById('zoom-display');
      if (zd) zd.textContent = Math.round(S.scale * 100) + '%';
      return;
    }
    if ((e.key === '+' || e.key === '=') && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const newScale = Math.min(2.5, S.scale + 0.1);
      if (newScale !== S.scale) {
        S.scale = newScale;
        applyTransform();
        const zd = document.getElementById('zoom-display');
        if (zd) zd.textContent = Math.round(S.scale * 100) + '%';
      }
      return;
    }
    if ((e.key === '-' || e.key === '_') && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      const minScale = typeof getMinScale === 'function' ? getMinScale() : 0.36;
      const newScale = Math.max(minScale, S.scale - 0.1);
      if (newScale !== S.scale) {
        S.scale = newScale;
        applyTransform();
        const zd = document.getElementById('zoom-display');
        if (zd) zd.textContent = Math.round(S.scale * 100) + '%';
      }
      return;
    }
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      const ids = [...document.querySelectorAll('.node-card')].map(n => n.id).filter(Boolean);
      if (!ids.length) return;
      const cur = S.selected;
      let i = cur ? ids.indexOf(cur) : -1;
      if (i < 0) i = 0;
      else if (e.key === 'ArrowDown') i = (i + 1) % ids.length;
      else i = (i - 1 + ids.length) % ids.length;
      selectNode(ids[i]);
      return;
    }
    if (e.key === 'Enter' && S.selected && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      openNodePanel(S.selected);
      return;
    }
  }

  if ((e.key === 'f' || e.key === 'F') && e.shiftKey && (e.ctrlKey || e.metaKey)) {
    if (document.getElementById('writer-view')?.classList.contains('visible')) return;
    e.preventDefault();
    toggleFocusMode();
    return;
  }

  if ((e.key === 'z' || e.key === 'Z') && (e.ctrlKey || e.metaKey) && !e.shiftKey) { e.preventDefault(); undo(); return; }
  if ((e.key === 'y' || e.key === 'Y') && (e.ctrlKey || e.metaKey)) { e.preventDefault(); redo(); return; }
  if ((e.key === 'f' || e.key === 'F') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    fitAllNodes();
    return;
  }

  if (e.code === 'Space') { e.preventDefault(); toggleCmd(); }
  if (e.key === 'Tab') { e.preventDefault(); if (tabSearchOpen) closeTabSearch(); else openTabSearch(S.mouseX, S.mouseY); }
  if (e.key === '[') togglePanel('left');
  if (e.key === ']') togglePanel('right');
  if (e.key === '\\') toggleBothPanels();
  if (e.key === 'd' || e.key === 'D') toggleDock();
  if (e.key === 'g' || e.key === 'G') { if (e.ctrlKey || e.metaKey) { e.preventDefault(); groupSelectedNodes(); } else openGenModal(); }

  // Copy Ã¢â‚¬â€ single node
  if ((e.key === 'c' || e.key === 'C') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    if (S.selected) copyNode(S.selected);
  }

  // Paste
  if ((e.key === 'v' || e.key === 'V') && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    pasteNode();
  }

  // Delete Ã¢â‚¬â€ wire, single node, multi-selected nodes, or group
  if (e.key === 'Delete' || e.key === 'Backspace') {
    if (selectedWire) return; // handled by wire keydown listener
    // Delete multi-selected nodes
    if (S.selectedNodes?.length) {
      [...S.selectedNodes].forEach(id => deleteNode(id));
      S.selectedNodes = [];
      return;
    }
    // Delete selected group AND its member nodes
    if (selectedGroup && S.groups?.[selectedGroup]) {
      const g = S.groups[selectedGroup];
      // Remove member nodes without triggering individual snapshots
      if (g.nodeIds) [...g.nodeIds].forEach(id => {
        document.getElementById(id)?.remove();
        S.wires = S.wires.filter(w => w.a !== id && w.b !== id);
        delete S.nodes[id];
        // Clean up from other groups too
        Object.values(S.groups).forEach(og => {
          if (og.id !== selectedGroup) og.nodeIds = og.nodeIds.filter(nid => nid !== id);
        });
      });
      // Remove group wires
      S.wires = S.wires.filter(w => w.a !== selectedGroup && w.b !== selectedGroup);
      // Remove group DOM + state
      document.getElementById(selectedGroup)?.remove();
      delete S.groups[selectedGroup];
      const prev = selectedGroup;
      selectedGroup = null;
      S.selected = null;
      redrawWires();
      snapshotState();
      notify('Group deleted');
      return;
    }
    // Delete single selected node
    if (S.selected) { deleteNode(S.selected); snapshotState(); }
  }
});

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// PANELS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function togglePanel(side) {
  const panel = document.getElementById(side + '-panel');
  const trigger = document.getElementById(side + '-trigger');
  if (side === 'left') {
    S.leftVisible = !S.leftVisible;
    panel.classList.toggle('open', S.leftVisible);
    if (trigger) trigger.classList.toggle('hidden', S.leftVisible);
  } else {
    S.rightVisible = !S.rightVisible;
    panel.classList.toggle('open', S.rightVisible);
    if (trigger) trigger.classList.toggle('hidden', S.rightVisible);
  }
  setTimeout(redrawWires, 300);
}

function toggleBothPanels() {
  const allOpen = S.leftVisible && S.rightVisible;
  S.leftVisible = !allOpen;
  S.rightVisible = !allOpen;
  document.getElementById('left-panel').classList.toggle('open', S.leftVisible);
  document.getElementById('right-panel').classList.toggle('open', S.rightVisible);
  const lt = document.getElementById('left-trigger');
  const rt = document.getElementById('right-trigger');
  if (lt) lt.classList.toggle('hidden', S.leftVisible);
  if (rt) rt.classList.toggle('hidden', S.rightVisible);
  setTimeout(redrawWires, 300);
}

function switchTab(name, _el) {
  const tabs = document.querySelectorAll('#right-panel .panel-tab');
  tabs.forEach((t) => t.classList.toggle('active', t.dataset.tab === name));
  document.querySelectorAll('#right-panel .panel-body').forEach(b => b.classList.remove('active'));
  document.getElementById('tab-' + name)?.classList.add('active');
}

function initPanelResizing() {
  const root = document.documentElement;
  const rightHandle = document.getElementById('right-panel-resize');
  const rightPanel = document.getElementById('right-panel');
  if (!rightPanel) return;

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  const setRightW = (w) => {
    const px = `${Math.round(w)}px`;
    root.style.setProperty('--right-panel-w', px);
    if (typeof window.SE_spotifyLayoutDock === 'function') window.SE_spotifyLayoutDock();
  };

  const savedRight = parseInt(localStorage.getItem('se_right_panel_w') || '', 10);
  if (Number.isFinite(savedRight)) setRightW(clamp(savedRight, 220, 640));
  root.style.removeProperty('--left-panel-w');
  localStorage.removeItem('se_left_panel_w');

  const bind = (handle, onMove, onEnd) => {
    if (!handle) return;
    handle.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const pid = e.pointerId;
      handle.setPointerCapture(pid);
      const move = (ev) => onMove(ev);
      const up = () => {
        handle.removeEventListener('pointermove', move);
        handle.removeEventListener('pointerup', up);
        handle.removeEventListener('pointercancel', up);
        onEnd?.();
      };
      handle.addEventListener('pointermove', move);
      handle.addEventListener('pointerup', up);
      handle.addEventListener('pointercancel', up);
    });
  };

  bind(rightHandle, (e) => {
    const rect = rightPanel.getBoundingClientRect();
    const w = clamp(rect.right - e.clientX, 220, Math.min(640, window.innerWidth * 0.55));
    setRightW(w);
  }, () => {
    const w = parseInt(getComputedStyle(rightPanel).width, 10);
    if (Number.isFinite(w)) localStorage.setItem('se_right_panel_w', String(w));
  });
}

function getEditorScriptEl() {
  return document.getElementById('editor-script');
}

function getEditorScriptText() {
  const el = getEditorScriptEl();
  if (!el) return '';
  return (el.innerText || '').replace(/\r/g, '');
}

function escapeEditorHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function renderEditorAngleHtml(text) {
  const src = String(text || '').replace(/\r/g, '');
  if (!src) return '';
  let out = '';
  let i = 0;
  while (i < src.length) {
    const lt = src.indexOf('<', i);
    if (lt < 0) {
      out += escapeEditorHtml(src.slice(i));
      break;
    }
    out += escapeEditorHtml(src.slice(i, lt));
    const gt = src.indexOf('>', lt + 1);
    const end = gt >= 0 ? gt + 1 : src.length;
    out += `<span class="editor-angle">${escapeEditorHtml(src.slice(lt, end))}</span>`;
    i = end;
  }
  return out.replace(/\n/g, '<br>');
}

function editorGetCaretOffset(el) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) return 0;
  const range = sel.getRangeAt(0);
  const pre = document.createRange();
  pre.selectNodeContents(el);
  pre.setEnd(range.endContainer, range.endOffset);
  return pre.toString().length;
}

function editorSetCaretOffset(el, offset) {
  const sel = window.getSelection();
  if (!sel) return;
  const target = Math.max(0, offset);
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
  let node = walker.nextNode();
  let left = target;
  while (node) {
    const len = node.textContent ? node.textContent.length : 0;
    if (left <= len) {
      const range = document.createRange();
      range.setStart(node, left);
      range.collapse(true);
      sel.removeAllRanges();
      sel.addRange(range);
      return;
    }
    left -= len;
    node = walker.nextNode();
  }
  const range = document.createRange();
  range.selectNodeContents(el);
  range.collapse(false);
  sel.removeAllRanges();
  sel.addRange(range);
}

function editorApplyAngleHighlight(preserveCaret = true) {
  const el = getEditorScriptEl();
  if (!el) return;
  const text = getEditorScriptText();
  const caret = preserveCaret ? editorGetCaretOffset(el) : null;
  const html = renderEditorAngleHtml(text);
  el.innerHTML = html || '';
  if (preserveCaret && caret != null) editorSetCaretOffset(el, caret);
}

function findEditorAnglePair(text, caret) {
  const full = String(text || '');
  const re = /<([^<>]+)>/g;
  const pairs = [];
  let m;
  while ((m = re.exec(full)) !== null) {
    const start = m.index;
    const end = start + m[0].length;
    pairs.push({ start, end, raw: m[0], inner: (m[1] || '').trim() });
  }
  if (!pairs.length) return null;
  const c = Number.isFinite(caret) ? caret : -1;
  const within = pairs.find((p) => c >= p.start && c <= p.end);
  return within || pairs[0];
}

function extractEditorLines(text) {
  return String(text || '')
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .slice(0, 24);
}

function editorNodePoint(idx) {
  const wrap = document.getElementById('canvas-wrapper');
  const vh = wrap?.offsetHeight || window.innerHeight;
  const x = snap((64 - S.pan.x) / S.scale);
  const y = snap(((80 + idx * 86) - S.pan.y) / S.scale);
  return { x, y: Math.min(y, snap((vh - 120 - S.pan.y) / S.scale)) };
}

function syncEditorNodesFromText(text) {
  const lines = extractEditorLines(text);
  if (!lines.length) return;
  let changed = false;
  S.editorNodeIds = Array.isArray(S.editorNodeIds) ? S.editorNodeIds : [];
  lines.forEach((line, idx) => {
    const existingId = S.editorNodeIds[idx];
    const existing = existingId ? S.nodes[existingId] : null;
    if (existing && existing.type === 'beat') {
      const nextName = `Editor Beat ${idx + 1}`;
      if (existing.data.name !== nextName || existing.data.content !== line) {
        existing.data.name = nextName;
        existing.data.content = line;
        existing.data.preview = line.slice(0, 80);
        updatePreview(existingId);
        changed = true;
      }
      return;
    }
    const pt = editorNodePoint(idx);
    const nid = createNode('beat', 'beat', pt.x, pt.y, {
      name: `Editor Beat ${idx + 1}`,
      content: line,
      preview: line.slice(0, 80),
    });
    S.editorNodeIds[idx] = nid;
    changed = true;
  });
  if (changed) snapshotState();
}

function setEditorScript(text, opts = {}) {
  const ta = getEditorScriptEl();
  if (!ta) return;
  const next = String(text || '');
  ta.textContent = next;
  editorApplyAngleHighlight(false);
}

function handleEditorInput() {
  editorApplyAngleHighlight(true);
}

async function editorCreateNodesNow() {
  const btn = document.querySelector('#tab-editor .editor-icon-btn');
  const scriptText = getEditorScriptText().trim();
  if (scriptText.length < 24) {
    notify('Write a bit more script first');
    return;
  }
  const idea = [
    'Extract structured story cards from this script draft.',
    'Ground each card in explicit details from the script.',
    'Prefer concrete entities: characters/animals, props, locations, time, mood, actions, conflicts.',
    'Fill rich fields such as psychology, role, items, geography, and scene details where possible.',
    '',
    scriptText,
  ].join('\n');
  await buildStoryFromIdea(idea, {
    closeDockAfter: false,
    extraContext: scriptText,
    loadingEl: btn,
  });
}

function handleEditorKeydown(e) {
  const ta = getEditorScriptEl();
  if (!ta) return;
  if (e.key === 'Tab') {
    e.preventDefault();
    const sel = window.getSelection();
    if (!sel || !sel.rangeCount) return;
    const range = sel.getRangeAt(0);
    range.deleteContents();
    const node = document.createTextNode('    ');
    range.insertNode(node);
    range.setStartAfter(node);
    range.collapse(true);
    sel.removeAllRanges();
    sel.addRange(range);
    handleEditorInput();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    e.preventDefault();
    editorRegenerateBracketSelection();
    return;
  }
  if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'n') {
    e.preventDefault();
    editorCreateNodesNow();
  }
}

async function editorRegenerateBracketSelection() {
  const ta = getEditorScriptEl();
  const btn = document.getElementById('editor-variation-btn');
  if (!ta) return;
  const script = getEditorScriptText();
  const caret = editorGetCaretOffset(ta);
  const pair = findEditorAnglePair(script, caret);
  if (!pair || !pair.inner) {
    notify('Wrap text with < and > first');
    return;
  }
  const selected = pair.inner;
  if (btn) btn.disabled = true;
  const contextScript = script.slice(0, pair.start) + `[[SELECTED]]${selected}[[/SELECTED]]` + script.slice(pair.end);
  try {
    const replacement = await window.callAI(
      'You are an expert script doctor. Rewrite only the selected fragment while preserving surrounding continuity, character voice, pacing, and narrative logic. Keep format consistent with screenplay writing. Use simple, everyday English by default; avoid poetic or ornate language unless explicitly requested. Return only rewritten fragment text.',
      `Full script context:\n${contextScript}\n\nSelected fragment:\n${selected}\n\nReturn only the rewritten fragment.`,
      280
    );
    const clean = String(replacement || '').trim();
    if (!clean) throw new Error('Empty variation response');
    const next = script.slice(0, pair.start) + clean + script.slice(pair.end);
    ta.textContent = next;
    editorApplyAngleHighlight(false);
    handleEditorInput();
    notify('Variation generated');
  } catch (e) {
    notify((e && e.message) || 'Could not generate variation');
  } finally {
    if (btn) btn.disabled = false;
  }
}

function setupPanelScrollFeedback() {
  const scrollAreas = [
    ...document.querySelectorAll('#left-panel .node-lib'),
    ...document.querySelectorAll('#right-panel .panel-body')
  ];
  scrollAreas.forEach((area) => {
    let t = null;
    area.addEventListener('scroll', () => {
      area.classList.add('is-scrolling');
      if (t) clearTimeout(t);
      t = setTimeout(() => area.classList.remove('is-scrolling'), 460);
    }, { passive: true });
  });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// NODE CONFIG PANEL
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function renderConfig(id) {
  const node = S.nodes[id];
  if (!node) return;
  const { color, rgb } = node.typeC;
  const cfg = document.getElementById('tab-config');
  const accentRgb = rgb;

  // Ã¢â€â‚¬Ã¢â€â‚¬ Header Ã¢â€â‚¬Ã¢â€â‚¬
  let html = `
  <div class="cfg-node-header">
    <div class="cfg-node-icon-wrap" style="color:${color}">
      ${node.def.icon}
    </div>
    <div class="cfg-node-meta">
      <input class="cfg-name-input" value="${node.data.name || ''}"
        placeholder="${node.def.label}"
        oninput="updateField('${id}','name',this.value);document.getElementById('name_${id}').textContent=this.value||'${node.def.label}'">
      <div class="cfg-node-subtitle" style="color:rgba(${accentRgb},0.55)">${node.def.label.toUpperCase()} Ã‚Â· ${(node.cat).toUpperCase()}</div>
    </div>
  </div>`;

  // Ã¢â€â‚¬Ã¢â€â‚¬ Fields Ã¢â€â‚¬Ã¢â€â‚¬
  node.def.fields.forEach(f => {
    if (f.k === 'name') return; // already rendered in header
    const val = node.data[f.k] || '';
    html += `<div class="cfg-section" style="--cfg-accent:${color};--cfg-accent-rgb:${accentRgb}">
      <div class="cfg-label">${f.l}</div>`;

    if (f.t === 'input') {
      html += `<input class="cfg-input" value="${val}" placeholder="${f.p||''}"
        oninput="updateField('${id}','${f.k}',this.value)">`;

    } else if (f.t === 'textarea') {
      html += `<textarea class="cfg-textarea" spellcheck="false" placeholder="${f.p||''}"
        oninput="updateField('${id}','${f.k}',this.value)">${val}</textarea>`;

    } else if (f.t === 'select') {
      html += `<select class="cfg-input" onchange="updateField('${id}','${f.k}',this.value)">
        <option value="">Ã¢â‚¬â€ select Ã¢â‚¬â€</option>
        ${f.o.map(o=>`<option ${val===o?'selected':''}>${o}</option>`).join('')}
      </select>`;

    } else if (f.t === 'tags') {
      const active = val.split(',').filter(Boolean);
      const custom = active.filter(a => !f.o.includes(a));
      html += `<div class="cfg-tags" id="tags_${id}_${f.k}">
        ${f.o.map(o=>`<span class="cfg-tag ${active.includes(o)?'active':''}"
          onclick="toggleTag('${id}','${f.k}','${o}',this);updateNodePills('${id}')">${o}</span>`).join('')}
        ${custom.map(t=>`<span class="cfg-tag active"
          onclick="toggleTag('${id}','${f.k}','${t}',this);updateNodePills('${id}')">${t} Ãƒâ€”</span>`).join('')}
      </div>
      <div class="cfg-tag-input-row">
        <input class="cfg-tag-input" placeholder="Add custom..." id="ci_${id}_${f.k}"
          onkeydown="if(event.key==='Enter'){addCustomTag('${id}','${f.k}',this);updateNodePills('${id}')}">
        <button class="cfg-add-btn" onclick="addCustomTag('${id}','${f.k}',document.getElementById('ci_${id}_${f.k}'));updateNodePills('${id}')">+</button>
      </div>`;
    }
    html += `</div>`;
  });

  // Ã¢â€â‚¬Ã¢â€â‚¬ Notes Ã¢â€â‚¬Ã¢â€â‚¬
  const notes = node.data._notes || '';
  html += `<div class="cfg-notes-section">
    <div class="cfg-label">NOTES</div>
    <textarea class="cfg-textarea" spellcheck="false" style="min-height:72px;border-color:rgba(255,255,255,0.06)"
      placeholder="Ideas, references, gut feelings..."
      oninput="updateField('${id}','_notes',this.value)">${notes}</textarea>
  </div>`;

  cfg.innerHTML = html;
}

function updateField(id, key, val) {
  if (!S.nodes[id]) return;
  S.nodes[id].data[key] = val;
  if (key === 'name' && val) {
    const el = document.getElementById('name_' + id);
    if (el) el.textContent = val;
  }
  // Update output node config strip when relevant fields change
  if (['format','duration','tone','toneVoice','audience','dialogue'].includes(key)) {
    updateOutputNodeConfig(id);
  }
  if (key === 'title' && S.nodes[id].type === 'scriptWriter') {
    updateOutputNodeConfig(id);
  }
  updatePreview(id);
}

function updatePreview(id) {
  const n = S.nodes[id];
  if (!n) return;
  const d = n.data;
  let p = '';
  switch(n.type) {
    case 'location': p = [d.name, d.geography].filter(Boolean).join(' Ã‚Â· '); break;
    case 'person':   p = [d.name, d.age?`age ${d.age}`:'', d.state?.split(',')[0]].filter(Boolean).join(' Ã‚Â· '); break;
    case 'era':      p = [d.year, d.period].filter(Boolean).join(' Ã‚Â· '); break;
    case 'weather':  p = [d.cond?.split(',')[0], d.intensity?.split(',')[0]].filter(Boolean).join(', '); break;
    case 'director': p = (d.intent||'').substring(0,60); break;
    case 'beat':     p = (d.content||'').substring(0,80); break;
    default:         p = Object.values(d).filter(v=>v&&typeof v==='string'&&!v.startsWith('_')).join(' ').substring(0,60);
  }
  const el = document.getElementById('prev_' + id);
  if (el) el.textContent = p;

  // Director node auto-renames
  if (n.type === 'director' && d.intent) {
    const words = d.intent.trim().split(/\s+/).slice(0,3).join(' ');
    const nameEl = document.getElementById('name_' + id);
    if (nameEl) nameEl.textContent = 'Director Ã‚Â· ' + words;
  }
}

function toggleTag(id, key, val, el) {
  if (!S.nodes[id]) return;
  let cur = (S.nodes[id].data[key]||'').split(',').filter(Boolean);
  if (cur.includes(val)) { cur = cur.filter(v=>v!==val); el.classList.remove('active'); }
  else { cur.push(val); el.classList.add('active'); }
  S.nodes[id].data[key] = cur.join(',');
  updatePreview(id);
  if (S.nodes[id].type === 'directorPrompt') updateNodePills(id);
}

function addCustomTag(id, key, input) {
  const v = input.value.trim();
  if (!v) return;
  let cur = (S.nodes[id].data[key]||'').split(',').filter(Boolean);
  if (!cur.includes(v)) {
    cur.push(v);
    S.nodes[id].data[key] = cur.join(',');
    const cont = document.getElementById(`tags_${id}_${key}`);
    if (cont) {
      const s = document.createElement('span');
      s.className = 'cfg-tag active';
      s.textContent = v + ' Ãƒâ€”';
      s.onclick = () => toggleTag(id, key, v, s);
      cont.appendChild(s);
    }
  }
  input.value = '';
  updatePreview(id);
  if (S.nodes[id]?.type === 'directorPrompt') updateNodePills(id);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// WIRES
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let wireFrom = null, tempWire = null;
/** Set when tab search opens from releasing a wire on empty canvas; cleared on place or close. */
let wireSearchPending = null; // { fromId, fromPortClass: 'in'|'out' } | null

function wireNodeClassify(nid) {
  if (S.groups?.[nid]) return 'group';
  if (Object.values(S.groups || {}).find(g => g.nodeIds.includes(nid))) return 'internal';
  return 'external';
}

/** Dropping a wire on empty canvas can open tab search + auto-connect only for external/group endpoints (not group-internal routing). */
function canWireSearchOnEmptyDrop(fromId, clientX, clientY) {
  const ft = wireNodeClassify(fromId);
  if (ft === 'internal') return false;

  const el = document.elementFromPoint(clientX, clientY);
  if (!el) return false;
  const wrap = document.getElementById('canvas-wrapper');
  if (!wrap || !wrap.contains(el)) return false;
  if (el.closest('.node-card') || el.closest('.group-node')) return false;
  return true;
}

function startWire(e, id) {
  e.stopPropagation();
  e.preventDefault();
  if (tempWire && tempWire.parentNode) tempWire.remove();
  tempWire = null;
  wireFrom = id;

  function portDir(p) { return p.dataset?.dir || (p.classList.contains('out') ? 'out' : 'in'); }

  const fromType = wireNodeClassify(wireFrom); // 'group' | 'internal' | 'external'
  // Which side of the group port was clicked (only relevant for group ports)
  const wireFromPortClass = e.target.classList.contains('out') ? 'out' : 'in';

  function isValidTarget(p) {
    const toId = p.dataset.id;
    if (toId === wireFrom) return false;
    const toType = wireNodeClassify(toId);
    const toPortDir = portDir(p);

    if (wireFromPortClass === 'out') {
      // Ã¢â€â‚¬Ã¢â€â‚¬ Dragging FROM OUT (Forward flow) Ã¢â€â‚¬Ã¢â€â‚¬
      if (fromType === 'external') {
        if (toType === 'external' || toType === 'group') return toPortDir === 'in';
        return false;
      }
      if (fromType === 'group') {
        // Group OUT can connect to external nodes IN
        if (toType === 'external') return toPortDir === 'in';
        return false;
      }
      if (fromType === 'internal') {
        const myGroup = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(wireFrom));
        if (toType === 'group') return toId === myGroup?.id && toPortDir === 'out'; // internal -> exit group
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === myGroup?.id && toPortDir === 'in'; // internal -> internal
        }
        return false;
      }
    } else {
      // Ã¢â€â‚¬Ã¢â€â‚¬ Dragging FROM IN (Backward flow or inner group routing) Ã¢â€â‚¬Ã¢â€â‚¬
      if (fromType === 'external') {
        if (toType === 'external' || toType === 'group') return toPortDir === 'out';
        return false;
      }
      if (fromType === 'group') {
        // Group IN can receive from external nodes OUT
        if (toType === 'external') return toPortDir === 'out';
        // Group IN can route INTO internal nodes IN
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === wireFrom && toPortDir === 'in'; // enter group -> internal
        }
        return false;
      }
      if (fromType === 'internal') {
        const myGroup = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(wireFrom));
        if (toType === 'group') return toId === myGroup?.id && toPortDir === 'in'; // internal <- enter group
        if (toType === 'internal') {
          const tg = Object.values(S.groups||{}).find(g=>g.nodeIds.includes(toId));
          return tg?.id === myGroup?.id && toPortDir === 'out'; // internal <- internal
        }
        return false;
      }
    }
    return false;
  }

  // Only activate valid target ports
  document.querySelectorAll('.node-port, .group-port').forEach(p => {
    if (isValidTarget(p)) p.classList.add('wiring-active');
  });

  const svg = document.getElementById('wire-svg');
  tempWire = document.createElementNS('http://www.w3.org/2000/svg','path');
  tempWire.setAttribute('class','wire wire-temp');
  svg.appendChild(tempWire);

  const wrapper = document.getElementById('canvas-wrapper');
  const cr = document.getElementById('canvas').getBoundingClientRect();
  const port = e.target.getBoundingClientRect();
  const sx = (port.left + port.width/2 - cr.left) / S.scale;
  const sy = (port.top + port.height/2 - cr.top) / S.scale;

  const SNAP_DIST = 72;
  const APPROACH_MAX = 280;
  let snapTarget = null; // tracks the current snap target

  function getPortColor(port) {
    const pid = port?.dataset?.id;
    if (!pid) return { color: 'rgba(245,158,11,1)', rgb: '245,158,11' };
    const node = S.nodes[pid];
    if (node?.typeC) return { color: node.typeC.color, rgb: node.typeC.rgb };
    if (node?.type && NODE_COLORS[node.type]) {
      const c = NODE_COLORS[node.type];
      return { color: c.color, rgb: c.rgb };
    }
    const group = S.groups?.[pid];
    if (group) return { color: '#f59e0b', rgb: '245,158,11' };
    return { color: 'rgba(245,158,11,1)', rgb: '245,158,11' };
  }

  function move(me) {
    let ex = (me.clientX - cr.left) / S.scale;
    let ey = (me.clientY - cr.top) / S.scale;

    let closestPort = null;
    let closestDist = Infinity;
    document.querySelectorAll('.node-port.wiring-active, .group-port.wiring-active').forEach(p => {
      const pr = p.getBoundingClientRect();
      const pcx = pr.left + pr.width / 2;
      const pcy = pr.top + pr.height / 2;
      const dist = Math.hypot(me.clientX - pcx, me.clientY - pcy);
      if (dist < closestDist) {
        closestDist = dist;
        closestPort = p;
      }
    });

    const nearest = closestPort && closestDist < SNAP_DIST ? closestPort : null;
    snapTarget = nearest;

    let toPortClass = null;
    if (nearest) {
      const pr = nearest.getBoundingClientRect();
      ex = (pr.left + pr.width / 2 - cr.left) / S.scale;
      ey = (pr.top + pr.height / 2 - cr.top) / S.scale;
      toPortClass = nearest.classList.contains('out') ? 'out' : 'in';
    }

    const cDir1 = wireFromPortClass === 'in' ? -80 : 80;
    const cDir2 = toPortClass ? (toPortClass === 'in' ? -80 : 80) : (wireFromPortClass === 'in' ? 80 : -80);
    tempWire.setAttribute('d', `M${sx},${sy} C${sx+cDir1},${sy} ${ex+cDir2},${ey} ${ex},${ey}`);

    document.querySelectorAll('.node-port.snap-target, .group-port.snap-target').forEach(p => {
      if (p !== nearest) {
        p.classList.remove('snap-target');
        p.style.boxShadow = '';
      }
    });

    if (closestPort && closestDist < APPROACH_MAX) {
      const { color, rgb } = getPortColor(closestPort);
      const t = Math.max(0, Math.min(1, 1 - closestDist / APPROACH_MAX));
      const te = 1 - (1 - t) ** 1.28;
      tempWire.setAttribute('class', 'wire wire-temp');
      if (nearest) {
        nearest.classList.add('snap-target');
        const pulse = Math.max(0, 1 - closestDist / SNAP_DIST);
        nearest.style.boxShadow = `0 0 0 2px ${color}, 0 0 ${12 + pulse * 12}px rgba(${rgb},${0.72 + pulse * 0.22}), 0 0 ${26 + pulse * 16}px rgba(${rgb},${0.32 + pulse * 0.25})`;
        tempWire.setAttribute(
          'style',
          `stroke:${color};stroke-width:2.2;filter:drop-shadow(0 0 8px rgba(${rgb},0.9))`
        );
      } else {
        const a = (0.12 + te * 0.86).toFixed(2);
        const w2 = (1.05 + te * 1.45).toFixed(2);
        const glow = (te * 12).toFixed(0);
        tempWire.setAttribute(
          'style',
          `stroke:rgba(${rgb},${a});stroke-width:${w2};filter:drop-shadow(0 0 ${glow}px rgba(${rgb},${(te * 0.78).toFixed(2)}))`
        );
      }
    } else {
      document.querySelectorAll('.node-port.snap-target, .group-port.snap-target').forEach(p => {
        p.classList.remove('snap-target');
        p.style.boxShadow = '';
      });
      tempWire.setAttribute('class', 'wire wire-temp');
      tempWire.removeAttribute('style');
    }
  }

  // Pointer capture ensures iPad touch drag doesn't get interrupted or passed to native scrollers
  e.target.setPointerCapture(e.pointerId);
  e.target.addEventListener('pointermove', move);

  function up(ue) {
    e.target.removeEventListener('pointermove', move);
    e.target.removeEventListener('pointerup', up);
    e.target.removeEventListener('pointercancel', up);
    try { e.target.releasePointerCapture(e.pointerId); } catch(err){}
    
    tempWire?.remove(); tempWire = null;
    document.querySelectorAll('.node-port.wiring-active, .node-port.snap-target, .group-port.wiring-active, .group-port.snap-target')
      .forEach(p => { p.classList.remove('wiring-active', 'snap-target'); p.style.boxShadow = ''; });

    // Snapped port wins. Pointer capture keeps pointerup target on the source port, so ignore ue.target unless it's another node's port.
    let connectTo = snapTarget;
    if (!connectTo && (ue.target.classList?.contains('node-port') || ue.target.classList?.contains('group-port'))) {
      const tid = ue.target.dataset?.id;
      if (tid && tid !== wireFrom) connectTo = ue.target;
    }

    if (connectTo) {
      const toId = connectTo.dataset.id;
      if (toId && toId !== wireFrom) {
        if (navigator.vibrate) navigator.vibrate(25); // Wiring complete haptic
        if (wireFromPortClass === 'in') {
          createWire(toId, wireFrom);
        } else {
          createWire(wireFrom, toId);
        }

        const CONNECT_FX_MS = 780;
        function pulseWireEndpoint(nodeId, portEl) {
          const el = document.getElementById(nodeId);
          if (!el) return;
          const c = getPortColor(portEl);
          el.style.setProperty('--node-color', `rgba(${c.rgb},0.82)`);
          el.classList.add('node-glow-anim');
          setTimeout(() => el.classList.remove('node-glow-anim'), CONNECT_FX_MS);
        }
        pulseWireEndpoint(toId, connectTo);
        const srcEl = document.getElementById(wireFrom);
        const srcPort = srcEl
          ? (wireFromPortClass === 'out'
            ? (srcEl.querySelector('.node-port.out') || srcEl.querySelector('.group-port.out'))
            : (srcEl.querySelector('.node-port.in') || srcEl.querySelector('.group-port.in')))
          : null;
        if (srcPort) pulseWireEndpoint(wireFrom, srcPort);

        const wA = wireFromPortClass === 'in' ? toId : wireFrom;
        const wB = wireFromPortClass === 'in' ? wireFrom : toId;
        document
          .querySelectorAll(
            `.wire[data-wire-a="${wA}"][data-wire-b="${wB}"], .wire[data-wire-a="${wB}"][data-wire-b="${wA}"]`
          )
          .forEach(w => {
            w.classList.add('wire-shimmer');
            setTimeout(() => w.classList.remove('wire-shimmer'), CONNECT_FX_MS);
          });
      }
    } else {
      const cx = ue.clientX, cy = ue.clientY;
      const wf = wireFrom, wPort = wireFromPortClass;
      if (canWireSearchOnEmptyDrop(wf, cx, cy)) {
        wireSearchPending = { fromId: wf, fromPortClass: wPort };
        openTabSearch(cx, cy);
        notify('Choose a card Ã¢â‚¬â€ it will connect here');
      } else if (navigator.vibrate) {
        navigator.vibrate([10, 30, 10]); // fail haptic
      }
    }
    snapTarget = null;
    wireFrom = null;
  }

  e.target.addEventListener('pointerup', up);
  e.target.addEventListener('pointercancel', up);
}

function createWire(a, b, silent = false) {
  if (S.wires.find(w => (w.a===a&&w.b===b)||(w.a===b&&w.b===a))) return;
  const na = S.nodes[a], nb = S.nodes[b];
  let chemistry = null;
  if (na?.type==='person' && nb?.type==='person') {
    const types = ['tension','attraction','rivalry','loyalty','history','betrayal'];
    chemistry = types[Math.floor(Math.random() * types.length)];
    if (!silent) notify(`Chemistry: ${chemistry}`);
  }
  S.wires.push({ a, b, chemistry, rel: '', label: '' });
  redrawWires();
  if (!silent) notify('Connected');
  document.querySelectorAll('.node-port.wiring-active').forEach(p => p.classList.remove('wiring-active'));
  // Notify wire FTUX before hideFTUXArrow Ã¢â‚¬â€ hideFTUXArrow clears _ftuxWireWatcher and would swallow the callback
  ftuxNotify('wire');
  hideFTUXArrow();
  if (!silent) {
    maybeOfferMasterStoryFlow(a, b);
    snapshotState();
  }
}

let selectedWire = null; // { a, b } of selected wire
let wireLabelEditor = null;
const WIRE_REL_COLORS = {
  causes: '#F59E0B',
  opposes: '#DC2626',
  depends: '#1D4ED8',
  parallels: '#6D28D9',
  resolves: '#059669',
};

function _hideWireLabelEditor() {
  if (wireLabelEditor && wireLabelEditor.isConnected) wireLabelEditor.remove();
  wireLabelEditor = null;
}

function _ensureWireLabelEditor() {
  if (wireLabelEditor && wireLabelEditor.isConnected) return wireLabelEditor;
  const el = document.createElement('div');
  el.id = 'wire-label-editor';
  el.className = 'wire-label-editor';
  el.innerHTML = `
    <select id="wire-rel-select">
      <option value="">relationship…</option>
      <option value="causes">causes</option>
      <option value="opposes">opposes</option>
      <option value="depends">depends</option>
      <option value="parallels">parallels</option>
      <option value="resolves">resolves</option>
    </select>
    <input id="wire-label-input" maxlength="20" placeholder="label" />
    <button type="button" id="wire-label-save">Save</button>
  `;
  document.body.appendChild(el);
  const saveBtn = el.querySelector('#wire-label-save');
  const relSel = el.querySelector('#wire-rel-select');
  const textInp = el.querySelector('#wire-label-input');
  saveBtn.addEventListener('click', () => {
    if (!selectedWire) return;
    selectedWire.rel = relSel.value || '';
    selectedWire.label = (textInp.value || '').trim();
    snapshotState();
    redrawWires();
  });
  textInp.addEventListener('keydown', e => { if (e.key === 'Enter') saveBtn.click(); });
  wireLabelEditor = el;
  return el;
}

function _showWireLabelEditor(wire, mx, my) {
  const ed = _ensureWireLabelEditor();
  const relSel = ed.querySelector('#wire-rel-select');
  const textInp = ed.querySelector('#wire-label-input');
  relSel.value = wire.rel || '';
  textInp.value = wire.label || '';
  const wrapper = document.getElementById('canvas-wrapper');
  const wr = wrapper.getBoundingClientRect();
  const cr = document.getElementById('canvas').getBoundingClientRect();
  const sx = cr.left + mx * S.scale;
  const sy = cr.top + my * S.scale;
  const left = Math.max(wr.left + 8, Math.min(sx - 96, wr.right - 210));
  const top = Math.max(wr.top + 8, Math.min(sy - 44, wr.bottom - 44));
  ed.style.left = `${left}px`;
  ed.style.top = `${top}px`;
  ed.classList.add('visible');
}

function redrawWires() {
  const svg = document.getElementById('wire-svg');
  svg.querySelectorAll('.wire:not(.wire-temp),.wire-label,.wire-dot,.wire-hit').forEach(e => e.remove());
  let selectedWireMid = null;

  const wrapper = document.getElementById('canvas-wrapper');
  const r = wrapper.getBoundingClientRect();
  const cr = document.getElementById('canvas').getBoundingClientRect();

  // Get port element for either a node or a group
  function classify(id) {
    if (S.groups?.[id]) return 'group';
    if (Object.values(S.groups||{}).find(g=>g.nodeIds.includes(id))) return 'internal';
    return 'external';
  }

  function getSourcePort(wA, wB) {
    const el = document.getElementById(wA);
    if (!el) return null;
    if (S.groups?.[wA]) {
      const bType = classify(wB);
      if (bType === 'internal') return el.querySelector('.group-port.in');  // A sends into group
      return el.querySelector('.group-port.out'); // B sends outside (external or group-to-group)
    }
    return el.querySelector('.node-port.out');
  }

  function getTargetPort(wA, wB) {
    const el = document.getElementById(wB);
    if (!el) return null;
    if (S.groups?.[wB]) {
      const aType = classify(wA);
      if (aType === 'internal') return el.querySelector('.group-port.out'); // last member Ã¢â€ â€™ B
      return el.querySelector('.group-port.in'); // external/group Ã¢â€ â€™ A
    }
    return el.querySelector('.node-port.in');
  }

  S.wires.forEach((w, wi) => {
    const ea = document.getElementById(w.a);
    const eb = document.getElementById(w.b);
    if (!ea || !eb) return;

    const pa = getSourcePort(w.a, w.b);
    const pb = getTargetPort(w.a, w.b);
    if (!pa || !pb) return;

    const ra = pa.getBoundingClientRect();
    const rb = pb.getBoundingClientRect();

    const sx = (ra.left + ra.width/2  - cr.left) / S.scale;
    const sy = (ra.top  + ra.height/2 - cr.top) / S.scale;
    const ex = (rb.left + rb.width/2  - cr.left) / S.scale;
    const ey = (rb.top  + rb.height/2 - cr.top) / S.scale;

    const isSelected = selectedWire && selectedWire.a === w.a && selectedWire.b === w.b;
    const d = `M${sx},${sy} C${sx+80},${sy} ${ex-80},${ey} ${ex},${ey}`;

    // Invisible fat hit area for easy clicking
    const hit = document.createElementNS('http://www.w3.org/2000/svg','path');
    hit.setAttribute('class','wire-hit');
    hit.setAttribute('d', d);
    hit.setAttribute('fill','none');
    hit.setAttribute('stroke','transparent');
    hit.setAttribute('stroke-width','16');
    hit.style.cursor = 'pointer';
    hit.style.pointerEvents = 'all';
    hit.addEventListener('click', (e) => { e.stopPropagation(); selectWire(w); });
    svg.appendChild(hit);

    // Visible wire
    const path = document.createElementNS('http://www.w3.org/2000/svg','path');
    path.setAttribute('class', 'wire' + (isSelected ? ' selected' : ''));
    path.setAttribute('d', d);
    path.dataset.wireA = w.a;
    path.dataset.wireB = w.b;
    svg.appendChild(path);

    // Midpoint dot Ã¢â‚¬â€ always visible
    // Bezier midpoint at t=0.5
    const mx = 0.125*sx + 0.375*(sx+80) + 0.375*(ex-80) + 0.125*ex;
    const my = 0.125*sy + 0.375*sy      + 0.375*ey       + 0.125*ey;

    const dot = document.createElementNS('http://www.w3.org/2000/svg','circle');
    dot.setAttribute('class', 'wire-dot' + (isSelected ? ' selected' : ''));
    dot.setAttribute('cx', mx);
    dot.setAttribute('cy', my);
    dot.setAttribute('r', isSelected ? 5 : 4);
    dot.dataset.wireA = w.a;
    dot.dataset.wireB = w.b;

    // Click Ã¢â€ â€™ select/deselect wire
    dot.addEventListener('click', e => { e.stopPropagation(); selectWire(w); });

    // Drag from dot Ã¢â€ â€™ reroute only after moving 6px (threshold to distinguish from click)
    dot.addEventListener('pointerdown', e => {
      if (e.button !== 0) return;
      e.stopPropagation();
      const startX = e.clientX, startY = e.clientY;
      let dragging = false;

      function onMove(me) {
        if (!dragging) {
          const d = Math.sqrt((me.clientX-startX)**2 + (me.clientY-startY)**2);
          if (d < 6) return; // wait for threshold
          dragging = true;
          // Delete wire and start reroute
          S.wires = S.wires.filter(x => !(x.a===w.a && x.b===w.b));
          redrawWires();
          selectedWire = null;
          const srcEl = document.getElementById(w.a);
          const srcPort = srcEl?.querySelector('.node-port.out');
          if (srcPort) {
            srcPort.dispatchEvent(new MouseEvent('pointerdown', { bubbles: false, clientX: me.clientX, clientY: me.clientY }));
          }
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
        }
      }
      function onUp() {
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerup', onUp);
      }
      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerup', onUp);
    });

    svg.appendChild(dot);

    // Chemistry / relationship / custom wire label
    const relColor = WIRE_REL_COLORS[w.rel] || '';
    const pillText = w.label || w.rel || w.chemistry || '';
    if (pillText) {
      const fo = document.createElementNS('http://www.w3.org/2000/svg','foreignObject');
      fo.setAttribute('x', mx-30); fo.setAttribute('y', my-20);
      fo.setAttribute('width',130); fo.setAttribute('height',20);
      fo.setAttribute('class','wire-label');
      fo.innerHTML = `<div xmlns="http://www.w3.org/1999/xhtml" style="background:rgba(5,5,5,0.92);border:1px solid ${relColor || 'rgba(255,255,255,0.08)'};padding:2px 7px;font-size:8px;color:${relColor || 'rgba(255,255,255,0.58)'};border-radius:2px;letter-spacing:0.08em;white-space:nowrap;text-transform:uppercase;display:inline-flex;align-items:center;gap:4px;">${pillText}</div>`;
      svg.appendChild(fo);
    }
    if (isSelected) selectedWireMid = { wire: w, mx, my };
  });
  if (selectedWireMid) _showWireLabelEditor(selectedWireMid.wire, selectedWireMid.mx, selectedWireMid.my);
  else _hideWireLabelEditor();
}

function selectWire(w) {
  if (selectedWire && selectedWire.a === w.a && selectedWire.b === w.b) {
    selectedWire = null; // deselect on second click
    _hideWireLabelEditor();
  } else {
    selectedWire = w;
    notify('Wire selected — add relationship/label or press Delete');
  }
  redrawWires();
}

// Deselect wire on canvas click
document.addEventListener('click', e => {
  if (selectedWire && !e.target.closest('.wire-dot') && !e.target.closest('.wire-hit') && !e.target.closest('#wire-label-editor')) {
    selectedWire = null;
    _hideWireLabelEditor();
    redrawWires();
  }
});

// Delete selected wire with keyboard
document.addEventListener('keydown', e => {
  if ((e.key === 'Delete' || e.key === 'Backspace') && selectedWire) {
    // Don't fire if user is typing in an input
    if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
    S.wires = S.wires.filter(w => !(w.a === selectedWire.a && w.b === selectedWire.b));
    selectedWire = null;
    _hideWireLabelEditor();
    redrawWires();
    notify('Wire removed');
  }
});

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SEED SYSTEM
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function saveApiKey(val) {
  const k = val.trim();
  if (k && k.startsWith('sk-')) {
    localStorage.setItem('se_api_key', k);
    if (k.startsWith('sk-ant')) localStorage.setItem('se_api_claude', k);
    notify('API key saved');
  } else if (!k) {
    localStorage.removeItem('se_api_key');
  }
}

function clearApiKey() {
  localStorage.removeItem('se_api_key');
  const inp = document.getElementById('api-key-input');
  if (inp) inp.value = '';
  notify('Using default key');
}

// Init API key input from localStorage on load
function initApiKeyInput() {
  const saved = localStorage.getItem('se_api_key');
  const inp = document.getElementById('api-key-input');
  if (inp && saved) inp.value = saved;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// BUILD FROM DIRECTOR'S NOTE
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
async function buildFromDirectorNote() {
  const note = document.getElementById('director-notes')?.value?.trim();
  if (!note) {
    notify('Write a Director\'s Note in the Room tab first');
    // Open right panel to room tab
    openRightPanel();
    setTimeout(() => switchTab('room', null), 300);
    return;
  }

  const btn = document.querySelector('.spine-btn.build-btn');
  if (btn) btn.classList.add('loading');
  notify('Reading your note...');

  const system = `You are a story structure AI. Given a director's note describing a story idea, you will output a JSON array of story cards to place on a canvas.

Each card must have:
- "type": one of: location, era, weather, time, person, emotion, animal, director, genre, mood, prop, action, conflict, backstory, consequence, beat
- "name": a short label (3-5 words max)
- "desc": a vivid 1-2 sentence description
- "fields": an object with relevant field values (use the type's natural fields Ã¢â‚¬â€ e.g. for person: age, archetype, state; for location: geography; for mood: mood, palette)
- "connectTo": array of names of other cards this card should connect to (can be empty)

Rules:
- Create 4 to 8 cards total Ã¢â‚¬â€ enough to tell the story, not too many
- Always include at least one Character (type: person) and one Location
- Make sure connections make narrative sense
- Keep all text simple and vivid
- Output ONLY valid JSON Ã¢â‚¬â€ no markdown, no explanation, no backticks`;

  const user = `Director's note: "${note}"

Output a JSON array of story cards.`;

  try {
    const raw = await window.callAI(system, user, 1200);
    // Strip any markdown fences just in case
    const clean = raw.replace(/```json|```/g, '').trim();
    const cards = JSON.parse(clean);

    if (!Array.isArray(cards) || !cards.length) throw new Error('No cards');

    // Place cards in a grid layout starting from center
    const wrapper = document.getElementById('canvas-wrapper');
    const vw = wrapper.offsetWidth, vh = wrapper.offsetHeight;
    const cols = Math.ceil(Math.sqrt(cards.length));
    const cardW = 220, cardH = 140, gapX = 280, gapY = 180;
    const startX = snap((vw/2 - S.pan.x)/S.scale - (cols * gapX)/2);
    const startY = snap((vh/2 - S.pan.y)/S.scale - (Math.ceil(cards.length/cols) * gapY)/2);

    const createdIds = {}; // name Ã¢â€ â€™ id map for wiring

    // Place cards one by one with stagger
    for (let i = 0; i < cards.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 220));
      const c = cards[i];
      const col = i % cols, row = Math.floor(i / cols);
      const x = snap(startX + col * gapX);
      const y = snap(startY + row * gapY);

      const data = { _desc: c.desc || '', ...(c.fields || {}) };
      if (c.name) data.name = c.name;

      const id = createNode(c.type || 'person', c.type || 'person', x, y, data);
      if (id) createdIds[c.name] = id;
    }

    // Wire connections after all cards placed
    await new Promise(r => setTimeout(r, 300));
    cards.forEach(c => {
      if (!c.connectTo?.length) return;
      const fromId = createdIds[c.name];
      if (!fromId) return;
      c.connectTo.forEach(targetName => {
        const toId = createdIds[targetName];
        if (toId && toId !== fromId) createWire(fromId, toId);
      });
    });

    notify(`Built ${cards.length} cards from your note`);
    // Fit view to show all new cards
    setTimeout(() => fitAllNodes(), 400);

  } catch (e) {
    console.error(e);
    notify('Could not parse Ã¢â‚¬â€ try rephrasing your note');
  } finally {
    if (btn) btn.classList.remove('loading');
  }
}

// Fit canvas view to show all nodes + groups (used by Ctrl+F and after large imports)
function fitAllNodes() {
  const bounds = getCanvasContentBounds();
  if (!bounds) {
    notify('No cards on canvas to frame');
    return;
  }
  const wrapper = document.getElementById('canvas-wrapper');
  const vw = wrapper.offsetWidth, vh = wrapper.offsetHeight;
  const { minX, minY, maxX, maxY } = bounds;
  const contentW = maxX - minX;
  const contentH = maxY - minY;
  if (contentW <= 0 || contentH <= 0) return;
  const pad = 80;
  const scaleX = (vw - pad * 2) / contentW;
  const scaleY = (vh - pad * 2) / contentH;
  let newScale = Math.min(scaleX, scaleY);
  newScale = Math.max(0.04, Math.min(2.5, newScale));
  S.scale = newScale;
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
  S.pan.x = vw / 2 - cx * newScale;
  S.pan.y = vh / 2 - cy * newScale;
  applyTransform();
  document.getElementById('zoom-display').textContent = Math.round(S.scale * 100) + '%';
}

function shuffleSeed() {
}

function pickChip(el) {
  document.querySelectorAll('.seed-chip').forEach(c => c.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('seed-ctx').value = el.textContent;
}

function getSeedInstruction() {
  const seed = parseInt(document.getElementById('seed-num')?.value||'42');
  const ctx = (document.getElementById('seed-ctx')?.value||'').trim();
  const tones    = ['understated','raw','poetic','blunt','fragmented','lyrical','clinical','mythic'];
  const pacing   = ['slow burn','immediate','elliptical','relentless','meditative','staccato'];
  const focus    = ['what is said','what is left unsaid','the body language','the environment','the internal thought','the space between people'];
  const angle    = ['the person with the most to lose','the least powerful person','the one who knows something others don\'t','the one who is pretending'];
  const t = tones[seed % tones.length];
  const p = pacing[(seed*3) % pacing.length];
  const f = focus[(seed*7) % focus.length];
  const a = angle[(seed*13) % angle.length];
  let s = `SEED ${seed}:\n- Tone: ${t}\n- Pacing: ${p}\n- Focus: ${f}\n- POV: ${a}\n`;
  if (ctx) s += `- Creative context (MOST IMPORTANT Ã¢â‚¬â€ shape everything around this): "${ctx}"\n`;
  s += `\nNodes are fixed facts. The seed is how you interpret them. Do not ignore any node.`;
  return s;
}

function getSeedLabel() {
  const n = document.getElementById('seed-num')?.value||'42';
  const c = (document.getElementById('seed-ctx')?.value||'').trim();
  return c ? `seed ${n} Ã‚Â· ${c}` : `seed ${n}`;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// GRAPH SUMMARY
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function buildSummary() {
  const OUTPUT_TYPES = new Set(['preview', 'script', 'scriptWriter']);
  const nodes = Object.values(S.nodes).filter(n => !OUTPUT_TYPES.has(n.type));
  if (!nodes.length) return null;
  const dirNotes = document.getElementById('director-notes')?.value || '';

  const nodeLabel = (id) => {
    const n = S.nodes[id];
    if (!n) return id;
    return n.data.name || n.def.label;
  };

  // Build a field label lookup from NODE_DEFS
  const fieldLabels = {};
  NODE_DEFS.forEach(def => {
    def.fields?.forEach(f => { fieldLabels[def.type + ':' + f.k] = f.l; });
  });

  let s = nodes.map(n => {
    const d = n.data;
    const def = n.def;
    const lines = [];

    lines.push(`Ã¢â€â‚¬Ã¢â€â‚¬ ${def.icon} ${def.label.toUpperCase()}${d.name ? ': ' + d.name : ''} Ã¢â€â‚¬Ã¢â€â‚¬`);

    // Description (the main text box)
    if (d._desc) lines.push(`  Description: ${d._desc}`);

    // All defined fields for this node type
    def.fields?.forEach(f => {
      if (f.k === 'name') return; // already in header
      const val = d[f.k];
      if (!val) return;
      const label = f.l || f.k;
      if (f.t === 'tags') {
        const tags = val.split(',').filter(Boolean);
        if (tags.length) lines.push(`  ${label}: ${tags.join(', ')}`);
      } else {
        lines.push(`  ${label}: ${val}`);
      }
    });

    // Extra fields not in the def (like desc, desc2, etc.)
    Object.entries(d).forEach(([k, v]) => {
      if (!v) return;
      if (['name','_desc','_notes','_customFields'].includes(k)) return;
      // Skip if already handled by def.fields
      if (def.fields?.some(f => f.k === k)) return;
      lines.push(`  ${fieldLabels[n.type+':'+k] || k}: ${v}`);
    });

    // Notes
    if (d._notes) lines.push(`  Writer Notes: ${d._notes}`);

    // Custom fields
    if (d._customFields?.length) {
      d._customFields.forEach(f => {
        if (f.value) lines.push(`  ${f.label}: ${f.value}`);
      });
    }

    return lines.join('\n');
  }).join('\n\n');

  // Groups Ã¢â‚¬â€ organisational containers, listed for AI context
  if (S.groups && Object.keys(S.groups).length) {
    s += '\n\nÃ¢â€â‚¬Ã¢â€â‚¬ GROUPS Ã¢â€â‚¬Ã¢â€â‚¬';
    Object.values(S.groups).forEach(g => {
      const memberNames = g.nodeIds.map(id => nodeLabel(id)).filter(Boolean).join(', ');
      s += `\n[${g.name}]: ${memberNames}`;
    });
  }

  // Connections Ã¢â‚¬â€ groups are treated as named waypoints, wires pass through them
  if (S.wires.length) {
    s += '\n\nÃ¢â€â‚¬Ã¢â€â‚¬ CONNECTIONS Ã¢â€â‚¬Ã¢â€â‚¬';
    S.wires.forEach(w => {
      const la = S.groups?.[w.a] ? `[${S.groups[w.a].name}]` : nodeLabel(w.a);
      const lb = S.groups?.[w.b] ? `[${S.groups[w.b].name}]` : nodeLabel(w.b);
      const rel = w.chemistry ? ` (${w.chemistry})` : '';
      s += `\n${la} Ã¢â€ â€™ ${lb}${rel}`;
    });
  }

  if (dirNotes) s += `\n\nÃ¢â€â‚¬Ã¢â€â‚¬ DIRECTOR VISION Ã¢â€â‚¬Ã¢â€â‚¬\n${dirNotes}`;
  return s;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SCENE PREVIEW
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
async function runPreview() {
  const summary = buildSummary();
  if (!summary) { notify('Add nodes first'); return; }
  const out = document.getElementById('script-output');
  out.innerHTML = `<div style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-style:italic"><div class="dots"><span></span><span></span><span></span></div> generating preview...</div>`;
  switchTab('script', null);
  try {
    const text = await window.callAI(
      `Write 3 to 4 short sentences about what is happening in the scene. Use the simplest words possible. Short sentences. Anyone should be able to read it and picture exactly what is going on. Avoid poetic or ornate wording unless explicitly requested. Follow the seed direction Ã¢â‚¬â€ it changes everything.`,
      `${getSeedInstruction()}\n\nNodes:\n${summary}`
    );
    out.textContent = text;
    out.dataset.seedLabel = getSeedLabel();
  } catch (e) {
    const msg = (e && e.message) || String(e);
    out.textContent = msg.slice(0, 500) || 'Error Ã¢â‚¬â€ check API key in Settings or Room tab.';
  }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// GENERATE MODAL
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function openGenModal() {
  document.getElementById('gen-modal').classList.add('visible');
  document.getElementById('gen-seed-label').textContent = getSeedLabel();
  runGenTab(S.genTab);
  ftuxNotify('genOpen');
}

function closeGenModal() {
  document.getElementById('gen-modal').classList.remove('visible');
  ftuxNotify('genClose');
}

function switchGenTab(tab, el) {
  document.querySelectorAll('.gen-tab').forEach(t => t.classList.remove('active'));
  el?.classList.add('active');
  S.genTab = tab;
  runGenTab(tab);
}

async function runGenTab(tab) {
  const summary = buildSummary();
  const out = document.getElementById('gen-output');
  if (!summary) { out.innerHTML = `<span style="color:var(--text-muted);font-style:italic">Add nodes to the canvas first.</span>`; return; }
  out.innerHTML = `<div style="display:flex;gap:8px;align-items:center;color:var(--text-muted);font-style:italic"><div class="dots"><span></span><span></span><span></span></div> writing...</div>`;

  const systems = {
    script: `Write a short scene using very simple, everyday words. Short sentences. Easy to read. Natural conversation. Anyone Ã¢â‚¬â€ even someone who never reads scripts Ã¢â‚¬â€ should be able to picture exactly what is happening. No fancy words. No long sentences. Follow the seed direction Ã¢â‚¬â€ it changes the mood and angle of everything.`,
    reactions: `For each character in the scene, write four things in plain simple words: what they are thinking inside their head, what they actually do, what they say out loud, and how they feel. Keep it short and real. Use the simplest words possible. Follow the seed direction closely.`,
    beats: `Break the scene into 5 to 8 short moments. For each moment write: what happens, how the people feel, and what changes. 2 to 3 short sentences each. Use simple everyday words. Follow the seed direction.`,
    screenplay: `Write a screenplay scene. Use the standard format: scene heading at the top, short action lines, character name above each line of dialogue. Keep all the words simple and easy to read. Short sentences. Anyone should understand it. Follow the seed direction for the mood and tone.`,
  };

  try {
    const text = await window.callAI(
      systems[tab] + `\n\nIMPORTANT: Always use the simplest words possible. Write like you are explaining the scene to a friend. Avoid poetic, lyrical, or metaphor-heavy wording unless explicitly requested. The seed direction below changes everything about the mood and angle Ã¢â‚¬â€ follow it strictly.`,
      `${getSeedInstruction()}\n\nStory:\n${summary}`,
      1000
    );
    out.textContent = text;
    if (tab === 'script') setEditorScript(text, { pushToNodes: true });
    document.getElementById('gen-seed-label').textContent = getSeedLabel();
  } catch (e) {
    const msg = (e && e.message) || String(e);
    out.innerHTML = '';
    const span = document.createElement('span');
    span.style.color = 'var(--c-char)';
    span.textContent = msg.slice(0, 500) || 'Error Ã¢â‚¬â€ check your API key in Settings or Room tab.';
    out.appendChild(span);
  }
}

function regenCurrent() { runGenTab(S.genTab); }

function copyPlainTextFromElement(el, emptyMsg = 'Nothing to copy yet') {
  if (!el) return Promise.resolve(false);
  const text = (el.innerText || el.textContent || '').trim();
  if (!text) {
    notify(emptyMsg);
    return Promise.resolve(false);
  }
  return navigator.clipboard.writeText(text).then(() => {
    notify('Copied');
    return true;
  }).catch(() => {
    notify('Copy failed');
    return false;
  });
}

function copyGen() {
  copyPlainTextFromElement(document.getElementById('gen-output'));
}

function copyScriptPanelPreview() {
  copyPlainTextFromElement(document.getElementById('script-output'));
}

function copyOutputNodeText(nodeId) {
  copyPlainTextFromElement(document.getElementById(`output_${nodeId}`));
}

function saveAsBeat() {
  const content = document.getElementById('gen-output').textContent;
  if (!content) return;
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth/2 - S.pan.x)/S.scale - 100);
  const y = snap((w.offsetHeight/2 - S.pan.y)/S.scale - 40);
  const id = createNode('beat','beat', x, y, { content: content.substring(0,200), preview: content.substring(0,80) });
  closeGenModal();
  notify('Saved as Beat node');
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// COMMAND BAR
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function toggleCmd() {
  S.cmdOpen = !S.cmdOpen;
  const bar = document.getElementById('command-bar');
  bar.classList.toggle('visible', S.cmdOpen);
  if (S.cmdOpen) {
    document.getElementById('cmd-input').value = '';
    document.getElementById('cmd-input').focus();
    updateCmdResults('');
  }
}

function closeCmd() {
  S.cmdOpen = false;
  document.getElementById('command-bar').classList.remove('visible');
}

let cmdFocused = 0;

function updateCmdResults(q) {
  const res = document.getElementById('cmd-results');
  cmdFocused = 0;
  const lower = q.toLowerCase();

  let items = NODE_DEFS.filter(d =>
    !q || d.label.toLowerCase().includes(lower) || d.cat.toLowerCase().includes(lower) || d.type.toLowerCase().includes(lower)
  );

  if (!items.length && q.length > 3) {
    items = [{ type:'__prompt', cat:'director', icon:`<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><path d="M22.7 19l-9.1-9.1c.9-2.3.4-5-1.5-6.9-2-2-5-2.4-7.4-1.3L9 6 6 9 1.6 4.7C.4 7.1.9 10.1 2.9 12.1c1.9 1.9 4.6 2.4 6.9 1.5l9.1 9.1c.4.4 1 .4 1.4 0l2.3-2.3c.5-.4.5-1.1.1-1.4z"/></svg>`, label:`Generate: "${q}"` }];
  }

  res.innerHTML = items.slice(0,8).map((d,i) => {
    const c = CATS[d.cat] || CATS.director;
    return `<div class="cmd-item ${i===0?'focused':''}" data-type="${d.type}" data-cat="${d.cat}" data-q="${q}"
      onclick="cmdSelect(this)" onmouseover="focusCmd(this)">
      <div class="cmd-item-icon" style="color:${c.color}">${d.icon}</div>
      <span class="cmd-item-label">${d.label}</span>
      <span class="cmd-item-cat">${d.cat.toUpperCase()}</span>
    </div>`;
  }).join('');
}

function focusCmd(el) {
  document.querySelectorAll('.cmd-item').forEach(e => e.classList.remove('focused'));
  el.classList.add('focused');
}

function cmdSelect(el) {
  const type = el.dataset.type;
  const cat = el.dataset.cat;
  if (type === '__prompt') {
    document.getElementById('dock-input').value = el.dataset.q;
    closeCmd();
    if (!S.dockOpen) toggleDock();
    return;
  }
  addNodeCenter(type, cat);
  closeCmd();
}

function handleCmdKey(e) {
  const items = document.querySelectorAll('.cmd-item');
  if (e.key === 'ArrowDown') { cmdFocused = (cmdFocused+1)%items.length; items.forEach((el,i) => el.classList.toggle('focused', i===cmdFocused)); }
  if (e.key === 'ArrowUp') { cmdFocused = (cmdFocused-1+items.length)%items.length; items.forEach((el,i) => el.classList.toggle('focused', i===cmdFocused)); }
  if (e.key === 'Enter') { const f = document.querySelector('.cmd-item.focused'); if(f) cmdSelect(f); }
  if (e.key === 'Escape') closeCmd();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// PROMPT DOCK
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function toggleDock() {
  S.dockOpen = !S.dockOpen;
  document.getElementById('prompt-dock-shell').classList.toggle('expanded', S.dockOpen);
  const layout = () => {
    if (typeof window.SE_spotifyLayoutDock === 'function') window.SE_spotifyLayoutDock();
  };
  layout();
  setTimeout(layout, 350);
  if (S.dockOpen) setTimeout(() => document.getElementById('dock-input')?.focus(), 300);
}

function useDockChip(el) {
  document.getElementById('dock-input').value = el.textContent;
  if (!S.dockOpen) toggleDock();
}

// Ã¢â€â‚¬Ã¢â€â‚¬ Output node generators Ã¢â€â‚¬Ã¢â€â‚¬
// Build config instruction string from output node data
function getOutputNodeConfig(nodeData) {
  const lines = [];
  if (nodeData?.format)   lines.push(`Format: ${nodeData.format}`);
  if (nodeData?.audience) lines.push(`Target audience: ${nodeData.audience}`);
  if (nodeData?.duration) lines.push(`Length/duration: ${nodeData.duration}`);
  if (nodeData?.tone)     lines.push(`Tone: ${nodeData.tone}`);
  if (nodeData?.toneVoice) lines.push(`Tone of voice: ${nodeData.toneVoice}`);
  if (nodeData?.dialogue) lines.push(`Dialogue style: ${nodeData.dialogue}`);
  return lines.length ? `\n\nÃ¢â€â‚¬Ã¢â€â‚¬ OUTPUT CONFIG Ã¢â€â‚¬Ã¢â€â‚¬\n${lines.join('\n')}` : '';
}

async function generatePreviewNode(id) {
  const node = S.nodes[id];
  if (!node) return;
  const btn = document.querySelector(`#${id} .node-output-gen-btn`);
  const out = document.getElementById(`output_${id}`);
  if (btn) btn.textContent = 'generating...';
  if (out) out.innerHTML = '<span class="node-output-empty">Writing preview...</span>';
  const summary = buildSummary();
  if (!summary) {
    if (out) out.innerHTML = '<span class="node-output-empty">Add story cards to the canvas first Ã¢â‚¬â€ Character, Location, Scene, etc.</span>';
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/></svg></span>GENERATE PREVIEW';
    return;
  }
  const cfg = getOutputNodeConfig(node.data);
  try {
    const text = await window.callAI(
      `Write a 3-4 sentence story preview. Use the simplest everyday words. Short sentences. Quick synopsis Ã¢â‚¬â€ not the full story. Avoid poetic wording unless explicitly requested. Follow all output config instructions exactly. Follow the seed direction.`,
      `${getSeedInstruction()}${cfg}\n\nStory cards:\n${summary}`, 400
    );
    if (out) out.innerHTML = text;
    if (node.data) node.data.content = text;
  } catch(e) {
    const msg = (e && e.message) || String(e);
    if (out) {
      out.innerHTML = '';
      const span = document.createElement('span');
      span.className = 'node-output-empty';
      span.textContent = msg.slice(0, 400) || 'Error Ã¢â‚¬â€ check API key in Settings or Room tab.';
      out.appendChild(span);
    }
  } finally {
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>REFRESH PREVIEW';
  }
}

async function generateScriptNode(id) {
  const node = S.nodes[id];
  if (!node) return;
  const btn = document.querySelector(`#${id} .node-output-gen-btn`);
  const out = document.getElementById(`output_${id}`);
  if (btn) btn.textContent = 'writing...';
  if (out) out.innerHTML = '<span class="node-output-empty">Writing scene...</span>';
  const summary = buildSummary();
  if (!summary) {
    if (out) out.innerHTML = '<span class="node-output-empty">Add story cards to the canvas first Ã¢â‚¬â€ Character, Location, Scene, etc.</span>';
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>GENERATE SCRIPT';
    return;
  }
  const cfg = getOutputNodeConfig(node.data);
  const formatHint = node.data?.format
    ? `Write this as a ${node.data.format}.`
    : 'Write a short scene script.';
  const toneVoiceHint = node.data?.toneVoice
    ? `Tone of voice requirement: ${node.data.toneVoice}. This is mandatory.`
    : 'Default tone of voice: simple beginner English. Avoid poetic language.';
  try {
    const text = await window.callAI(
      `${formatHint} ${toneVoiceHint} Follow all output config instructions exactly Ã¢â‚¬â€ format, audience, length, tone, tone of voice, and dialogue style must all be respected. Simple clear language. Natural conversation. One focused scene. Follow the seed direction for mood.`,
      `${getSeedInstruction()}${cfg}\n\nStory cards:\n${summary}`, 1200
    );
    if (out) out.innerHTML = text;
    if (node.data) node.data.content = text;
    setEditorScript(text, { pushToNodes: true });
  } catch(e) {
    const msg = (e && e.message) || String(e);
    if (out) {
      out.innerHTML = '';
      const span = document.createElement('span');
      span.className = 'node-output-empty';
      span.textContent = msg.slice(0, 400) || 'Error Ã¢â‚¬â€ check API key in Settings or Room tab.';
      out.appendChild(span);
    }
  } finally {
    if (btn) btn.innerHTML = '<span class="ic" style="margin-right:4px"><svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M17.65 6.35C16.2 4.9 14.21 4 12 4c-4.42 0-7.99 3.58-7.99 8s3.57 8 7.99 8c3.73 0 6.84-2.55 7.73-6h-2.08c-.82 2.33-3.04 4-5.65 4-3.31 0-6-2.69-6-6s2.69-6 6-6c1.66 0 3.14.69 4.22 1.78L13 11h7V4l-2.35 2.35z"/></svg></span>REFRESH SCRIPT';
  }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// PROGRESS BAR
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let _progressTimer = null;
function showProgress() {
  S.isGenerating = true;
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  clearTimeout(_progressTimer);
  fill.classList.add('active');
}
function hideProgress() {
  S.isGenerating = false;
  const fill = document.getElementById('progress-fill');
  if (!fill) return;
  _progressTimer = setTimeout(() => fill.classList.remove('active'), 300);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// ENTER KEY Ã¢â‚¬â€ refresh output nodes
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter') return;
  if (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA') return;
  if (!S.selected) return;
  const node = S.nodes[S.selected];
  if (!node) return;
  if (node.type === 'preview') { e.preventDefault(); generatePreviewNode(S.selected); }
  else if (node.type === 'script') { e.preventDefault(); generateScriptNode(S.selected); }
});

function clearCanvas() {
  if (!Object.keys(S.nodes).length && !Object.keys(S.groups||{}).length) { notify('Canvas is already empty'); return; }
  Object.keys(S.nodes).forEach(id => deleteNode(id));
  if (S.groups) {
    Object.keys(S.groups).forEach(id => {
      document.getElementById(id)?.remove();
      delete S.groups[id];
    });
  }
  S.wires = []; redrawWires();
  notify('Canvas cleared');
}

function newCanvas() {
  clearCanvas();
  document.getElementById('dock-input').value = '';
  document.getElementById('director-notes').value = '';
  document.getElementById('seed-num').value = Math.floor(Math.random()*9000)+1000;
  document.getElementById('seed-ctx').value = '';
  document.querySelectorAll('.seed-chip').forEach(c => c.classList.remove('active'));
  S.pan = {x:0,y:0}; S.scale = 1; applyTransform();
  closeTemplateGallery();
  notify('New story started');
}

const STORY_TEMPLATES = [
  {
    id: 'three-act',
    name: '3-Act Story',
    desc: 'Setup, conflict, and resolution scaffold.',
    nodes: [
      { type: 'location', cat: 'world', name: 'Primary Setting', desc: 'Where the opening movement happens.' },
      { type: 'person', cat: 'character', name: 'Protagonist', desc: 'Who drives the action.' },
      { type: 'action', cat: 'scene', name: 'Inciting Incident', desc: 'The event that starts everything.' },
      { type: 'conflict', cat: 'narrative', name: 'Midpoint Reversal', desc: 'A turn that raises stakes.' },
      { type: 'consequence', cat: 'narrative', name: 'Climax & Aftermath', desc: 'Final test and result.' },
    ],
    wires: [[0,2],[1,2],[2,3],[3,4]],
  },
  {
    id: 'hero-journey',
    name: "Hero's Journey",
    desc: 'Call, trials, return.',
    nodes: [
      { type: 'person', cat: 'character', name: 'Reluctant Hero', desc: 'Ordinary world and flaw.' },
      { type: 'location', cat: 'world', name: 'Threshold World', desc: 'The world beyond comfort.' },
      { type: 'action', cat: 'scene', name: 'Call to Adventure', desc: 'What pulls the hero out.' },
      { type: 'conflict', cat: 'narrative', name: 'Trials & Ordeal', desc: 'Escalating tests.' },
      { type: 'consequence', cat: 'narrative', name: 'Return with Change', desc: 'How the world is transformed.' },
    ],
    wires: [[0,2],[2,1],[1,3],[3,4]],
  },
  {
    id: 'short-film',
    name: 'Short Film',
    desc: 'Tight, character-first structure.',
    nodes: [
      { type: 'person', cat: 'character', name: 'Central Character', desc: 'One clear emotional objective.' },
      { type: 'mood', cat: 'scene', name: 'Opening Mood', desc: 'Visual and tonal intent.' },
      { type: 'action', cat: 'scene', name: 'Turn Moment', desc: 'Single major turning point.' },
      { type: 'consequence', cat: 'narrative', name: 'Ending Beat', desc: 'The final emotional note.' },
    ],
    wires: [[0,2],[1,2],[2,3]],
  },
];

const BRIEF_TEMPLATES = [
  {
    id: 'campaign-brief',
    name: 'Campaign Brief',
    desc: 'Core campaign planning map.',
    nodes: [
      { type: 'director', cat: 'director', name: 'Brand POV', desc: 'Brand voice and stance.' },
      { type: 'person', cat: 'character', name: 'Audience Segment', desc: 'Who we are speaking to.' },
      { type: 'conflict', cat: 'narrative', name: 'Problem / Tension', desc: 'Pain point to resolve.' },
      { type: 'consequence', cat: 'narrative', name: 'Solution Promise', desc: 'Value proposition.' },
      { type: 'action', cat: 'scene', name: 'CTA', desc: 'What we want them to do.' },
      { type: 'prop', cat: 'scene', name: 'Channel Mix', desc: 'Where the message lives.' },
    ],
    wires: [[1,2],[2,3],[0,3],[3,4],[4,5]],
  },
  {
    id: 'thirty-sec-ad',
    name: '30-sec Ad',
    desc: 'Hook → tension → brand reveal → CTA.',
    nodes: [
      { type: 'action', cat: 'scene', name: 'Hook Shot', desc: 'First 3 seconds attention grab.' },
      { type: 'conflict', cat: 'narrative', name: 'Audience Problem', desc: 'Situation/problem frame.' },
      { type: 'director', cat: 'director', name: 'Brand Reveal', desc: 'Product enters with authority.' },
      { type: 'consequence', cat: 'narrative', name: 'Proof Point', desc: 'Why this is credible.' },
      { type: 'action', cat: 'scene', name: 'CTA End Card', desc: 'Clear ask and memory anchor.' },
    ],
    wires: [[0,1],[1,2],[2,3],[3,4]],
  },
];

function openTemplateGallery() {
  const modal = document.getElementById('template-gallery-modal');
  if (!modal) { newCanvas(); return; }
  const storyWrap = document.getElementById('template-gallery-story');
  const briefWrap = document.getElementById('template-gallery-brief');
  const card = (tpl, mode) => `
    <button type="button" onclick="applyTemplate('${mode}','${tpl.id}')" style="text-align:left;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:10px 12px;cursor:pointer;">
      <div style="font-size:11px;color:rgba(255,255,255,0.78);font-family:Syne,sans-serif;letter-spacing:0.06em;">${tpl.name}</div>
      <div style="margin-top:4px;font-size:10px;color:rgba(255,255,255,0.38);line-height:1.5;">${tpl.desc}</div>
    </button>`;
  if (storyWrap) storyWrap.innerHTML = STORY_TEMPLATES.map(t => card(t, 'story')).join('');
  if (briefWrap) briefWrap.innerHTML = BRIEF_TEMPLATES.map(t => card(t, 'brief')).join('');
  modal.classList.add('visible');
  modal.addEventListener('click', e => { if (e.target === modal) closeTemplateGallery(); }, { once: true });
}

function closeTemplateGallery() {
  const modal = document.getElementById('template-gallery-modal');
  if (modal) modal.classList.remove('visible');
}

function applyTemplate(mode, id) {
  const source = mode === 'brief' ? BRIEF_TEMPLATES : STORY_TEMPLATES;
  const tpl = source.find(t => t.id === id);
  if (!tpl) return;
  clearCanvas();
  const baseX = 2600;
  const baseY = 2200;
  const gapX = GRID * 13;
  const gapY = GRID * 10;
  const cols = 3;
  const ids = [];
  tpl.nodes.forEach((n, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = snap(baseX + col * gapX);
    const y = snap(baseY + row * gapY);
    const nid = createNode(n.type, n.cat, x, y, { name: n.name, _desc: n.desc });
    if (nid) ids.push(nid);
  });
  (tpl.wires || []).forEach(([a,b]) => {
    if (ids[a] && ids[b]) { try { createWire(ids[a], ids[b], true); } catch {} }
  });
  fitAllNodes();
  closeTemplateGallery();
  notify(`${tpl.name} template loaded`);
  snapshotState();
}

function computeStoryBuildMaxTokens(textLen) {
  const n = textLen || 0;
  // Rich JSON for up to 18 cards needs a generous ceiling — low limits truncate mid-object and break parsing.
  return Math.min(8192, 4000 + Math.min(4000, Math.floor(n / 2)));
}

function slugifyStorySlug(s, index) {
  let t = String(s || '').trim().toLowerCase().replace(/[^a-z0-9_-]+/g, '_').replace(/^_+|_+$/g, '');
  return t || `card_${index}`;
}

/** Pull balanced `{...}` or `[...]` from AI text (handles prose + markdown fences). Prefers `{"cards":`. */
function extractBalancedSlice(s, start, openCh, closeCh) {
  if (start < 0 || start >= s.length || s[start] !== openCh) return null;
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = start; i < s.length; i++) {
    const c = s[i];
    if (inStr) {
      if (esc) esc = false;
      else if (c === '\\') esc = true;
      else if (c === '"') inStr = false;
      continue;
    }
    if (c === '"') { inStr = true; continue; }
    if (c === openCh) depth++;
    else if (c === closeCh) {
      depth--;
      if (depth === 0) return s.slice(start, i + 1);
    }
  }
  return null;
}

function extractFirstJsonSlice(text) {
  const s = String(text || '').trim();
  const cardsObj = s.search(/\{\s*"cards"\s*:/i);
  if (cardsObj >= 0) {
    const sl = extractBalancedSlice(s, cardsObj, '{', '}');
    if (sl) return sl;
  }
  // Model wrote prose then JSON: find "cards": [ and walk back to the opening { of that object.
  const cardsKey = s.match(/"cards"\s*:\s*\[/i);
  if (cardsKey && cardsKey.index != null) {
    let start = cardsKey.index;
    while (start > 0 && s[start] !== '{') start--;
    if (s[start] === '{') {
      const sl = extractBalancedSlice(s, start, '{', '}');
      if (sl) return sl;
    }
  }
  const brace = s.indexOf('{');
  const bracket = s.indexOf('[');
  if (bracket >= 0 && (brace < 0 || bracket < brace)) {
    const sl = extractBalancedSlice(s, bracket, '[', ']');
    if (sl) return sl;
  }
  if (brace >= 0) {
    const sl = extractBalancedSlice(s, brace, '{', '}');
    if (sl) return sl;
  }
  if (bracket >= 0) return extractBalancedSlice(s, bracket, '[', ']');
  return null;
}

function normalizeAiJsonText(t) {
  return String(t || '')
    .replace(/\uFEFF/g, '')
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'");
}

function parseStoryCardsPayload(raw) {
  const rawStr = String(raw || '').trim();
  if (!rawStr) {
    throw new Error('Empty model response — check API key, provider in Settings, and try again.');
  }
  let cleaned = normalizeAiJsonText(rawStr).replace(/```(?:json)?/gi, '').replace(/```/g, '').trim();
  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (e1) {
    const slice = extractFirstJsonSlice(cleaned);
    if (!slice) {
      console.warn('[Story build] Unparseable model output (first 600 chars):', cleaned.slice(0, 600));
      throw new Error(
        'No JSON in model response — try BUILD again. If this persists, switch provider in Settings or shorten the prompt.'
      );
    }
    try {
      parsed = JSON.parse(slice);
    } catch (e2) {
      console.warn('[Story build] JSON slice parse failed:', slice.slice(0, 400));
      throw new Error((e2 && e2.message) || 'Invalid JSON in model response');
    }
  }
  if (Array.isArray(parsed)) return { cards: parsed, extraEdges: [] };
  const cards = parsed.cards || parsed.story_cards || parsed.story;
  if (!Array.isArray(cards)) throw new Error('No cards array in JSON');
  const extraEdges = Array.isArray(parsed.extraEdges) ? parsed.extraEdges : [];
  return { cards, extraEdges };
}

function resolveStoryCardDef(typeHint) {
  const t = String(typeHint || '').trim().toLowerCase();
  const direct = NODE_DEFS.find(d => d.type === t);
  if (direct) return direct;
  const aliases = {
    place: 'location', places: 'location', setting: 'location', settings: 'location',
    character: 'person', human: 'person', protagonist: 'person',
    cat: 'animal', dog: 'animal', pet: 'animal',
    phone: 'prop', mobile: 'prop', device: 'prop', dress: 'prop', costume: 'prop',
    lighting: 'mood', tone: 'mood', atmosphere: 'mood', look: 'mood',
    event: 'action', shot: 'action', sequence: 'action', montage: 'beat',
  };
  const mapped = aliases[t];
  if (mapped) {
    const def = NODE_DEFS.find(d => d.type === mapped);
    if (def) return def;
  }
  return NODE_DEFS.find(d => d.type === 'beat');
}

const STORY_BUILD_SYSTEM = `You are a story structure AI for StoryEngine. The user describes a scene, ad, film beat, or full story idea. You MUST decompose it into ORDERED story cards that follow the narrative / time order of their text — not generic buckets.

Output a single JSON object with this shape (no markdown, no commentary):
{
  "cards": [
    {
      "order": 0,
      "slug": "stable_snake_case_id_unique",
      "type": "location|era|weather|time|person|emotion|animal|director|genre|mood|prop|action|conflict|backstory|consequence|beat",
      "name": "short vivid label (2-6 words)",
      "desc": "1-2 specific sentences grounded in the prompt",
      "fields": { ... all relevant keys for that type, fully filled when possible ... },
      "settingId": "optional — same non-empty string for consecutive cards that share ONE place or region (e.g. home_interior, walking_street). Omit or empty if N/A.",
      "settingLabel": "optional human label for that place, e.g. Apartment / Walking street",
      "phase": "optional alternate grouping tag if settingId is awkward (e.g. dream_sequence)"
    }
  ],
  "extraEdges": []
}

Rules:
1. TIMELINE: Walk the user's text in TIME / story order. order=0 is the first beat, then increment. Every card must have a distinct "order" matching that sequence (0..N-1).
2. CONTENT: Include important concrete elements from the text — locations when the place changes, key props (phone, clothes, UI, vehicle), animals, characters, mood/lighting/camera feel when stated or clearly implied, actions/beats as they happen. Do not invent major new plot; interpret and sharpen what is there.
3. CARD COUNT: Scale with length. Short idea: about 6-10 cards. Long detailed prompt: up to 18 cards. Hard maximum 18 cards.
4. TYPES: Every "type" must be exactly one of the allowed list above. Prefer "beat" or "action" for a pure story step; use "location" when the physical place changes or is first established; use "prop" for object focus; "mood" for lighting, palette, atmosphere; "animal" for non-human creatures.
5. SLUGS: slug must be unique snake_case identifiers (ASCII). No duplicate slugs.
6. settingId: When the narrative stays in the same primary place for several consecutive beats, reuse the same settingId for those consecutive cards only. When the scene moves, use a new settingId for the new run of beats.
7. fields: Populate type-appropriate keys (e.g. person: psychology, archetype; location: geography, desc; mood: mood, palette; prop: items).
8. extraEdges: Usually []. Only add [["slug_a","slug_b"]] for non-adjacent relations the linear order cannot capture; use slugs not display names.

Output ONLY valid JSON — one object with "cards" array.`;

async function buildStoryFromIdea(idea, opts = {}) {
  const input = (idea || '').trim();
  if (!input) return;
  const {
    closeDockAfter = false,
    extraContext = '',
    loadingEl = null,
  } = opts;

  let savedBtnHtml = '';
  if (loadingEl) {
    savedBtnHtml = loadingEl.innerHTML;
    loadingEl.classList.add('loading');
    loadingEl.innerHTML = 'BUILDING...';
  }
  notify('Reading your story idea...');

  const ctxBlock = (extraContext || '').trim()
    ? `\n\nAdditional context (draft script; synthesize into cards, do not quote verbatim):\n${String(extraContext).trim().slice(0, 12000)}`
    : '';

  const maxTok = computeStoryBuildMaxTokens(input.length + ctxBlock.length);

  function pushWire(a, b) {
    if (!a || !b || a === b) return;
    if (S.wires.find(w => (w.a === a && w.b === b) || (w.a === b && w.b === a))) return;
    S.wires.push({ a, b, chemistry: null, rel: '', label: '' });
  }

  function makeSettingGroupBox(label, memberIds) {
    if (!memberIds || memberIds.length < 2) return null;
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    memberIds.forEach((nid) => {
      const nel = document.getElementById(nid);
      const nn = S.nodes[nid];
      if (!nel || !nn) return;
      const ew = nel.offsetWidth || 220;
      const eh = nel.offsetHeight || 130;
      minX = Math.min(minX, nn.x);
      minY = Math.min(minY, nn.y);
      maxX = Math.max(maxX, nn.x + ew);
      maxY = Math.max(maxY, nn.y + eh);
    });
    if (!Number.isFinite(minX)) return null;
    const pad = 20;
    const labelH = 18;
    const gx = snap(minX - pad);
    const gy = snap(minY - pad - labelH);
    const gw = snap(maxX - minX + pad * 2);
    const gh = snap(maxY - minY + pad * 2 + labelH);
    const gid = 'g' + (++groupCount);
    const el = document.createElement('div');
    el.className = 'group-node';
    el.id = gid;
    el.style.left = gx + 'px';
    el.style.top = gy + 'px';
    el.style.width = gw + 'px';
    el.style.height = gh + 'px';
    const lab = document.createElement('div');
    lab.className = 'group-label';
    lab.contentEditable = 'true';
    lab.textContent = label.slice(0, 80);
    lab.onpointerdown = e => e.stopPropagation();
    lab.addEventListener('keydown', e => { if (e.key === 'Delete' || e.key === 'Backspace') e.stopPropagation(); });
    lab.addEventListener('blur', () => {
      if (S.groups[gid]) S.groups[gid].name = lab.textContent.trim() || label;
      snapshotState();
    });
    el.appendChild(lab);
    const portIn = document.createElement('div');
    portIn.className = 'group-port in';
    portIn.dataset.id = gid;
    portIn.dataset.dir = 'in';
    portIn.onpointerdown = e => startWire(e, gid);
    const portOut = document.createElement('div');
    portOut.className = 'group-port out';
    portOut.dataset.id = gid;
    portOut.dataset.dir = 'out';
    portOut.onpointerdown = e => startWire(e, gid);
    el.appendChild(portIn);
    el.appendChild(portOut);
    el.addEventListener('click', e => {
      if (e.target === lab || e.target.classList.contains('group-port')) return;
      document.querySelectorAll('.group-node').forEach(g => g.classList.remove('selected'));
      el.classList.add('selected');
      selectedGroup = gid;
    });
    makeDraggableGroup(el, gid);
    memberIds.forEach(nid => {
      const nel = document.getElementById(nid);
      if (nel) nel.dataset.inGroup = gid;
    });
    document.getElementById('canvas').insertBefore(el, document.getElementById('canvas').firstChild);
    S.groups[gid] = { id: gid, name: label, nodeIds: [...memberIds], x: gx, y: gy, w: gw, h: gh };
    return gid;
  }

  try {
    const userMsg = `Story idea / director prompt:\n"""${input}"""${ctxBlock}\n\nReturn JSON with "cards" in strict story order (order 0 = first beat in time). Max 18 cards.`;
    const raw = await window.callAI(STORY_BUILD_SYSTEM, userMsg, maxTok);
    const { cards: rawCards, extraEdges } = parseStoryCardsPayload(raw);
    if (!rawCards.length) throw new Error('No cards');

    const usedSlugs = new Set();
    const normalized = rawCards.map((c, idx) => {
      const baseSlug = slugifyStorySlug(c.slug, idx);
      let slug = baseSlug;
      let dup = 0;
      while (usedSlugs.has(slug)) slug = `${baseSlug}_${++dup}`;
      usedSlugs.add(slug);
      const def = resolveStoryCardDef(c.type);
      const order = Number.isFinite(+c.order) ? +c.order : idx;
      return {
        _idx: idx,
        order,
        slug,
        def,
        name: c.name,
        desc: c.desc,
        fields: c.fields && typeof c.fields === 'object' ? c.fields : {},
        settingId: String(c.settingId || c.phase || '').trim(),
        settingLabel: String(c.settingLabel || c.settingName || '').trim(),
      };
    });

    normalized.sort((a, b) => (a.order - b.order) || (a._idx - b._idx));

    const slugToId = {};
    const orderedIds = [];
    const meta = [];

    for (let i = 0; i < normalized.length; i++) {
      await new Promise(r => setTimeout(r, 80));
      const item = normalized[i];
      const data = { _desc: item.desc || '', ...item.fields };
      if (item.name) data.name = item.name;
      const id = createNode(item.def.type, item.def.cat, -9999, -9999, data);
      if (!id) continue;
      slugToId[item.slug] = id;
      orderedIds.push(id);
      meta.push({
        settingId: item.settingId,
        settingLabel: item.settingLabel,
        slug: item.slug,
      });
    }

    if (!orderedIds.length) throw new Error('No nodes created');

    await new Promise(r => setTimeout(r, 120));

    const wrap = document.getElementById('canvas-wrapper');
    const vw = wrap.offsetWidth;
    const vh = wrap.offsetHeight;
    const centerY = snap((vh / 2 - S.pan.y) / S.scale);
    const NODE_W = 220;
    const NODE_H = 130;
    const GROUP_GAP = 72;
    const ROW_GAP = 96;
    const step = NODE_W + GROUP_GAP;
    const usableW = Math.max(400, (vw * 0.82) / Math.max(0.25, S.scale));
    const perRow = Math.max(3, Math.min(12, Math.floor(usableW / step)));
    const startX = snap((vw * 0.06 - S.pan.x) / S.scale);

    orderedIds.forEach((nid, i) => {
      const row = Math.floor(i / perRow);
      const col = i % perRow;
      const x = snap(startX + col * step);
      const y = snap(centerY - NODE_H / 2 + row * (NODE_H + ROW_GAP));
      const n = S.nodes[nid];
      const nel = document.getElementById(nid);
      if (n && nel) {
        n.x = x;
        n.y = y;
        nel.style.left = x + 'px';
        nel.style.top = y + 'px';
      }
    });

    let ri = 0;
    while (ri < orderedIds.length) {
      const sid = meta[ri].settingId;
      if (!sid) {
        ri++;
        continue;
      }
      let rj = ri + 1;
      while (rj < orderedIds.length && meta[rj].settingId === sid) rj++;
      if (rj - ri >= 2) {
        const slice = orderedIds.slice(ri, rj);
        const lbl = meta[ri].settingLabel || sid.replace(/_/g, ' ');
        makeSettingGroupBox(lbl, slice);
      }
      ri = rj;
    }

    await new Promise(r => setTimeout(r, 120));
    const lastIdx = orderedIds.length - 1;
    const lastCol = lastIdx % perRow;
    const lastRow = Math.floor(lastIdx / perRow);
    const baseRowY = snap(centerY - NODE_H / 2);
    let previewX;
    let previewY;
    if (lastCol < perRow - 1) {
      previewX = snap(startX + (lastCol + 1) * step);
      previewY = snap(baseRowY + lastRow * (NODE_H + ROW_GAP));
    } else {
      previewX = startX;
      previewY = snap(baseRowY + (lastRow + 1) * (NODE_H + ROW_GAP));
    }
    const previewId = createNode('preview', 'beat', previewX, previewY, { name: 'Story Preview' });

    await new Promise(r => setTimeout(r, 150));

    for (let i = 0; i < orderedIds.length - 1; i++) pushWire(orderedIds[i], orderedIds[i + 1]);
    if (previewId) pushWire(orderedIds[orderedIds.length - 1], previewId);

    if (Array.isArray(extraEdges)) {
      extraEdges.forEach(pair => {
        if (!Array.isArray(pair) || pair.length < 2) return;
        const ia = slugToId[String(pair[0]).trim()];
        const ib = slugToId[String(pair[1]).trim()];
        if (ia && ib) pushWire(ia, ib);
      });
    }

    redrawWires();
    notify(`Built ${orderedIds.length} cards in story order`);
    if (closeDockAfter) setTimeout(() => { if (S.dockOpen) toggleDock(); }, 1000);
    setTimeout(() => fitAllNodes(), 600);
    snapshotState();
  } catch (err) {
    const msg = (err && err.message) ? String(err.message) : String(err);
    const short = msg.length > 200 ? msg.slice(0, 200) + '…' : msg;
    notify(`Could not build: ${short}`);
    console.error(err);
  } finally {
    if (loadingEl) {
      loadingEl.classList.remove('loading');
      loadingEl.innerHTML = savedBtnHtml;
    }
  }
}

async function runDockGen() {
  const input = document.getElementById('dock-input').value.trim();
  if (!input) return;
  await buildStoryFromIdea(input, {
    closeDockAfter: true,
    loadingEl: document.querySelector('.dock-gen-btn'),
  });
}

async function runDirectorPromptBuild(id) {
  const n = S.nodes[id];
  if (!n || n.type !== 'directorPrompt') return;
  const idea = (n.data._desc || '').trim();
  if (!idea) {
    notify('Write your story idea on the card first');
    return;
  }
  const fmt = [n.data.format, n.data.duration, n.data.tone].filter(Boolean).join(' Ã‚Â· ');
  const fullIdea = fmt ? `${idea}\n\n(Output leaning: ${fmt})` : idea;
  const btn = document.querySelector(`#${CSS.escape(id)} .director-build-btn`);
  await buildStoryFromIdea(fullIdea, { closeDockAfter: false, loadingEl: btn });
}

let masterFlowPending = null;

function closeMasterFlowModal() {
  const m = document.getElementById('master-flow-modal');
  if (m) m.style.display = 'none';
  masterFlowPending = null;
}

function maybeOfferMasterStoryFlow(sourceId, targetId) {
  const na = S.nodes[sourceId];
  const nb = S.nodes[targetId];
  if (!na || !nb) return;
  if (na.type !== 'scriptWriter' || nb.type !== 'directorPrompt') return;
  const script = (na.data.writerScript || '').trim();
  const promptText = (nb.data._desc || '').trim();
  masterFlowPending = { scriptWriterId: sourceId, directorId: targetId, script, promptText };
  const m = document.getElementById('master-flow-modal');
  const sum = document.getElementById('master-flow-summary');
  if (sum) {
    const w = script ? script.split(/\s+/).filter(Boolean).length : 0;
    sum.textContent = `Director idea (${promptText ? promptText.slice(0, 120) + (promptText.length > 120 ? 'Ã¢â‚¬Â¦' : '') : 'empty'}) Ã‚Â· Draft: ${w} words. Merge draft into the build prompt?`;
  }
  if (m) m.style.display = 'flex';
}

async function confirmMasterStoryFlowMerge() {
  const p = masterFlowPending;
  if (!p) return;
  const promptText = (p.promptText || '').trim();
  const script = (p.script || '').trim();
  closeMasterFlowModal();
  const merged = promptText
    ? `${promptText}\n\nÃ¢â€â‚¬Ã¢â€â‚¬ Draft from Script Writer (context) Ã¢â€â‚¬Ã¢â€â‚¬\n${script.slice(0, 12000)}`
    : script || 'Untitled story';
  await buildStoryFromIdea(merged, { closeDockAfter: false });
}

function skipMasterStoryFlow() {
  closeMasterFlowModal();
}

let focusModeRestore = null;

function _restoreFocusChrome() {
  document.body.classList.remove('focus-mode');
  document.getElementById('app')?.classList.remove('focus-mode-app');
  const r = focusModeRestore;
  focusModeRestore = null;
  if (r) {
    if (r.leftVisible && !S.leftVisible) togglePanel('left');
    if (r.rightVisible && !S.rightVisible) togglePanel('right');
    if (r.dockOpen && !S.dockOpen) toggleDock();
  }
  const x = document.getElementById('focus-exit-btn');
  if (x) x.style.display = 'none';
}

function enterFocusMode() {
  if (S.focusMode) return;
  focusModeRestore = {
    leftVisible: S.leftVisible,
    rightVisible: S.rightVisible,
    dockOpen: S.dockOpen,
  };
  S.focusMode = true;
  document.body.classList.add('focus-mode');
  document.getElementById('app')?.classList.add('focus-mode-app');
  if (S.leftVisible) togglePanel('left');
  if (S.rightVisible) togglePanel('right');
  if (S.dockOpen) toggleDock();
  const x = document.getElementById('focus-exit-btn');
  if (x) x.style.display = 'flex';
  const root = document.documentElement;
  if (root.requestFullscreen) root.requestFullscreen().catch(() => {});
  notify('Canvas focus Ã¢â‚¬â€ browser fullscreen Ã‚Â· Ctrl+Shift+F toggles Ã‚Â· Esc exits');
}

function exitFocusMode() {
  if (!S.focusMode) return;
  S.focusMode = false;
  _restoreFocusChrome();
  if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
}

document.addEventListener('fullscreenchange', () => {
  if (!document.fullscreenElement && S.focusMode) {
    S.focusMode = false;
    _restoreFocusChrome();
  }
});

function toggleFocusMode() {
  if (S.focusMode) exitFocusMode();
  else enterFocusMode();
}

// ── THEME TOGGLE ──
function toggleTheme(forceTo) {
  const current = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  const next = forceTo !== undefined ? forceTo : (current === 'light' ? 'dark' : 'light');
  if (next === 'light') {
    document.documentElement.dataset.theme = 'light';
  } else {
    document.documentElement.removeAttribute('data-theme');
  }
  localStorage.setItem('se_pref_theme', next);
  // Update toolbar icon
  const btn = document.getElementById('theme-toggle-btn');
  if (btn) btn.title = next === 'light' ? 'Switch to dark mode' : 'Switch to light mode';
  // Update intro picker active state (if still visible)
  document.querySelectorAll('.intro-theme-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.theme === next);
  });
  // Redraw canvas elements that use hardcoded colors
  if (typeof redrawWires === 'function') redrawWires();
  // Re-render dynamic theme-dependent content if currently visible
  const settingsEl = document.getElementById('settings-modal');
  if (settingsEl?.classList.contains('visible')) renderAPIProviders();
  const helpEl = document.getElementById('help-modal');
  if (helpEl?.classList.contains('visible')) openHelp();
}

function getWriterCanvasSnapshot() {
  return {
    pan: { x: S.pan.x, y: S.pan.y },
    scale: S.scale,
    selected: S.selected,
    selectedNodes: [...(S.selectedNodes || [])],
    leftVisible: S.leftVisible,
    rightVisible: S.rightVisible,
    dockOpen: S.dockOpen,
  };
}

function restoreWriterCanvasSnapshot(snap) {
  if (!snap) return;
  S.pan = { x: snap.pan?.x ?? S.pan.x, y: snap.pan?.y ?? S.pan.y };
  S.scale = snap.scale ?? S.scale;
  applyTransform();
  if (!!snap.leftVisible !== !!S.leftVisible) togglePanel('left');
  if (!!snap.rightVisible !== !!S.rightVisible) togglePanel('right');
  if (!!snap.dockOpen !== !!S.dockOpen) toggleDock();
  S.selected = snap.selected ?? null;
  S.selectedNodes = [...(snap.selectedNodes || [])];
  document.querySelectorAll('.node-card').forEach((el) => el.classList.remove('selected'));
  S.selectedNodes.forEach((nid) => document.getElementById(nid)?.classList.add('selected'));
  if (S.selected) document.getElementById(S.selected)?.classList.add('selected');
  redrawWires();
}

window.restoreWriterCanvasSnapshot = restoreWriterCanvasSnapshot;

function getBeatsConnectedToWriter(writerId) {
  const beats = [];
  const seen = new Set();
  (S.wires || []).forEach((w) => {
    let other = null;
    if (w.a === writerId) other = w.b;
    else if (w.b === writerId) other = w.a;
    if (!other) return;
    const n = S.nodes[other];
    if (n && n.type === 'beat' && !seen.has(other)) {
      seen.add(other);
      beats.push({
        id: other,
        title: (n.data?.name || 'Beat').trim() || 'Beat',
        desc: (n.data?._desc || n.data?.content || '').trim(),
        rgb: n.typeC?.rgb || '148,163,184',
        color: n.typeC?.color || '#94a3b8',
      });
    }
  });
  beats.sort((a, b) => (S.nodes[a.id]?.x || 0) - (S.nodes[b.id]?.x || 0));
  const order = S.nodes[writerId]?.data?.writerMeta?.writerBeatOrder;
  if (order?.length) {
    const map = Object.fromEntries(beats.map((b) => [b.id, b]));
    const out = [];
    order.forEach((bid) => {
      if (map[bid]) {
        out.push(map[bid]);
        delete map[bid];
      }
    });
    Object.values(map).forEach((b) => out.push(b));
    return out;
  }
  return beats;
}

function estimateScriptPagesFromText(text) {
  const n = (text || '').split('\n').length;
  return Math.max(1, Math.ceil(n / 54));
}

function formatWriterRelativeTime(ts) {
  if (!ts) return '';
  const sec = Math.floor((Date.now() - ts) / 1000);
  if (sec < 45) return 'just now';
  if (sec < 3600) return `${Math.floor(sec / 60)} min ago`;
  if (sec < 86400) return `${Math.floor(sec / 3600)} hr ago`;
  return `${Math.floor(sec / 86400)} d ago`;
}

function firstScriptPreviewLine(text) {
  for (const L of (text || '').split('\n')) {
    const t = L.trim();
    if (t) return t.length > 52 ? `${t.slice(0, 52)}Ã¢â‚¬Â¦` : t;
  }
  return '';
}

function openScriptWriter(id) {
  const n = S.nodes[id];
  if (!n || n.type !== 'scriptWriter') return;
  if (!n.data.writerMeta) n.data.writerMeta = { notes: [], writerBeatOrder: [] };
  S.writerActiveNodeId = id;
  S.writerEnvActive = true;
  const snapshot = getWriterCanvasSnapshot();
  if (window.StoryWriterEnv && typeof StoryWriterEnv.open === 'function') {
    StoryWriterEnv.open({
      nodeId: id,
      snapshot,
      getScript: () => S.nodes[id].data.writerScript || '',
      setScript: (t) => {
        S.nodes[id].data.writerScript = t;
      },
      getMeta: () => S.nodes[id].data.writerMeta || {},
      patchMeta: (patch) => {
        S.nodes[id].data.writerMeta = S.nodes[id].data.writerMeta || {};
        Object.assign(S.nodes[id].data.writerMeta, patch);
      },
      getBeats: () => getBeatsConnectedToWriter(id),
      refreshCard: () => refreshScriptWriterCard(id),
      takeSnapshot: () => snapshotState(),
      getCardTitle: () => (S.nodes[id].data.title || S.nodes[id].data.name || '').trim() || 'Script Writer',
      onClosed: () => {
        S.writerEnvActive = false;
        S.writerActiveNodeId = null;
      },
    });
    return;
  }
  const shell = document.getElementById('writer-view');
  const ta = document.getElementById('writer-script-ta');
  if (!shell || !ta) return;
  ta.value = n.data.writerScript || '';
  shell.classList.add('visible');
  setTimeout(() => ta.focus(), 50);
}

function closeScriptWriter(save = true) {
  if (window.StoryWriterEnv && StoryWriterEnv.isOpen()) {
    StoryWriterEnv.requestClose(save);
    return;
  }
  const id = S.writerActiveNodeId;
  const shell = document.getElementById('writer-view');
  const ta = document.getElementById('writer-script-ta');
  if (save && id && S.nodes[id]?.type === 'scriptWriter') {
    S.nodes[id].data.writerScript = ta?.value || '';
    refreshScriptWriterCard(id);
    snapshotState();
  }
  S.writerActiveNodeId = null;
  S.writerEnvActive = false;
  if (shell) shell.classList.remove('visible');
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function showCtx(x, y) {
  const m = document.getElementById('ctx-menu');
  m.style.left = x+'px'; m.style.top = y+'px'; m.style.display = 'block';
}
document.addEventListener('click', () => { document.getElementById('ctx-menu').style.display='none'; });

function ctxAction(action) {
  const id = S.ctxTarget;
  const node = S.nodes[id];
  if (!node) return;
  const el = document.getElementById(id);

  if (action === 'delete') deleteNode(id);
  else if (action === 'edit') openInlineEdit(id);
  else if (action === 'fork') {
    const newId = createNode(node.type, node.cat, snap(node.x + 5*GRID), snap(node.y + 2*GRID), {...node.data});
    const newEl = document.getElementById(newId);
    if (newEl) {
      const badge = document.createElement('div');
      badge.style.cssText = 'position:absolute;top:-8px;right:-8px;background:#a78bfa;color:white;font-size:8px;padding:1px 5px;border-radius:2px;letter-spacing:0.05em';
      badge.textContent = 'FORK';
      newEl.appendChild(badge);
    }
    notify('Fork created');
  }
  else if (action === 'duplicate') {
    createNode(node.type, node.cat, snap(node.x + 3*GRID), snap(node.y + 3*GRID), {...node.data});
    notify('Duplicated');
  }
  else if (action === 'beat') {
    const content = node.data._notes || node.data.content || node.data.desc || node.data.event || '';
    createNode('beat','beat', snap(node.x + 8*GRID), snap(node.y), { content, preview: content.substring(0,80) });
    notify('Saved as Beat node');
  }
  else if (action === 'expand') {
    expandNodeWithAI(id);
  }
}

async function expandNodeWithAI(nodeId) {
  const node = S.nodes[nodeId];
  if (!node) return;
  const neighbors = S.wires
    .filter(w => w.a === nodeId || w.b === nodeId)
    .map(w => (w.a === nodeId ? S.nodes[w.b] : S.nodes[w.a]))
    .filter(Boolean)
    .slice(0, 8)
    .map(n => `${n.type}: ${n.data?.name || n.def?.label || 'Untitled'} — ${n.data?._desc || ''}`);

  const baseName = node.data?.name || node.def?.label || node.type;
  const baseDesc = node.data?._desc || node.data?.content || '';

  const system = `You expand one node into related story graph nodes. Return only JSON:
{
  "nodes":[{"type":"person","cat":"character","name":"...","desc":"..."}],
  "wires":[[0,1],[0,2]]
}
Rules:
- Generate 2 to 4 nodes
- Valid types: person, location, era, weather, time, emotion, animal, genre, mood, prop, action, conflict, backstory, consequence, director, beat
- cat mapping: person/emotion/animal -> character; location/era/weather/time -> world; genre/mood/prop/action -> scene; conflict/backstory/consequence -> narrative; director -> director; beat -> beat
- wires use generated node indices
- Keep descriptions concise and specific`;

  const user = `Primary node:
type: ${node.type}
name: ${baseName}
description: ${baseDesc}

Connected context:
${neighbors.length ? neighbors.join('\n') : 'none'}

Return JSON only.`;

  notify('Expanding node with AI…');
  let parsed = null;
  try {
    if (!hasActiveProviderKey()) throw new Error('no-key');
    const raw = await window.callAI(system, user, 900);
    const m = raw.match(/\{[\s\S]*\}/);
    if (!m) throw new Error('bad-json');
    parsed = JSON.parse(m[0]);
  } catch {}

  const generated = (parsed?.nodes || []).filter(Boolean).slice(0, 4);
  if (!generated.length) {
    // deterministic fallback if no API / parse failure
    const fallbackType = node.cat === 'world' ? 'conflict' : (node.cat === 'character' ? 'action' : 'person');
    const fallbackCat = fallbackType === 'person' ? 'character' : (fallbackType === 'action' ? 'scene' : 'narrative');
    generated.push(
      { type: fallbackType, cat: fallbackCat, name: `Escalation around ${baseName}`, desc: 'A concrete new pressure that raises stakes.' },
      { type: 'consequence', cat: 'narrative', name: `What happens if ${baseName} fails`, desc: 'Immediate consequence to anchor momentum.' }
    );
  }

  const created = [];
  const cols = Math.min(2, generated.length);
  generated.forEach((g, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = snap(node.x + (col + 1) * GRID * 11);
    const y = snap(node.y + (row - 0.5) * GRID * 9);
    const id = createNode(
      g.type || 'beat',
      g.cat || 'scene',
      x, y,
      { name: g.name || 'Related idea', _desc: g.desc || '' }
    );
    if (id) {
      created.push(id);
      try { createWire(nodeId, id); } catch {}
    }
  });

  // Optional extra internal wires from AI indices
  const wires = Array.isArray(parsed?.wires) ? parsed.wires : [];
  wires.forEach(pair => {
    if (!Array.isArray(pair) || pair.length < 2) return;
    const a = created[pair[0]], b = created[pair[1]];
    if (a && b) { try { createWire(a, b); } catch {} }
  });

  if (created.length) {
    fitAllNodes();
    notify(`Expanded into ${created.length} related nodes`);
  } else {
    notify('No expansion generated');
  }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// GROUPS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// S.groups = { gid: { id, name, nodeIds, x, y, w, h } }
let groupCount = 0;
let selectedGroup = null;
let copiedNodeId = null; // for same-ID copy

function groupSelectedNodes() {
  const selectedIds = S.selectedNodes?.length ? [...S.selectedNodes] : (S.selected ? [S.selected] : []);
  if (selectedIds.length < 2) { notify('Select 2 or more cards to group (Shift+click or Shift+drag)'); return; }

  // Use stored canvas-space x,y from S.nodes (not getBoundingClientRect which is viewport)
  let minX=Infinity, minY=Infinity, maxX=-Infinity, maxY=-Infinity;
  selectedIds.forEach(id => {
    const n = S.nodes[id]; if (!n) return;
    const el = document.getElementById(id);
    const w = el ? el.offsetWidth  : 200;
    const h = el ? el.offsetHeight : 120;
    minX = Math.min(minX, n.x); minY = Math.min(minY, n.y);
    maxX = Math.max(maxX, n.x + w); maxY = Math.max(maxY, n.y + h);
  });

  const pad = 20;
  const gid = 'g' + (++groupCount);
  const gx = snap(minX - pad), gy = snap(minY - pad - 16);
  const gw = snap(maxX - minX + pad*2), gh = snap(maxY - minY + pad*2 + 16);

  const el = document.createElement('div');
  el.className = 'group-node';
  el.id = gid;
  el.style.left = gx+'px'; el.style.top = gy+'px';
  el.style.width = gw+'px'; el.style.height = gh+'px';

  const label = document.createElement('div');
  label.className = 'group-label';
  label.contentEditable = 'true';
  label.textContent = 'GROUP';
  label.onpointerdown = e => e.stopPropagation();
  // Prevent Delete/Backspace inside label from deleting the group
  label.addEventListener('keydown', e => {
    if (e.key === 'Delete' || e.key === 'Backspace') e.stopPropagation();
  });
  label.addEventListener('blur', () => {
    if (S.groups[gid]) S.groups[gid].name = label.textContent.trim() || 'GROUP';
    snapshotState();
  });
  el.appendChild(label);

  const portIn  = document.createElement('div');
  portIn.className  = 'group-port in';  portIn.dataset.id = gid; portIn.dataset.dir = 'in';
  portIn.onpointerdown = e => startWire(e, gid);
  const portOut = document.createElement('div');
  portOut.className = 'group-port out'; portOut.dataset.id = gid; portOut.dataset.dir = 'out';
  portOut.onpointerdown = e => startWire(e, gid);
  el.appendChild(portIn); el.appendChild(portOut);

  el.addEventListener('click', e => {
    if (e.target === label || e.target.classList.contains('group-port')) return;
    document.querySelectorAll('.group-node').forEach(g => g.classList.remove('selected'));
    el.classList.add('selected');
    selectedGroup = gid;
  });

  makeDraggableGroup(el, gid);

  // Mark member nodes so their ports appear internal
  selectedIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.dataset.inGroup = gid;
  });

  // Insert behind all nodes
  const canvas = document.getElementById('canvas');
  canvas.insertBefore(el, canvas.firstChild);
  S.groups[gid] = { id:gid, name:'GROUP', nodeIds:[...selectedIds], x:gx, y:gy, w:gw, h:gh };

  const rerouted = 0; // wires kept as-is, user manages group IN/OUT manually

  // Clear selection
  S.selectedNodes = []; S.selected = null;
  document.querySelectorAll('.node-card.selected').forEach(c => c.classList.remove('selected'));
  notify(`Grouped ${selectedIds.length} cards Ã¢â‚¬â€ wire Group IN/OUT to connect externally`);
  snapshotState();
  redrawWires();
}

function makeDraggableGroup(el, gid) {
  let mode = null; // 'move' | 'resize-e' | 'resize-s' | 'resize-se' | etc.
  let sx, sy, ox, oy, ow, oh;
  const EDGE = 10; // px from edge to detect resize zone

  function getCursor(e) {
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const w = r.width, h = r.height;
    const onL = x < EDGE, onR = x > w - EDGE;
    const onT = y < EDGE, onB = y > h - EDGE;
    if (onT && onL) return 'nw-resize';
    if (onT && onR) return 'ne-resize';
    if (onB && onL) return 'sw-resize';
    if (onB && onR) return 'se-resize';
    if (onT) return 'n-resize';
    if (onB) return 's-resize';
    if (onL) return 'w-resize';
    if (onR) return 'e-resize';
    return 'move';
  }

  el.addEventListener('pointermove', e => {
    if (mode) return;
    if (e.target.classList.contains('group-port') || e.target.classList.contains('group-label')) return;
    el.style.cursor = getCursor(e);
  });

  el.addEventListener('mouseleave', () => { if (!mode) el.style.cursor = ''; });

  el.addEventListener('pointerdown', e => {
    if (e.target.classList.contains('group-port') || e.target.classList.contains('group-label')) return;
    e.stopPropagation();
    const cur = getCursor(e);
    mode = cur;
    sx = e.clientX; sy = e.clientY;
    ox = parseInt(el.style.left) || 0;
    oy = parseInt(el.style.top)  || 0;
    ow = el.offsetWidth;
    oh = el.offsetHeight;

    function onMove(me) {
      const ddx = (me.clientX - sx) / S.scale;
      const ddy = (me.clientY - sy) / S.scale;
      let nx = ox, ny = oy, nw = ow, nh = oh;

      if (mode === 'move') {
        nx = snap(ox + ddx); ny = snap(oy + ddy);
        // Move member nodes with group
        const g = S.groups[gid];
        if (g) {
          const dx2 = nx - g.x, dy2 = ny - g.y;
          g.nodeIds.forEach(id => {
            const n = S.nodes[id]; if (!n) return;
            const nel = document.getElementById(id); if (!nel) return;
            n.x = snap(n.x + dx2); n.y = snap(n.y + dy2);
            nel.style.left = n.x + 'px'; nel.style.top = n.y + 'px';
          });
          g.x = nx; g.y = ny;
        }
        el.style.left = nx + 'px'; el.style.top = ny + 'px';
      } else {
        // Resize Ã¢â‚¬â€ handle each edge direction
        if (mode.includes('e'))  { nw = Math.max(120, snap(ow + ddx)); }
        if (mode.includes('s'))  { nh = Math.max(80,  snap(oh + ddy)); }
        if (mode.includes('w'))  { nx = snap(ox + ddx); nw = Math.max(120, snap(ow - ddx)); }
        if (mode.includes('n'))  { ny = snap(oy + ddy); nh = Math.max(80,  snap(oh - ddy)); }
        el.style.left = nx + 'px'; el.style.top  = ny + 'px';
        el.style.width = nw + 'px'; el.style.height = nh + 'px';
        const g = S.groups[gid];
        if (g) { g.x = nx; g.y = ny; g.w = nw; g.h = nh; }
      }
      redrawWires();
    }

    function onUp() {
      mode = null;
      el.style.cursor = '';
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    }

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  });
}

// Ã¢â€â‚¬Ã¢â€â‚¬ Drag node over group Ã¢â€ â€™ suck-in effect Ã¢â€â‚¬Ã¢â€â‚¬
// Called from makeDraggable during node drag
function checkGroupAccept(nodeId, nodeX, nodeY, nodeW, nodeH) {
  let accepted = null;
  document.querySelectorAll('.group-node').forEach(gel => {
    const gid = gel.id;
    const g = S.groups[gid];
    if (!g) return;
    if (g.nodeIds.includes(nodeId)) return; // already in this group
    // Check if node overlaps group
    const gx=g.x, gy=g.y, gw=g.w, gh=g.h;
    if (nodeX < gx+gw && nodeX+nodeW > gx && nodeY < gy+gh && nodeY+nodeH > gy) {
      gel.classList.add('accepting');
      accepted = gid;
    } else {
      gel.classList.remove('accepting');
    }
  });
  return accepted;
}

function addNodeToGroup(nodeId, gid, dropX, dropY) {
  const g = S.groups[gid];
  const gel = document.getElementById(gid);
  const nel = document.getElementById(nodeId);
  if (!g || !gel || !nel) return;
  if (g.nodeIds.includes(nodeId)) return;

  // Remove from any existing group
  Object.values(S.groups).forEach(og => {
    if (og.id !== gid) og.nodeIds = og.nodeIds.filter(id => id !== nodeId);
  });

  g.nodeIds.push(nodeId);
  nel.dataset.inGroup = gid;

  const pad = 24;
  const nw = nel.offsetWidth || 200, nh = nel.offsetHeight || 120;

  // Snap to nearest grid point to drop position, clamped inside group with padding
  let bestX = snap(dropX ?? (g.x + pad));
  let bestY = snap(dropY ?? (g.y + pad + 20));

  // Clamp to group interior
  bestX = Math.max(snap(g.x + pad), Math.min(bestX, snap(g.x + g.w - nw - pad)));
  bestY = Math.max(snap(g.y + pad + 20), Math.min(bestY, snap(g.y + g.h - nh - pad)));

  // Check overlap Ã¢â‚¬â€ if overlaps, nudge to nearest clear spot around drop point
  let overlaps = true, attempts = 0;
  while (overlaps && attempts < 20) {
    overlaps = false;
    g.nodeIds.filter(id => id !== nodeId).forEach(id => {
      const mn = S.nodes[id]; if (!mn) return;
      const mel = document.getElementById(id);
      const mw = mel?.offsetWidth||200, mh = mel?.offsetHeight||120;
      if (bestX < mn.x+mw+16 && bestX+nw+16 > mn.x && bestY < mn.y+mh+16 && bestY+nh+16 > mn.y) {
        overlaps = true;
        bestX = snap(bestX + GRID * 3); // nudge right
      }
    });
    attempts++;
  }

  // Expand group if needed to fit the node
  const neededW = bestX + nw + pad - g.x;
  const neededH = bestY + nh + pad - g.y;
  let changed = false;
  if (neededW > g.w) { g.w = snap(neededW); gel.style.width = g.w+'px'; changed = true; }
  if (neededH > g.h) { g.h = snap(neededH); gel.style.height = g.h+'px'; changed = true; }
  const M = seMotionTokens();
  if (changed) {
    gel.style.transition = `width ${M.dMed} ${M.easeOut}, height ${M.dMed} ${M.easeOut}`;
    setTimeout(() => { gel.style.transition = ''; }, 360);
  }

  // Animate: anticipation (scale) then slide Ã¢â‚¬â€ staging + slow in/out
  const n = S.nodes[nodeId];
  if (n) {
    nel.style.transition = `left ${M.dEmph} ${M.easeOut}, top ${M.dEmph} ${M.easeOut}, transform ${M.dShort} ${M.easeOut}`;
    nel.style.transform = 'scale(0.85)';
    setTimeout(() => {
      n.x = bestX; n.y = bestY;
      nel.style.left = bestX+'px'; nel.style.top = bestY+'px';
      nel.style.transform = 'scale(1)';
      setTimeout(() => { nel.style.transition = ''; nel.style.transform = ''; redrawWires(); }, 500);
    }, 70);
  }

  // Glow flash on group
  gel.style.transition = `border-color ${M.dMicro} ${M.easeOut}, box-shadow ${M.dMicro} ${M.easeOut}`;
  gel.style.borderColor = 'rgba(245,158,11,0.9)';
  gel.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.25), 0 0 60px rgba(245,158,11,0.2)';
  setTimeout(() => {
    gel.classList.remove('accepting');
    gel.style.borderColor = '';
    gel.style.boxShadow = '';
    gel.style.transition = '';
  }, 600);

  notify(`Added to ${g.name}`);
  redrawWires();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// COPY / PASTE (same-ID shared node)
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function copyNode(id) {
  copiedNodeId = id;
  notify(`Card "${S.nodes[id]?.data?.name || id}" copied Ã¢â‚¬â€ paste to share same card in another scene`);
}

function pasteNode() {
  if (!copiedNodeId || !S.nodes[copiedNodeId]) { notify('Nothing copied'); return; }
  const src = S.nodes[copiedNodeId];
  const w = document.getElementById('canvas-wrapper');
  const x = snap((w.offsetWidth/2 - S.pan.x)/S.scale + Math.random()*80 - 40);
  const y = snap((w.offsetHeight/2 - S.pan.y)/S.scale + Math.random()*80 - 40);
  // Create new node with identical data Ã¢â‚¬â€ shared identity via same name
  createNode(src.type, src.cat, x, y, { ...src.data });
  notify(`Shared card "${src.data?.name || src.type}" placed`);
}

// Add copy to context menu action
function ctxCopyNode() {
  if (S.ctxTarget) copyNode(S.ctxTarget);
}

// updateActDots Ã¢â‚¬â€ updates scene dot indicators in spine act zones
function updateActDots() {
  ['1','2','3'].forEach(n => {
    const el = document.getElementById('dots'+n);
    if (el) el.innerHTML = '';
  });
  // Count beat nodes per act
  Object.values(S.nodes).forEach(node => {
    if (node.type !== 'beat') return;
    const act = node.data?.act || 'Act I';
    const num = act.includes('II') ? (act.includes('III') ? '3' : '2') : '1';
    const el = document.getElementById('dots'+num);
    if (el) {
      const dot = document.createElement('div');
      dot.className = 'act-dot';
      el.appendChild(dot);
    }
  });
}

function deleteNode(id) {
  if (S.writerActiveNodeId === id) closeScriptWriter(true);
  document.getElementById(id)?.remove();
  S.wires = S.wires.filter(w => w.a !== id && w.b !== id);
  // Remove from any group
  Object.values(S.groups||{}).forEach(g => { g.nodeIds = g.nodeIds.filter(nid => nid !== id); });
  delete S.nodes[id];
  if (S.selected === id) {
    S.selected = null;
    const cfg = document.getElementById('tab-config');
    if (cfg) cfg.innerHTML = `<div class="config-empty"><span class="config-empty-kicker">Node inspector</span><span class="config-empty-title">Select a node on the canvas</span><span class="config-empty-sub">Its fields, tags, and notes will appear here.</span></div>`;
  }
  redrawWires();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SHORTCUTS TOGGLE
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function toggleShortcuts() {
  S.shortcutsOpen = !S.shortcutsOpen;
  document.getElementById('shortcut-guide').classList.toggle('visible', S.shortcutsOpen);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// NOTIFY
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let notifTimer;
function notify(msg) {
  const el = document.getElementById('notif');
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(notifTimer);
  notifTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// EXPORT
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function buildExportStoryText() {
  const lines = ['STORY ENGINE EXPORT', '==================', ''];
  const notes = document.getElementById('director-notes')?.value;
  if (notes) lines.push('DIRECTOR VISION:\n' + notes, '');
  Object.values(S.nodes).forEach(n => {
    lines.push(`[${n.type.toUpperCase()}] ${n.data.name || n.def.label}`);
    Object.entries(n.data).forEach(([k,v]) => { if (v && k !== 'name') lines.push(`  ${k}: ${v}`); });
    lines.push('');
  });
  return lines.join('\n');
}

function exportStory() {
  const blob = new Blob([buildExportStoryText()], { type: 'text/plain' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'story-export.txt';
  a.click();
}

function _buildCanvasStatePayload(source = 'manual') {
  return {
    version: 1,
    app: 'storyengine',
    savedAt: new Date().toISOString(),
    source,
    state: {
      nodes: S.nodes,
      wires: S.wires,
      groups: S.groups,
      nodeCount: S.nodeCount,
      pan: S.pan,
      scale: S.scale,
      dockInput: document.getElementById('dock-input')?.value || '',
      directorNotes: document.getElementById('director-notes')?.value || '',
    },
  };
}

function _normalizeCanvasPayload(raw) {
  if (!raw || typeof raw !== 'object') return null;
  const state = raw.state || raw;
  if (!state.nodes || !state.wires) return null;
  return {
    version: raw.version || 1,
    app: raw.app || 'storyengine',
    savedAt: raw.savedAt || new Date().toISOString(),
    source: raw.source || 'legacy',
    state,
  };
}

function _persistRecentCanvas(payload, title = null) {
  try {
    const list = JSON.parse(localStorage.getItem(CANVAS_RECENT_KEY) || '[]');
    const item = {
      id: 'cv_' + Date.now(),
      title: title || `Canvas ${new Date().toLocaleString()}`,
      savedAt: payload.savedAt,
      nodeCount: Object.keys(payload.state?.nodes || {}).length,
      payload,
    };
    const next = [item, ...list].slice(0, CANVAS_RECENT_MAX);
    localStorage.setItem(CANVAS_RECENT_KEY, JSON.stringify(next));
  } catch {}
}

function renderRecentCanvasList() {
  const el = document.getElementById('recent-canvas-list');
  if (!el) return;
  let autosaveAt = '';
  try {
    const autoRaw = JSON.parse(localStorage.getItem(CANVAS_AUTOSAVE_KEY) || 'null');
    if (autoRaw?.savedAt) autosaveAt = new Date(autoRaw.savedAt).toLocaleString();
  } catch {}
  let list = [];
  try { list = JSON.parse(localStorage.getItem(CANVAS_RECENT_KEY) || '[]'); } catch {}
  const autosaveHtml = autosaveAt
    ? `<div style="margin-bottom:6px;">Autosave: ${autosaveAt} <button type="button" onclick="loadAutosavedCanvas()" style="margin-left:6px;background:none;border:1px solid rgba(255,255,255,0.12);color:rgba(255,255,255,0.62);font-size:9px;border-radius:4px;padding:2px 6px;cursor:pointer;">Restore</button></div>`
    : `<div style="margin-bottom:6px;opacity:0.6;">Autosave: none yet</div>`;
  const items = list.length
    ? list.map((r, idx) => `<div style="margin-bottom:4px;">${r.title} · ${new Date(r.savedAt).toLocaleString()} · ${r.nodeCount} nodes <button type="button" onclick="loadRecentCanvas(${idx})" style="margin-left:6px;background:none;border:1px solid rgba(255,255,255,0.12);color:rgba(255,255,255,0.62);font-size:9px;border-radius:4px;padding:2px 6px;cursor:pointer;">Load</button></div>`).join('')
    : '<div style="opacity:0.6;">No recent canvas snapshots</div>';
  el.innerHTML = `<div style="margin-bottom:6px;letter-spacing:0.12em;color:rgba(255,255,255,0.28);">CANVAS STORAGE</div>${autosaveHtml}${items}`;
}

function scheduleCanvasAutosave() {
  if (localStorage.getItem('se_pref_autosave') !== 'true') return;
  clearTimeout(autosaveTimer);
  autosaveTimer = setTimeout(() => {
    try {
      const payload = _buildCanvasStatePayload('autosave');
      localStorage.setItem(CANVAS_AUTOSAVE_KEY, JSON.stringify(payload));
      renderRecentCanvasList();
    } catch {}
  }, 600);
}

function saveCanvasToFile() {
  try {
    const payload = _buildCanvasStatePayload('manual');
    const stamp = new Date().toISOString().replace(/[:.]/g, '-');
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `storyengine-canvas-${stamp}.se.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    _persistRecentCanvas(payload, 'Manual save');
    renderRecentCanvasList();
    notify('Canvas saved');
  } catch {
    notify('Could not save canvas');
  }
}

function openCanvasFilePicker() {
  const input = document.getElementById('canvas-file-input');
  if (input) input.click();
}

function _applyCanvasStatePayload(payload, sourceMsg = 'Canvas loaded') {
  const normalized = _normalizeCanvasPayload(payload);
  if (!normalized) throw new Error('invalid-canvas');
  const st = normalized.state;
  restoreSnapshot(JSON.stringify({
    nodes: st.nodes || {},
    wires: st.wires || [],
    groups: st.groups || {},
    nodeCount: Number(st.nodeCount) || 0,
  }));
  S.pan = st.pan && typeof st.pan === 'object' ? { x: Number(st.pan.x) || 0, y: Number(st.pan.y) || 0 } : { x: 0, y: 0 };
  S.scale = Number(st.scale) || 1;
  applyTransform();
  const dockInput = document.getElementById('dock-input');
  if (dockInput && typeof st.dockInput === 'string') dockInput.value = st.dockInput;
  const notes = document.getElementById('director-notes');
  if (notes && typeof st.directorNotes === 'string') notes.value = st.directorNotes;
  snapshotState();
  notify(sourceMsg);
}

async function loadCanvasFromFile(e) {
  const file = e?.target?.files?.[0];
  if (!file) return;
  try {
    const text = await file.text();
    const payload = JSON.parse(text);
    _applyCanvasStatePayload(payload, 'Canvas loaded from file');
    const normalized = _normalizeCanvasPayload(payload);
    if (normalized) _persistRecentCanvas(normalized, file.name || 'Imported file');
    renderRecentCanvasList();
  } catch {
    notify('Invalid canvas file');
  } finally {
    if (e?.target) e.target.value = '';
  }
}

function loadAutosavedCanvas() {
  try {
    const payload = JSON.parse(localStorage.getItem(CANVAS_AUTOSAVE_KEY) || 'null');
    _applyCanvasStatePayload(payload, 'Autosaved canvas restored');
  } catch {
    notify('No autosave found');
  }
}

function loadRecentCanvas(index) {
  try {
    const list = JSON.parse(localStorage.getItem(CANVAS_RECENT_KEY) || '[]');
    const item = list[index];
    if (!item?.payload) throw new Error('missing');
    _applyCanvasStatePayload(item.payload, 'Recent canvas restored');
  } catch {
    notify('Could not load recent canvas');
  }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// TAB SEARCH
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function openTabSearch(cursorX, cursorY) {
  // Find nearest grid dot to cursor
  const wrapper = document.getElementById('canvas-wrapper');
  const rect = wrapper.getBoundingClientRect();
  const step = GRID * S.scale;
  const offX = S.pan.x % step;
  const offY = S.pan.y % step;
  const localX = cursorX - rect.left;
  const localY = cursorY - rect.top;

  // Snap to nearest dot
  const dotX = Math.round((localX - offX) / step) * step + offX;
  const dotY = Math.round((localY - offY) / step) * step + offY;

  // Convert back to screen coords
  const originX = rect.left + dotX;
  const originY = rect.top + dotY;

  tabSearchOpen = true;
  tabSearchX = cursorX; tabSearchY = cursorY;

  const el = document.getElementById('tab-search');
  const inner = document.getElementById('tab-search-inner');

  // Position popup centered on the dot
  const w = 220, h = 220;
  let left = originX - w / 2;
  let top  = originY - h / 2;
  left = Math.max(8, Math.min(left, window.innerWidth  - w - 8));
  top  = Math.max(8, Math.min(top,  window.innerHeight - h - 8));

  el.style.left = left + 'px';
  el.style.top  = top  + 'px';

  // Set transform-origin to the dot position relative to the popup
  const dotRelX = originX - left;
  const dotRelY = originY - top;
  inner.style.transformOrigin = `${dotRelX}px ${dotRelY}px`;

  el.classList.add('visible');

  document.getElementById('ts-input').value = '';
  tsFocused = 0;
  renderTsRecent();
  renderTsResults('');
  setTimeout(() => document.getElementById('ts-input').focus(), 30);
}

function closeTabSearch() {
  tabSearchOpen = false;
  wireSearchPending = null;
  document.getElementById('tab-search').classList.remove('visible');
}

document.addEventListener('pointerdown', e => {
  if (!tabSearchOpen) return;
  if (e.target.closest('#tab-search')) return;
  closeTabSearch();
}, true);

function renderTsRecent() {
  const cont = document.getElementById('ts-recent');
  const label = document.getElementById('ts-recent-label');
  if (!recentNodes.length) { cont.innerHTML = ''; label.style.display = 'none'; return; }
  label.style.display = '';
  const items = recentNodes.slice(0, 2);
  cont.innerHTML = items.map((r, i) => {
    const def = NODE_DEFS.find(d => d.type === r.type);
    const c = CATS[r.cat];
    return `<div class="ts-item" data-type="${r.type}" data-cat="${r.cat}" onclick="tsPlace('${r.type}','${r.cat}')">
      <div class="ts-dot" style="background:${c.color}"></div>
      <span>${def?.label || r.type}</span>
      <span style="margin-left:auto;font-size:8px;color:var(--text-muted)">${r.cat}</span>
    </div>`;
  }).join('');
}

function renderTsResults(q) {
  const cont = document.getElementById('ts-results');
  const label = document.getElementById('ts-results-label');
  if (!q) { cont.innerHTML = ''; label.style.display = 'none'; return; }
  label.style.display = '';
  const matches = NODE_DEFS.filter(d =>
    d.label.toLowerCase().includes(q.toLowerCase()) ||
    d.type.toLowerCase().includes(q.toLowerCase()) ||
    d.cat.toLowerCase().includes(q.toLowerCase())
  ).slice(0, 3);

  if (!matches.length) {
    cont.innerHTML = `<div style="padding:8px 12px;font-size:10px;color:var(--text-muted);font-style:italic">no match</div>`;
    return;
  }

  cont.innerHTML = matches.map((d, i) => {
    const c = CATS[d.cat];
    return `<div class="ts-item" data-type="${d.type}" data-cat="${d.cat}" onclick="tsPlace('${d.type}','${d.cat}')">
      <div class="ts-dot" style="background:${c.color}"></div>
      <span>${d.label}</span>
      <span style="margin-left:auto;font-size:8px;color:var(--text-muted)">${d.cat}</span>
    </div>`;
  }).join('');
}

function updateTabSearch(q) {
  tsFocused = 0;
  renderTsResults(q);
  updateTsFocus();
}

function tsPlace(type, cat) {
  const wrapper = document.getElementById('canvas-wrapper');
  const rect = wrapper.getBoundingClientRect();
  const x = snap((tabSearchX - rect.left - S.pan.x) / S.scale - 90);
  const y = snap((tabSearchY - rect.top  - S.pan.y) / S.scale - 50);
  const pending = wireSearchPending;
  const newId = createNode(type, cat, x, y);

  if (pending && newId) {
    wireSearchPending = null;
    if (pending.fromPortClass === 'in') createWire(newId, pending.fromId);
    else createWire(pending.fromId, newId);
  }

  // Track recent
  const exists = recentNodes.findIndex(r => r.type === type);
  if (exists !== -1) recentNodes.splice(exists, 1);
  recentNodes.unshift({ type, cat });
  if (recentNodes.length > 2) recentNodes.length = 2;

  closeTabSearch();
}

function handleTabSearchKey(e) {
  const allItems = [...document.querySelectorAll('#ts-recent .ts-item, #ts-results .ts-item')];
  if (e.key === 'ArrowDown') { e.preventDefault(); tsFocused = (tsFocused + 1) % Math.max(1, allItems.length); updateTsFocus(); }
  if (e.key === 'ArrowUp')   { e.preventDefault(); tsFocused = (tsFocused - 1 + allItems.length) % Math.max(1, allItems.length); updateTsFocus(); }
  if (e.key === 'Enter') {
    const focused = allItems[tsFocused];
    if (focused) { tsPlace(focused.dataset.type, focused.dataset.cat); }
  }
  if (e.key === 'Escape') closeTabSearch();
}

function updateTsFocus() {
  const allItems = [...document.querySelectorAll('#ts-recent .ts-item, #ts-results .ts-item')];
  allItems.forEach((el, i) => el.classList.toggle('focused', i === tsFocused));
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX Ã¢â‚¬â€ Interactive Demo
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const FTUX_KEY = 'storyengine_ftux_v2';

const FTUX_SENTENCES = [
  "Every great story starts somewhere.",
  "Story Engine helps you build your story piece by piece then writes it for you.",
  "Let's take a quick look around."
];

let ftuxStep = 0;
let ftuxBgRaf, ftuxBgT = 0;
let ftuxDemoNodeA = null, ftuxDemoNodeB = null;

// Each step: title, body, action hint, target fn, onEnter fn, waitForAction bool
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX STEPS Ã¢â‚¬â€ Mumbai Monsoon fixed story
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const FTUX_STEPS = [
  {
    title: "This is your canvas",
    body: "Pan by dragging anywhere. Zoom with the scroll wheel. Your whole story lives here.",
    action: "DRAG OR SCROLL TO CONTINUE",
    ring: () => {
      const w = document.getElementById('canvas-wrapper');
      if (!w) return null;
      const r = w.getBoundingClientRect();
      return { x: r.left + 4, y: r.top + 4, w: r.width - 8, h: r.height - 8 };
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      window._ftuxPanZoomWatcher = true;
    }
  },
  {
    title: "Need help anytime?",
    body: "Hit the ? button to replay this tour, see all shortcuts, and explore the full guide.",
    action: "GOT IT",
    ring: () => {
      const btn = document.getElementById('help-btn');
      if (!btn) return null;
      const r = btn.getBoundingClientRect();
      return { x: r.left - 8, y: r.top - 8, w: r.width + 16, h: r.height + 16 };
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      const el = document.getElementById('help-btn');
      if (el) { el.style.opacity = '1'; el.style.pointerEvents = 'all'; }
      ftuxHighlight(el);
    }
  },
  {
    title: "Connect your story",
    body: "Press Tab to search and add story cards. Drag from any port dot to wire two cards together.",
    action: "TRY IT",
    ring: () => {
      const item = [...document.querySelectorAll('.lib-item')].find(el => el.dataset.type === 'person');
      if (item) { const r = item.getBoundingClientRect(); return { x:r.left-4, y:r.top-4, w:r.width+8, h:r.height+8 }; }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      const panel = document.getElementById('left-panel');
      S.leftVisible = true; panel.classList.add('open'); updateGridClass();
      setTimeout(() => ftuxUpdateRing(2), 450);
      ftuxHighlight(panel);
    }
  },
  {
    title: "You are ready to write",
    body: "Your world is built. Start adding cards, connecting ideas, and generating your story.",
    action: "",
    ring: () => null,
    onEnter: () => {
      ftuxClearHighlight();
      const btn = document.getElementById('ftux-tip-next');
      btn.textContent = 'START WRITING';
      btn.style.display = '';
    }
  }
];

// FTUX RING & ARROW HELPERS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function ftuxPointAtPort() {
  const el = ftuxDemoNodeA ? document.getElementById(ftuxDemoNodeA) : document.querySelector('.node-card');
  if (!el) return;
  document.querySelectorAll('.node-card').forEach(c => c.querySelectorAll('.node-port').forEach(p => p.classList.add('wiring-active')));

  let ftuxArrowRaf;
  function updateArrow() {
    const port = el.querySelector('.node-port.out');
    if (port) {
      const pr = port.getBoundingClientRect();
      const arrow = document.getElementById('ftux-arrow');
      if (arrow) {
        arrow.style.left = (pr.left + pr.width/2 - 4) + 'px';
        arrow.style.top  = (pr.top - 30) + 'px';
        arrow.classList.add('visible');
      }
    }
    // Only keep running while this FTUX step is active
    if (window._ftuxWireWatcher) {
      ftuxArrowRaf = requestAnimationFrame(updateArrow);
      window._ftuxArrowRaf = ftuxArrowRaf;
    } else {
      hideFTUXArrow();
    }
  }
  updateArrow();
}

let _ftuxRingRaf = null;
function hideFTUXArrow() {
  document.getElementById('ftux-arrow')?.classList.remove('visible');
  window._ftuxWireWatcher = false;
  if (window._ftuxArrowRaf) { cancelAnimationFrame(window._ftuxArrowRaf); window._ftuxArrowRaf = null; }
}
function ftuxSetRing(x, y, w, h) {
  const ring = document.getElementById('ftux-ring');
  if (!ring) return;
  ring.style.left = x+'px'; ring.style.top = y+'px';
  ring.style.width = w+'px'; ring.style.height = h+'px';
  ring.classList.add('visible');
}
function ftuxHideRing() {
  cancelAnimationFrame(_ftuxRingRaf);
  document.getElementById('ftux-ring')?.classList.remove('visible');
}
function ftuxUpdateRing(idx) {
  cancelAnimationFrame(_ftuxRingRaf);
  const step = FTUX_STEPS[idx];
  if (!step) return;

  function tick() {
    const t = step.ring();
    if (t) ftuxSetRing(t.x, t.y, t.w, t.h);
    else ftuxHideRing();
    // Keep updating while this step is active
    if (ftuxStep === idx) _ftuxRingRaf = requestAnimationFrame(tick);
  }
  tick();
}

function ftuxShowFixedOutput() {
  const output = document.getElementById('gen-output');
  if (!output) return;
  output.innerHTML = `<div style="font-family:'DM Mono',monospace;font-size:11px;line-height:2;color:rgba(255,255,255,0.75);padding:4px 0">
<div style="color:rgba(255,255,255,0.3);font-size:9px;letter-spacing:0.2em;margin-bottom:16px">SCENE SCRIPT Ã¢â‚¬â€ DEMO OUTPUT</div>
<div style="margin-bottom:10px"><strong style="color:white">INT. MUMBAI APARTMENT Ã¢â‚¬â€ NIGHT</strong></div>
<div style="margin-bottom:14px;color:rgba(255,255,255,0.45)">Rain. The kind that makes the city disappear.</div>
<div style="margin-bottom:14px">ARJUN sits at the window, motionless. He hasn't moved in an hour. Outside, the street floods quietly.</div>
<div style="margin-bottom:14px">He picks up his phone. Puts it down. Picks it up again.</div>
<div style="margin-bottom:14px;color:rgba(255,255,255,0.45)">He doesn't dial.</div>
<div>The rain says everything he can't.</div>
<div style="color:rgba(255,255,255,0.25);font-size:9px;letter-spacing:0.15em;margin-top:20px">Ã¢â‚¬â€ END SCENE Ã¢â‚¬â€</div></div>`;
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX WAIT HELPERS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function ftuxWaitForNode(type, cb) {
  window._ftuxNodeWatcher = (id) => {
    const node = S.nodes[id];
    if (node && node.type === type) { window._ftuxNodeWatcher = null; cb(id); }
  };
}
function ftuxWaitForWire(cb) { window._ftuxWireWatcher = cb; }
function ftuxWaitForDblClick(cb) { window._ftuxDblClickWatcher = cb; }
function ftuxWaitForGenerate(cb) { window._ftuxGenerateWatcher = cb; }
function ftuxWaitForModalClose(cb) { window._ftuxModalCloseWatcher = cb; }

function ftuxAutoTypeDesc(id, text) {
  const ta = document.getElementById('desc_' + id);
  if (!ta) return;
  ta.focus(); let i = 0;
  const iv = setInterval(() => {
    if (i >= text.length) { clearInterval(iv); ta.blur(); return; }
    ta.value += text[i++];
    ta.dispatchEvent(new Event('input'));
    ta.scrollTop = ta.scrollHeight;
  }, 22);
}

document.addEventListener('dblclick', e => {
  if (e.target.closest('.node-card') && window._ftuxDblClickWatcher) {
    const cb = window._ftuxDblClickWatcher; window._ftuxDblClickWatcher = null; cb();
  }
});

function ftuxNotify(event, payload) {
  if (event === 'node' && window._ftuxNodeWatcher) window._ftuxNodeWatcher(payload);
  if (event === 'wire' && window._ftuxWireWatcher) { const cb=window._ftuxWireWatcher; window._ftuxWireWatcher=null; cb(); }
  if (event === 'genOpen' && window._ftuxGenerateWatcher) { const cb=window._ftuxGenerateWatcher; window._ftuxGenerateWatcher=null; cb(); }
  if (event === 'genClose' && window._ftuxModalCloseWatcher) { const cb=window._ftuxModalCloseWatcher; window._ftuxModalCloseWatcher=null; cb(); }
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX SHOW / NEXT / END
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
function startFTUXDemo() {
  if (window._ftuxTourSkipped) return; // don't restart if user skipped tour
  ftuxStep = 0; window._ftuxPanZoomFired = false;
  document.getElementById('ftux-tooltip').classList.add('active');
  document.getElementById('ftux-tip-box').style.display = 'block';
  showFTUXStep(0);
}

function placeCardAtBottom(card) {
  // Place card at bottom-center Ã¢â‚¬â€ only use bottom+left+transform, never top
  card.style.top       = '';
  card.style.right     = '';
  card.style.transform = 'translateX(-50%)';
  card.style.left      = '50%';
  const shell = document.getElementById('prompt-dock-shell');
  const progress = 8;
  const dockGap = 6;
  const dockBar = 38;
  const bottomVal = shell && shell.classList.contains('expanded')
    ? shell.getBoundingClientRect().height + progress + dockGap + 16
    : dockBar + progress + dockGap + 16;
  card.style.bottom = bottomVal + 'px';
}

function positionCardAtAnchor(card, anchorRect, position) {
  const cw = 320, pad = 16;
  const vw = window.innerWidth, vh = window.innerHeight;

  // Clear ALL inline position properties first Ã¢â‚¬â€ no lingering bottom
  card.style.top       = '';
  card.style.bottom    = '';
  card.style.left      = '';
  card.style.right     = '';
  card.style.transform = '';
  // Force layout reflow to get natural height
  void card.offsetHeight;
  const ch = card.getBoundingClientRect().height;

  const dockShell = document.getElementById('prompt-dock-shell');
  const dockTop = dockShell ? dockShell.getBoundingClientRect().top : vh - 60;
  const minTop = pad, maxTop = dockTop - ch - pad;

  let left, top;
  if (position === 'above') {
    left = anchorRect.left + anchorRect.width / 2 - cw / 2;
    top  = anchorRect.top - ch - pad;
  } else if (position === 'below') {
    left = anchorRect.left + anchorRect.width / 2 - cw / 2;
    top  = anchorRect.bottom + pad;
  } else if (position === 'left') {
    left = anchorRect.left - cw - pad;
    top  = anchorRect.top + anchorRect.height / 2 - ch / 2;
  } else { // right
    left = anchorRect.right + pad;
    top  = anchorRect.top + anchorRect.height / 2 - ch / 2;
  }

  left = Math.max(pad, Math.min(left, vw - cw - pad));
  top  = Math.max(minTop, Math.min(top, maxTop));

  // Set top+left only Ã¢â‚¬â€ bottom must stay empty
  card.style.left   = left + 'px';
  card.style.top    = top  + 'px';
  // Double-check bottom is empty (CSS no longer has bottom)
  card.style.bottom = '';
}

function showFTUXStep(idx) {
  ftuxStep = idx;
  const step = FTUX_STEPS[idx];
  if (!step) { endFTUX(); return; }
  hideFTUXArrow();

  // Update text content
  document.getElementById('ftux-tip-step').textContent = `${idx} / ${FTUX_STEPS.length - 1}`;
  document.getElementById('ftux-tip-title').textContent = step.title;
  document.getElementById('ftux-tip-body').textContent  = step.body;

  const actionEl = document.getElementById('ftux-tip-action');
  if (step.action) { actionEl.textContent = step.action; actionEl.classList.add('visible'); }
  else { actionEl.classList.remove('visible'); }

  document.getElementById('ftux-tip-dots').innerHTML =
    FTUX_STEPS.slice(1).map((_,i) => `<div class="ftux-dot ${i===idx-1?'active':''}"></div>`).join('');

  const nextBtn = document.getElementById('ftux-tip-next');
  nextBtn.textContent = idx === FTUX_STEPS.length-1 ? 'START ->' : 'NEXT ->';
  nextBtn.style.display = '';

  const backBtn = document.getElementById('ftux-tip-back');
  if (backBtn) backBtn.style.display = idx > 1 ? '' : 'none';

  // Always keep help-btn visible
  const helpBtn = document.getElementById('help-btn');
  if (helpBtn) { helpBtn.style.opacity = '1'; helpBtn.style.pointerEvents = 'all'; helpBtn.classList.add('ready'); }

  const tipBox = document.getElementById('ftux-tip-box');
  tipBox.style.display = 'block';
  tipBox.style.transition = 'none';
  tipBox.style.opacity = '0'; // hide while positioning

  // Panel/dock control (before positioning so layout settles)
  if (step._openPanel === 'left')  showPanel('left');
  if (step._openPanel === 'right') showPanel('right');
  if (step._openPanel === 'both')  { showPanel('left'); showPanel('right'); }
  if (step._closePanel === 'left')  collapsePanel('left');
  if (step._closePanel === 'right') collapsePanel('right');
  if (step._closePanel === 'both')  { collapsePanel('left'); collapsePanel('right'); }
  if (step._openDock && !S.dockOpen) toggleDock();
  if (step._closeDock && S.dockOpen) toggleDock();

  // No transitions during positioning Ã¢â‚¬â€ prevent flash and stretch
  tipBox.style.transition = 'none';
  tipBox.style.opacity = '0'; // hide while positioning

  step.onEnter?.();

  if (step._anchor) {
    const delay = (step._openPanel || step._openDock) ? 400 : 50;
    setTimeout(() => {
      const rect = step._anchor();
      if (rect) {
        positionCardAtAnchor(tipBox, rect, step._position || 'above');
      } else {
        placeCardAtBottom(tipBox);
      }
      tipBox.style.opacity = '1';
      ftuxUpdateRing(idx);
    }, delay);
  } else {
    placeCardAtBottom(tipBox);
    tipBox.style.opacity = '1';
    const ringDelay = step._openPanel ? 460 : 0;
    setTimeout(() => ftuxUpdateRing(idx), ringDelay);
  }
}

/** Clear FTUX event watchers so manual Next/Back always advances (user may complete actions early). */
function ftuxClearWatchersForManualNav() {
  if (window._ftuxTabSearchWatcher) { window._ftuxTabSearchWatcher.disconnect(); window._ftuxTabSearchWatcher = null; }
  window._ftuxNodeWatcher = null;
  window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null;
  window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null;
  window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
}

function ftuxBack() {
  if (ftuxStep <= 1) return;
  ftuxClearWatchersForManualNav();
  ftuxStep--;
  showFTUXStep(ftuxStep);
}

function ftuxNext() {
  ftuxClearWatchersForManualNav();
  ftuxStep++;
  if (ftuxStep >= FTUX_STEPS.length) { endFTUX(); return; }
  showFTUXStep(ftuxStep);
}

function ftuxSkipAll() {
  window._ftuxTourSkipped = true;
  ftuxClearHighlight();
  clearFtuxTimers();
  window._ftuxNodeWatcher = null; window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null; window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null; window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
  if (window._ftuxTabSearchWatcher) { window._ftuxTabSearchWatcher.disconnect(); window._ftuxTabSearchWatcher = null; }
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
  collapsePanel('left'); collapsePanel('right');
  if (S.dockOpen) toggleDock();
  // Fade out any demo nodes, then clear canvas, then show ready
  const M = seMotionTokens();
  document.querySelectorAll('.node-card, .group-node').forEach(el => {
    el.style.transition = `opacity ${M.dEmph} ${M.easeOut}`;
    el.style.opacity = '0';
  });
  setTimeout(() => {
    historyPaused = true;
    document.querySelectorAll('.node-card, .group-node').forEach(el => el.remove());
    S.nodes = {}; S.wires = []; S.groups = {};
    S.selected = null; S.selectedNodes = [];
    redrawWires();
    historyPaused = false;
    history.length = 0; historyIndex = -1;
    const ready = document.getElementById('ftux-ready');
    if (ready) { ready.classList.add('visible'); setTimeout(() => ready.classList.remove('visible'), 2000); }
    document.getElementById('help-btn')?.classList.add('ready');
  }, 520);
}

function endFTUX() {
  ftuxClearHighlight();
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
  if (S.dockOpen) toggleDock();
  setTimeout(() => {
    // Fade out demo nodes
    const M = seMotionTokens();
    document.querySelectorAll('.node-card').forEach(el => {
      el.style.transition = `opacity ${M.dEmph} ${M.easeOut}`;
      el.style.opacity = '0';
    });
    setTimeout(() => {
      // Pause history so deleteNode doesn't trigger undo snapshots
      historyPaused = true;
      // Remove all DOM nodes directly
      document.querySelectorAll('.node-card, .group-node').forEach(el => el.remove());
      // Clear state
      S.nodes = {}; S.wires = []; S.groups = {};
      S.selected = null; S.selectedNodes = [];
      redrawWires();
      historyPaused = false;
      // Clear undo history so fresh start
      history.length = 0; historyIndex = -1;
      collapsePanel('left'); collapsePanel('right');
      // Show "Canvas is ready" message
      const ready = document.getElementById('ftux-ready');
      if (ready) {
        ready.classList.add('visible');
        setTimeout(() => ready.classList.remove('visible'), 2400);
      }
      document.getElementById('help-btn')?.classList.add('ready');
      // Clear demo nodes — user starts with a blank canvas
      clearCanvas();
      notify('Canvas cleared \u2014 your turn to write.');
    }, 550);
  }, 200);
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX INTRO
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SETTINGS MODAL
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const API_PROVIDERS = [
  { id:'claude',  name:'Claude',  company:'Anthropic', color:'#f59e0b', placeholder:'sk-ant-api03-...' },
  { id:'openai',  name:'ChatGPT', company:'OpenAI',    color:'#10a37f', placeholder:'sk-...' },
  { id:'gemini',  name:'Gemini',  company:'Google',    color:'#4285f4', placeholder:'AIza...' },
  { id:'grok',    name:'Grok',    company:'xAI',       color:'#ffffff', placeholder:'xai-...' },
  { id:'mistral', name:'Mistral', company:'Mistral AI',color:'#ff7000', placeholder:'...' },
];

function openSettings() {
  const modal = document.getElementById('settings-modal');
  modal.classList.add('visible');
  renderAPIProviders();
  const gcid = document.getElementById('google-oauth-client-id');
  if (gcid) gcid.value = localStorage.getItem('se_google_oauth_client_id') || '';
  updateGoogleDriveSettingsUI();
  // restore preferences
  const autosave = localStorage.getItem('se_pref_autosave') === 'true';
  const cb = document.getElementById('pref-autosave');
  if (cb) cb.checked = autosave;
  renderRecentCanvasList();
  modal.addEventListener('click', e => { if (e.target === modal) closeSettings(); }, {once:true});
}
function closeSettings() {
  document.getElementById('settings-modal')?.classList.remove('visible');
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// GOOGLE DRIVE Ã¢â‚¬â€ browser OAuth (Google Identity Services)
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const GOOGLE_DRIVE_SCOPES = [
  'openid',
  'https://www.googleapis.com/auth/drive.file',
  'https://www.googleapis.com/auth/userinfo.email',
].join(' ');

let _gisTokenClient = null;
let _gisClientIdBound = '';

function saveGoogleOAuthClientId(val) {
  const v = (val || '').trim();
  const prev = localStorage.getItem('se_google_oauth_client_id') || '';
  localStorage.setItem('se_google_oauth_client_id', v);
  if (v !== _gisClientIdBound) _gisTokenClient = null;
  if (v !== prev) notify(v ? 'Google Client ID saved' : 'Client ID cleared');
}

function loadGisScript() {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve();
      return;
    }
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client';
    s.async = true;
    s.defer = true;
    s.onload = () => resolve();
    s.onerror = () => reject(new Error('Could not load Google Sign-In'));
    document.head.appendChild(s);
  });
}

function ensureGisTokenClient() {
  const clientId = (localStorage.getItem('se_google_oauth_client_id') || '').trim();
  if (!clientId) {
    notify('Paste your OAuth Web Client ID in Settings first.');
    return null;
  }
  if (_gisTokenClient && _gisClientIdBound === clientId) return _gisTokenClient;
  _gisTokenClient = google.accounts.oauth2.initTokenClient({
    client_id: clientId,
    scope: GOOGLE_DRIVE_SCOPES,
    callback: (resp) => {
      if (resp.error) {
        notify('Google: ' + (resp.error_description || resp.error));
        return;
      }
      if (resp.access_token) {
        localStorage.setItem('se_google_drive_token', resp.access_token);
        localStorage.setItem('se_google_drive_token_exp', String(Date.now() + (Number(resp.expires_in) || 3600) * 1000));
        localStorage.removeItem('se_google_drive_email');
        notify('Signed in to Google Drive');
        updateGoogleDriveSettingsUI();
      }
    },
  });
  _gisClientIdBound = clientId;
  return _gisTokenClient;
}

function getStoredGoogleAccessToken() {
  const t = localStorage.getItem('se_google_drive_token');
  const exp = parseInt(localStorage.getItem('se_google_drive_token_exp') || '0', 10);
  if (!t || !exp || Date.now() > exp - 60000) return null;
  return t;
}

function connectGoogleDrive() {
  loadGisScript()
    .then(() => {
      const client = ensureGisTokenClient();
      if (!client) return;
      client.requestAccessToken({ prompt: 'consent' });
    })
    .catch(e => notify(String(e.message || e)));
}

function disconnectGoogleDrive() {
  const t = localStorage.getItem('se_google_drive_token');
  if (t) {
    fetch('https://oauth2.googleapis.com/revoke', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: 'token=' + encodeURIComponent(t),
    }).catch(() => {});
  }
  localStorage.removeItem('se_google_drive_token');
  localStorage.removeItem('se_google_drive_token_exp');
  localStorage.removeItem('se_google_drive_email');
  _gisTokenClient = null;
  _gisClientIdBound = '';
  updateGoogleDriveSettingsUI();
  notify('Google Drive disconnected');
}

async function updateGoogleDriveSettingsUI() {
  const el = document.getElementById('google-drive-status');
  if (!el) return;
  const cid = (localStorage.getItem('se_google_oauth_client_id') || '').trim();
  const tok = getStoredGoogleAccessToken();
  if (!cid) {
    el.textContent = 'Add an OAuth Client ID above to enable sign-in.';
    return;
  }
  if (!tok) {
    el.textContent = 'Not signed in Ã¢â‚¬â€ click Sign in with Google.';
    return;
  }
  let email = localStorage.getItem('se_google_drive_email');
  if (!email) {
    try {
      const r = await fetch('https://www.googleapis.com/oauth2/v2/userinfo', { headers: { Authorization: 'Bearer ' + tok } });
      if (r.ok) {
        const j = await r.json();
        email = j.email || j.name || 'Connected';
        localStorage.setItem('se_google_drive_email', email);
      } else {
        email = 'Connected';
      }
    } catch {
      email = 'Connected';
    }
  }
  el.textContent = 'Signed in as ' + email;
}

async function uploadStoryToGoogleDrive() {
  let tok = getStoredGoogleAccessToken();
  if (!tok) {
    notify('Sign in under Settings Ã¢â€ â€™ Google Drive first.');
    openSettings();
    return;
  }
  const text = buildExportStoryText();
  const boundary = 'se_drive_' + Date.now() + '_' + Math.random().toString(36).slice(2, 11);
  const name = 'story-export-' + new Date().toISOString().slice(0, 19).replace(/[:T]/g, '-') + '.txt';
  const meta = JSON.stringify({ name, mimeType: 'text/plain' });
  const body = `--${boundary}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${meta}\r\n--${boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n${text}\r\n--${boundary}--`;
  let r = await fetch('https://www.googleapis.com/upload/drive/v3/files?uploadType=multipart', {
    method: 'POST',
    headers: {
      Authorization: 'Bearer ' + tok,
      'Content-Type': 'multipart/related; boundary=' + boundary,
    },
    body,
  });
  if (r.status === 401) {
    localStorage.removeItem('se_google_drive_token');
    localStorage.removeItem('se_google_drive_token_exp');
    localStorage.removeItem('se_google_drive_email');
    updateGoogleDriveSettingsUI();
    notify('Session expired Ã¢â‚¬â€ open Settings and sign in again.');
    return;
  }
  if (!r.ok) {
    let msg = 'HTTP ' + r.status;
    try {
      const err = await r.json();
      msg = err.error?.message || msg;
    } catch (e) { /* ignore */ }
    notify('Drive upload failed: ' + msg);
    return;
  }
  const j = await r.json();
  notify('Uploaded to Drive: ' + (j.name || name));
}

function renderAPIProviders() {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  const list = document.getElementById('api-providers-list');
  if (!list) return;
  const M = seMotionTokens();
  const isLight = document.documentElement.dataset.theme === 'light';
  const dimBorder   = isLight ? 'rgba(0,0,0,0.09)'  : 'rgba(255,255,255,0.08)';
  const dimBg       = isLight ? 'rgba(0,0,0,0.02)'  : 'rgba(255,255,255,0.02)';
  const textPrimary = isLight ? 'rgba(0,0,0,0.75)'  : 'rgba(255,255,255,0.7)';
  const textMuted   = isLight ? 'rgba(0,0,0,0.35)'  : 'rgba(255,255,255,0.3)';
  const inputBg     = isLight ? 'rgba(0,0,0,0.04)'  : 'rgba(255,255,255,0.05)';
  const inputBorder = isLight ? 'rgba(0,0,0,0.09)'  : 'rgba(255,255,255,0.1)';
  const inputColor  = isLight ? '#111111'            : 'rgba(255,255,255,0.7)';
  const btnBg       = isLight ? 'rgba(0,0,0,0.03)'  : 'rgba(255,255,255,0.05)';
  const btnBorder   = isLight ? 'rgba(0,0,0,0.12)'  : 'rgba(255,255,255,0.12)';
  const btnColor    = isLight ? 'rgba(0,0,0,0.50)'  : 'rgba(255,255,255,0.5)';
  list.innerHTML = '';
  API_PROVIDERS.forEach(p => {
    const key = localStorage.getItem(`se_api_${p.id}`) || '';
    const isActive = p.id === activeId;
    const div = document.createElement('div');
    div.style.cssText = `margin-bottom:12px;padding:14px 16px;border-radius:8px;border:1.5px solid ${isActive ? p.color : dimBorder};background:${isActive ? `rgba(${hexToRgb(p.color)},0.06)` : dimBg};transition:border-color ${M.dShort} ${M.easeOut},background ${M.dShort} ${M.easeOut};`;
    div.innerHTML = `
      <div style="display:flex;align-items:center;gap:10px;margin-bottom:10px;">
        <input type="radio" name="active-api" value="${p.id}" ${isActive?'checked':''} onchange="setActiveAPI('${p.id}')" style="accent-color:${p.color};width:14px;height:14px;cursor:pointer;">
        <div style="flex:1;">
          <span style="font-size:12px;font-weight:600;color:${isActive ? p.color : textPrimary};">${p.name}</span>
          <span style="font-size:10px;color:${textMuted};margin-left:8px;">${p.company}</span>
        </div>
        ${isActive ? `<span style="font-size:9px;letter-spacing:0.1em;color:${p.color};border:1px solid ${p.color};padding:2px 7px;border-radius:3px;">ACTIVE</span>` : ''}
      </div>
      <div style="display:flex;gap:8px;align-items:center;">
        <input type="password" id="api-key-${p.id}" value="${key}" placeholder="${p.placeholder}" onchange="saveAPIKey('${p.id}',this.value)"
          style="flex:1;background:${inputBg};border:1px solid ${inputBorder};border-radius:4px;padding:7px 10px;font-size:11px;color:${inputColor};font-family:'DM Mono',monospace;outline:none;">
        <button type="button" onclick="testAPIKey('${p.id}')" style="padding:7px 12px;background:${btnBg};border:1px solid ${btnBorder};color:${btnColor};font-size:10px;cursor:pointer;border-radius:4px;letter-spacing:0.06em;white-space:nowrap;">TEST</button>
      </div>`;
    list.appendChild(div);
  });
}
function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16), g = parseInt(hex.slice(3,5),16), b = parseInt(hex.slice(5,7),16);
  return `${r},${g},${b}`;
}
function setActiveAPI(id) {
  localStorage.setItem('se_active_api', id);
  renderAPIProviders();
  notify(`Active API: ${API_PROVIDERS.find(p=>p.id===id)?.name}`);
}
function saveAPIKey(providerId, val) {
  localStorage.setItem(`se_api_${providerId}`, val.trim());
  notify('API key saved');
}

/** Use value from settings input if present so TEST works before blur. */
function syncAPIKeyFromInput(providerId) {
  const inp = document.getElementById('api-key-' + providerId);
  if (inp && inp.value.trim()) localStorage.setItem(`se_api_${providerId}`, inp.value.trim());
}

function getAPIKeyForTest(providerId) {
  syncAPIKeyFromInput(providerId);
  let k = (localStorage.getItem(`se_api_${providerId}`) || '').trim();
  if (providerId === 'claude' && !k) k = (localStorage.getItem('se_api_key') || API_KEY_DEFAULT || '').trim();
  return k;
}

/** One real request; throws Error with message on failure. */
async function runProviderConnectionTest(providerId, key) {
  if (!key) throw new Error('No API key');
  if (providerId === 'claude') {
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': key,
        'anthropic-version': '2023-06-01',
        'anthropic-dangerous-direct-browser-access': 'true'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 8,
        messages: [{ role: 'user', content: 'Reply with OK only.' }]
      })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'openai') {
    const r = await fetch('https://api.openai.com/v1/models', { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'gemini') {
    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Say OK.' }] }] })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'grok') {
    const r = await fetch('https://api.x.ai/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: GROK_MODEL,
        max_tokens: 8,
        messages: [{ role: 'user', content: 'Say OK.' }]
      })
    });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  if (providerId === 'mistral') {
    const r = await fetch('https://api.mistral.ai/v1/models', { headers: { Authorization: `Bearer ${key}` } });
    if (!r.ok) throw new Error(await readApiErrorBody(r));
    return;
  }
  throw new Error('Unknown provider');
}

async function readApiErrorBody(r) {
  const t = await r.text();
  try {
    const j = JSON.parse(t);
    return j?.error?.message || j?.message || j?.error?.[0]?.message || (typeof j?.error === 'string' ? j.error : null) || t.slice(0, 200);
  } catch {
    return t.slice(0, 200) || `HTTP ${r.status}`;
  }
}

async function testAPIKey(providerId) {
  const key = getAPIKeyForTest(providerId);
  if (!key) { notify('Paste your API key first'); return; }
  const label = API_PROVIDERS.find(p => p.id === providerId)?.name || providerId;
  notify(`Testing ${label}Ã¢â‚¬Â¦`);
  try {
    await runProviderConnectionTest(providerId, key);
    notify('Ã¢Å“â€œ ' + label + ' OK');
  } catch (e) {
    const msg = e?.message || String(e);
    if (e instanceof TypeError || /failed to fetch|network/i.test(msg)) {
      notify(`Ã¢Å“â€” Network/CORS Ã¢â‚¬â€ some APIs block browser calls; try Claude or open the app at ${getLocalDevUrl()} (not file://)`);
    } else {
      notify('Ã¢Å“â€” ' + msg.slice(0, 120));
    }
  }
}

async function testActiveAPI() {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  await testAPIKey(activeId);
}

async function testAllSavedAPIKeys() {
  const pre = document.getElementById('api-test-results');
  if (pre) {
    pre.classList.add('is-visible');
    pre.textContent = 'Running…';
  }
  const lines = [];
  for (const p of API_PROVIDERS) {
    const key = getAPIKeyForTest(p.id);
    if (!key) {
      lines.push(p.name + ': (no key)');
      continue;
    }
    try {
      await runProviderConnectionTest(p.id, key);
      lines.push(p.name + ': OK');
    } catch (e) {
      const msg = e?.message || String(e);
      const short = e instanceof TypeError || /failed to fetch|network/i.test(msg)
        ? 'Network/CORS'
        : msg.slice(0, 100);
      lines.push(p.name + ': Ã¢Å“â€” ' + short);
    }
  }
  if (pre) pre.textContent = lines.join('\n');
  notify('Connection check finished Ã¢â‚¬â€ see results below');
}
function saveSettingsPref(key, val) {
  localStorage.setItem(`se_pref_${key}`, val);
}

// Override callAI to use selected provider
const _origCallAI = callAI;
window.callAI = async function(system, user, maxTokens = 1000) {
  const activeId = localStorage.getItem('se_active_api') || 'claude';
  const key = (localStorage.getItem(`se_api_${activeId}`) || '').trim();

  if (activeId === 'claude') {
    if (!getApiKey()) {
      notify('Add your Claude (Anthropic) API key in Settings or the Room tab.');
      throw new Error('Missing Claude API key');
    }
    return await _origCallAI(system, user, maxTokens);
  }

  if (!key) {
    notify('Add an API key in Settings for the active provider.');
    throw new Error('Missing API key');
  }

  showProgress();
  try {
    if (activeId === 'openai') {
      const r = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: OPENAI_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from OpenAI');
      return out;
    }
    if (activeId === 'gemini') {
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(key)}`;
      const r = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${system}\n\n${user}` }] }],
          generationConfig: {
            maxOutputTokens: Math.min(8192, Math.max(256, maxTokens)),
            temperature: 0.4,
          },
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!out) throw new Error(d?.promptFeedback?.blockReason ? `Gemini blocked: ${d.promptFeedback.blockReason}` : 'Empty response from Gemini');
      return out;
    }
    if (activeId === 'grok') {
      const r = await fetch('https://api.x.ai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: GROK_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from Grok');
      return out;
    }
    if (activeId === 'mistral') {
      const r = await fetch('https://api.mistral.ai/v1/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
        body: JSON.stringify({
          model: MISTRAL_MODEL,
          max_tokens: maxTokens,
          messages: [{ role: 'system', content: system }, { role: 'user', content: user }]
        })
      });
      if (!r.ok) throw new Error(await readApiErrorBody(r));
      const d = await r.json();
      const out = d.choices?.[0]?.message?.content;
      if (!out) throw new Error('Empty response from Mistral');
      return out;
    }
    return await _origCallAI(system, user, maxTokens);
  } catch (e) {
    const msg = e?.message || String(e);
    if (msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('networkerror') || e instanceof TypeError) {
      notify('Internet issue, CORS block, or API unreachable from this browser.');
    } else {
      notify('Error: ' + msg.slice(0, 200));
    }
    throw e;
  } finally {
    hideProgress();
  }
};

/** Script Writer & NLÃ¢â€ â€™screenplay Ã¢â‚¬â€ uses same provider + keys as Settings / canvas Generate */
window.SE_callAI = window.callAI;

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// HELP MODAL
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
const SHORTCUT_LIST = [
  ['Space',        'Open command bar'],
  ['Tab',          'Node search (iris opens from grid)'],
  ['[',            'Toggle left panel'],
  [']',            'Toggle right panel'],
  ['\\',           'Toggle both panels'],
  ['D',            'Toggle Director\'s Prompt dock'],
  ['G',            'Open generate modal'],
  ['Ctrl+G',       'Group selected cards'],
  ['Ctrl+C',       'Copy selected node'],
  ['Ctrl+V',       'Paste node'],
  ['Ctrl+Z',       'Undo'],
  ['Ctrl+Y',       'Redo'],
  ['Ctrl+F',       'Frame all cards on canvas'],
  ['Del / Bksp',   'Delete selected node or group'],
  ['Enter',        'Open selected card in right panel'],
  ['Arrow keys',   'Pan canvas (Shift = faster)'],
  ['+ / -',        'Zoom in / out'],
  ['Alt+Up / Down', 'Cycle selected card'],
  ['Esc',          'Close all panels / cancel'],
  ['?',            'Open this help panel'],
  ['Scroll',       'Zoom in / out on canvas'],
  ['Drag canvas',  'Pan around'],
  ['Shift+click',  'Multi-select cards'],
  ['Shift+drag',   'Lasso multi-select'],
  ['Dbl-click card','Open full config in right panel'],
];

function openHelp() {
  const modal = document.getElementById('help-modal');
  modal.classList.add('visible');
  // Render shortcuts — theme-aware colors
  const list = document.getElementById('help-shortcuts-list');
  if (list) {
    const isLight = document.documentElement.dataset.theme === 'light';
    const rowBorder  = isLight ? 'rgba(0,0,0,0.06)'  : 'rgba(255,255,255,0.04)';
    const keyBg      = isLight ? 'rgba(0,0,0,0.05)'  : 'rgba(255,255,255,0.06)';
    const keyBorder  = isLight ? 'rgba(0,0,0,0.09)'  : 'rgba(255,255,255,0.10)';
    const keyColor   = isLight ? 'rgba(0,0,0,0.70)'  : 'rgba(255,255,255,0.65)';
    const labelColor = isLight ? 'rgba(0,0,0,0.45)'  : 'rgba(255,255,255,0.38)';
    list.innerHTML = SHORTCUT_LIST.map(([k,v]) =>
      `<div style="display:flex;justify-content:space-between;padding:7px 0;border-bottom:1px solid ${rowBorder};">
        <span style="color:${keyColor};font-family:'DM Mono',monospace;font-size:10px;background:${keyBg};padding:2px 8px;border-radius:3px;border:1px solid ${keyBorder};">${k}</span>
        <span style="color:${labelColor};font-size:11px;">${v}</span>
      </div>`
    ).join('');
  }
  modal.addEventListener('click', e => { if (e.target === modal) closeHelp(); }, {once:true});
}
function closeHelp() {
  document.getElementById('help-modal')?.classList.remove('visible');
}
function replayFTUXTour() {
  // Full 12-step guided tour — triggered from ? modal only
  startFullTour();
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// ? BUTTON Ã¢â‚¬â€ open help modal
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
document.addEventListener('keydown', e => {
  if (e.key === '?' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
    openHelp();
  }
});

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// NEW FTUX STEPS (appended after existing steps)
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX HIGHLIGHT HELPERS
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
let _ftuxHighlightEl = null;

function ftuxHighlight(el) {
  ftuxClearHighlight();
  if (!el) return;
  _ftuxHighlightEl = el;
  el.classList.add('ftux-highlight');
}
function ftuxClearHighlight() {
  if (_ftuxHighlightEl) { _ftuxHighlightEl.classList.remove('ftux-highlight'); _ftuxHighlightEl = null; }
  document.querySelectorAll('.ftux-highlight').forEach(e => e.classList.remove('ftux-highlight'));
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX CARD POSITIONING
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// positionFTUXCard replaced by positionCardAtAnchor above

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// FTUX EXTRA STEPS
// Order: left-panel Ã¢â€ â€™ right-panel Ã¢â€ â€™ output-nodes Ã¢â€ â€™ api-key Ã¢â€ â€™ help-btn Ã¢â€ â€™ directors-prompt
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬

// =============================================================
// FTUX FULL TOUR — triggered by "Replay Guided Tour" in ? modal
// Contains the original 5-step interactive demo + 6 extra steps
// =============================================================

const FTUX_FULL_STEPS = [
  // Step 0: Canvas pan/zoom
  {
    title: "This is your canvas",
    body: "Pan by dragging. Zoom with scroll wheel. Explore the canvas.",
    action: "DRAG OR SCROLL TO CONTINUE — OR TAP NEXT",
    ring: () => {
      const w = document.getElementById('canvas-wrapper');
      if (!w) return null;
      const r = w.getBoundingClientRect();
      return { x: r.left + 4, y: r.top + 4, w: r.width - 8, h: r.height - 8 };
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      window._ftuxPanZoomWatcher = true;
    }
  },
  // Step 1: Place a character
  {
    title: "Meet your first piece — a Character",
    body: "Cards hold story elements. Click Character in the left panel to place one.",
    action: "CLICK 'CHARACTER' IN THE LEFT PANEL — OR TAP NEXT",
    ring: () => {
      const item = [...document.querySelectorAll('.lib-item')].find(el => el.dataset.type === 'person');
      if (item) { const r = item.getBoundingClientRect(); return { x:r.left-4, y:r.top-4, w:r.width+8, h:r.height+8 }; }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      const panel = document.getElementById('left-panel');
      S.leftVisible = true; panel.classList.add('open'); updateGridClass();
      setTimeout(() => ftuxUpdateRing(1), 450);
      const existing = Object.keys(S.nodes).find(id => S.nodes[id].type === 'person');
      if (existing) {
        ftuxDemoNodeA = existing;
        setTimeout(() => showFTUXFullStep(2), 1500);
      } else {
        ftuxWaitForNode('person', (id) => {
          ftuxDemoNodeA = id;
          setTimeout(() => ftuxAutoTypeDesc(ftuxDemoNodeA, "Arjun, 38. Hasn't spoken to his brother in 7 years. Tonight, that changes."), 200);
          setTimeout(() => showFTUXFullStep(2), 3500);
        });
      }
    }
  },
  // Step 2: Place a location
  {
    title: "Now add a Location",
    body: "Every story needs a place. Add a Location card from the left panel.",
    action: "CLICK 'LOCATION' IN THE LEFT PANEL — OR TAP NEXT",
    ring: () => {
      const item = [...document.querySelectorAll('.lib-item')].find(el => el.dataset.type === 'location');
      if (item) { const r = item.getBoundingClientRect(); return { x:r.left-4, y:r.top-4, w:r.width+8, h:r.height+8 }; }
      return null;
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      const observer = new MutationObserver(() => ftuxUpdateRing(2));
      observer.observe(document.getElementById('canvas'), { childList: true, subtree: true });
      window._ftuxTabSearchWatcher = observer;
      const existingLoc = Object.keys(S.nodes).find(id => S.nodes[id].type === 'location');
      if (existingLoc && !ftuxDemoNodeB) {
        ftuxDemoNodeB = existingLoc;
        setTimeout(() => showFTUXFullStep(3), 1500);
      } else {
        ftuxWaitForNode('location', (id) => {
          ftuxDemoNodeB = id;
          setTimeout(() => ftuxAutoTypeDesc(ftuxDemoNodeB, "A crumbling apartment building in Mumbai. 1993. The monsoon hasn't stopped for three days."), 200);
          setTimeout(() => showFTUXFullStep(3), 3500);
        });
      }
    }
  },
  // Step 3: Wire them
  {
    title: "Connect them with a wire",
    body: "Drag from the port dot on one card to another. Wires show relationships.",
    action: "DRAG A PORT TO CONNECT — OR TAP NEXT",
    ring: () => null,
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      setTimeout(() => ftuxPointAtPort(), 400);
      window._ftuxWireWatcher = () => {
        hideFTUXArrow();
        setTimeout(() => showFTUXFullStep(4), 500);
      };
      ftuxWaitForWire(() => {
        hideFTUXArrow();
        setTimeout(() => showFTUXFullStep(4), 700);
      });
    }
  },
  // Step 4: Double-click to edit
  {
    title: "Double-click to edit",
    body: "Double-click any card to open it in the right panel and fill in details.",
    action: "DOUBLE-CLICK A CARD — OR TAP NEXT",
    ring: () => {
      const n = ftuxDemoNodeA ? document.getElementById(ftuxDemoNodeA) : document.querySelector('.node-card');
      if (!n) return null;
      const r = n.getBoundingClientRect();
      return { x:r.left-4, y:r.top-4, w:r.width+8, h:r.height+8 };
    },
    onEnter: () => {
      document.getElementById('ftux-tip-next').style.display = '';
      ftuxWaitForDblClick(() => {
        const rp = document.getElementById('right-panel');
        if (rp) { const r = rp.getBoundingClientRect(); ftuxSetRing(r.left-4, r.top-4, r.width+8, r.height+8); }
        setTimeout(() => { document.getElementById('ftux-tip-next').style.display = ''; }, 1500);
      });
    }
  },
  // Step 5: Card Library
  {
    title: "[ Card Library",
    body: "Click [ to browse cards. Single-click to add. Drag to place.",
    action: "EXPLORE THE LIBRARY — OR TAP NEXT",
    ring: () => null,
    _anchor: () => { const el = document.getElementById('left-panel'); return el && S.leftVisible ? el.getBoundingClientRect() : null; },
    _position: 'right',
    _openPanel: 'left',
    _closePanel: 'right',
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      S.leftVisible = true;
      document.getElementById('left-panel')?.classList.add('open');
      updateGridClass();
      setTimeout(() => ftuxHighlight(document.getElementById('left-panel')), 450);
    }
  },
  // Step 6: Right panel
  {
    title: "] Config · Script · Room",
    body: "Double-click any card to edit it here. Room sets your story seed.",
    action: "OPEN ] WHEN READY — OR TAP NEXT",
    ring: () => null,
    _anchor: () => { const el = document.getElementById('right-panel'); return el && S.rightVisible ? el.getBoundingClientRect() : null; },
    _position: 'left',
    _openPanel: 'right',
    _closePanel: 'left',
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      S.rightVisible = true;
      document.getElementById('right-panel')?.classList.add('open');
      updateGridClass();
      setTimeout(() => ftuxHighlight(document.getElementById('right-panel')), 450);
    }
  },
  // Step 7: Story Preview node
  {
    title: "Story Preview node",
    body: "Scroll down in the library to Beat. Place a Preview node at the end of your chain, configure it, hit Generate.",
    action: "FIND PREVIEW IN THE LIBRARY — OR TAP NEXT",
    ring: () => null,
    _anchor: () => { const el = document.getElementById('left-panel'); return el && S.leftVisible ? el.getBoundingClientRect() : null; },
    _position: 'right',
    _openPanel: 'left',
    _closePanel: 'right',
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      S.leftVisible = true;
      document.getElementById('left-panel')?.classList.add('open');
      updateGridClass();
      setTimeout(() => {
        const items = document.querySelectorAll('.lib-item');
        let previewItem = null;
        items.forEach(el => { if (el.textContent.trim().toLowerCase().includes('preview')) previewItem = el; });
        if (previewItem) {
          previewItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setTimeout(() => ftuxHighlight(previewItem), 400);
        } else {
          const panel = document.getElementById('left-panel');
          if (panel) panel.scrollTop = panel.scrollHeight;
          ftuxHighlight(document.getElementById('left-panel'));
        }
      }, 500);
    }
  },
  // Step 8: API Key
  {
    title: "API Key",
    body: "Click the settings icon above to add your Claude, GPT, Gemini, Grok or Mistral key.",
    action: "ADD A KEY IN SETTINGS — OR TAP NEXT",
    ring: () => null,
    _anchor: () => {
      const found = document.querySelector('.spine-btn[title*="Settings"]') || document.querySelector('.spine-btn[title*="preferences"]');
      return found ? found.getBoundingClientRect() : null;
    },
    _position: 'below',
    _closePanel: 'both',
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      const found = document.querySelector('.spine-btn[title*="Settings"]') || document.querySelector('.spine-btn[title*="preferences"]');
      ftuxHighlight(found);
    }
  },
  // Step 9: Help button
  {
    title: "? Help is always here",
    body: "Tap ? for shortcuts and to replay this tour anytime.",
    action: "OPEN HELP ANYTIME — OR TAP NEXT",
    ring: () => null,
    _anchor: () => { const el = document.getElementById('help-btn'); if (el) { el.style.opacity='1'; el.style.pointerEvents='all'; } return el ? el.getBoundingClientRect() : null; },
    _position: 'above',
    _closePanel: 'both',
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      const el = document.getElementById('help-btn');
      if (el) { el.style.opacity = '1'; el.style.pointerEvents = 'all'; }
      ftuxHighlight(el);
    }
  },
  // Step 10: Director's Prompt
  {
    title: "Director's Prompt",
    body: "Type a story idea here. It builds all your cards automatically.",
    action: "TRY THE PROMPT DOCK — OR TAP NEXT",
    ring: () => null,
    _anchor: () => { const el = document.getElementById('prompt-dock'); return el ? el.getBoundingClientRect() : null; },
    _position: 'above',
    _closePanel: 'both',
    _openDock: true,
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      if (!S.dockOpen) toggleDock();
      setTimeout(() => ftuxHighlight(document.getElementById('prompt-dock')), 380);
    }
  },
  // Step 11: Generate
  {
    title: "Generate your story",
    body: "Click Generate to write a scene from your cards.",
    action: "CLICK GENERATE TO WRITE THE SCENE — OR TAP NEXT",
    ring: () => {
      const btn = [...document.querySelectorAll('.spine-btn')].pop();
      if (btn) { const r = btn.getBoundingClientRect(); return { x:r.left-8, y:r.top-8, w:r.width+16, h:r.height+16 }; }
      return null;
    },
    onEnter: () => {
      ftuxClearHighlight();
      document.getElementById('ftux-tip-next').style.display = '';
      collapsePanel('right');
      window._ftuxInterceptGenerate = true;
      ftuxWaitForGenerate(() => {
        setTimeout(() => {
          ftuxShowFixedOutput();
          ftuxWaitForModalClose(() => {
            window._ftuxInterceptGenerate = false;
            setTimeout(() => ftuxFullNext(), 400);
          });
        }, 200);
      });
    }
  },
  // Step 12: You're ready
  {
    title: "You're ready to write",
    body: "That's the full tour. Your canvas is yours now. Go build something extraordinary.",
    action: "",
    ring: () => null,
    onEnter: () => {
      ftuxClearHighlight();
      const btn = document.getElementById('ftux-tip-next');
      btn.textContent = 'START WRITING';
      btn.style.display = '';
    }
  }
];

// Full tour state (separate from mini tour)
let ftuxFullStep = 0;

function startFullTour() {
  window._ftuxTourSkipped = false;
  ftuxFullStep = 0;
  window._ftuxPanZoomFired = false;
  ftuxDemoNodeA = null; ftuxDemoNodeB = null;
  document.getElementById('ftux-tooltip')?.classList.add('active');
  const tipBox = document.getElementById('ftux-tip-box');
  if (tipBox) tipBox.style.display = 'block';
  showFTUXFullStep(0);
}

function showFTUXFullStep(idx) {
  ftuxFullStep = idx;
  const step = FTUX_FULL_STEPS[idx];
  if (!step) { endFTUXFull(); return; }
  hideFTUXArrow();
  ftuxClearHighlight();

  document.getElementById('ftux-tip-step').textContent = `${idx} / ${FTUX_FULL_STEPS.length - 1}`;
  document.getElementById('ftux-tip-title').textContent = step.title;
  document.getElementById('ftux-tip-body').textContent = step.body;

  const actionEl = document.getElementById('ftux-tip-action');
  if (actionEl) actionEl.textContent = step.action || '';

  document.getElementById('ftux-tip-dots').innerHTML =
    FTUX_FULL_STEPS.slice(1).map((_,i) => `<div class="ftux-dot ${i===idx-1?'active':''}"></div>`).join('');

  const nextBtn = document.getElementById('ftux-tip-next');
  nextBtn.textContent = idx === FTUX_FULL_STEPS.length - 1 ? 'START WRITING' : 'NEXT';
  nextBtn.onclick = ftuxFullNext;

  const backBtn = document.getElementById('ftux-tip-back');
  if (backBtn) {
    backBtn.style.display = idx > 1 ? '' : 'none';
    backBtn.onclick = ftuxFullBack;
  }

  const skipBtn = document.getElementById('ftux-tip-skip');
  if (skipBtn) skipBtn.onclick = ftuxFullSkipAll;

  // Position tip box
  const tipBox = document.getElementById('ftux-tip-box');
  if (tipBox) {
    tipBox.style.display = 'block';
    if (step._anchor) {
      const anchor = step._anchor();
      if (anchor) {
        positionCardAtAnchor(tipBox, anchor, step._position || 'right');
      } else {
        tipBox.style.top = '50%'; tipBox.style.left = '50%';
        tipBox.style.transform = 'translate(-50%,-50%)';
        tipBox.style.right = ''; tipBox.style.bottom = '';
      }
    } else {
      // Use ring-based positioning
      const ringDelay = step.ring && step.ring() ? 0 : 100;
      setTimeout(() => {
        const r = step.ring ? step.ring() : null;
        if (r) {
          ftuxSetRing(r.x, r.y, r.w, r.h);
          positionCardAtAnchor(tipBox, { left: r.x, top: r.y, width: r.w, height: r.h, right: r.x+r.w, bottom: r.y+r.h }, 'right');
        } else {
          tipBox.style.top = ''; tipBox.style.left = '';
          tipBox.style.right = '24px'; tipBox.style.bottom = '80px';
          tipBox.style.transform = '';
        }
      }, ringDelay);
    }
  }

  // Handle panel open/close
  if (step._openPanel === 'left') { S.leftVisible = true; document.getElementById('left-panel')?.classList.add('open'); updateGridClass(); }
  if (step._openPanel === 'right') { S.rightVisible = true; document.getElementById('right-panel')?.classList.add('open'); updateGridClass(); }
  if (step._closePanel === 'both') { collapsePanel('left'); collapsePanel('right'); }
  if (step._closePanel === 'left') collapsePanel('left');
  if (step._closePanel === 'right') collapsePanel('right');
  if (step._openDock && !S.dockOpen) toggleDock();
  if (step._closeDock && S.dockOpen) toggleDock();

  step.onEnter?.();

  // Update ring for steps with ring fn
  if (step.ring) {
    setTimeout(() => {
      const r = step.ring();
      if (r) ftuxSetRing(r.x, r.y, r.w, r.h);
      else ftuxHideRing();
    }, 200);
  }
}

function ftuxFullNext() {
  ftuxClearWatchersForManualNav();
  ftuxFullStep++;
  if (ftuxFullStep >= FTUX_FULL_STEPS.length) { endFTUXFull(); return; }
  showFTUXFullStep(ftuxFullStep);
}

function ftuxFullBack() {
  if (ftuxFullStep <= 1) return;
  ftuxClearWatchersForManualNav();
  ftuxFullStep--;
  showFTUXFullStep(ftuxFullStep);
}

function ftuxFullSkipAll() {
  window._ftuxTourSkipped = true;
  ftuxClearHighlight();
  ftuxClearWatchersForManualNav();
  window._ftuxInterceptGenerate = false;
  document.getElementById('ftux-tooltip')?.classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
}

function endFTUXFull() {
  ftuxClearHighlight();
  document.getElementById('ftux-tooltip')?.classList.remove('active');
  document.getElementById('ftux-tip-box').style.display = 'none';
  ftuxHideRing(); hideFTUXArrow();
  const ready = document.getElementById('ftux-ready');
  if (ready) {
    ready.classList.add('visible');
    setTimeout(() => ready.classList.remove('visible'), 3000);
  }
}

function initFTUX() {
  _initApiKeyGate();
}

function _initApiKeyGate() {
  const gate = document.getElementById('api-key-gate');
  if (!gate) { startFTUXIntro(); return; }
  const activeId = getActiveProviderId();
  const providerMeta = (API_PROVIDERS || []).find((p) => p.id === activeId);

  // Already have a key — skip gate
  if (hasActiveProviderKey()) {
    gate.style.display = 'none';
    startFTUXIntro();
    return;
  }

  // Show gate with entrance animation
  gate.style.display = 'flex';
  requestAnimationFrame(() => requestAnimationFrame(() => gate.classList.add('visible')));

  const input  = document.getElementById('akg-input');
  const errEl  = document.getElementById('akg-error');
  const submit = document.getElementById('akg-submit');
  const skip   = document.getElementById('akg-skip');
  if (input) {
    input.placeholder = providerMeta?.placeholder || 'API key...';
    input.value = (localStorage.getItem(`se_api_${activeId}`) || '').trim();
  }

  function _dismissGate() {
    gate.classList.add('exiting');
    setTimeout(() => { gate.style.display = 'none'; gate.classList.remove('visible','exiting'); }, 500);
  }

  function _startWithKey(key) {
    const k = (key || '').trim();
    if (k) {
      localStorage.setItem(`se_api_${activeId}`, k);
      // Keep legacy Room-tab compatibility when active provider is Claude.
      if (activeId === 'claude') {
        localStorage.setItem('se_api_claude', k);
        localStorage.setItem('se_api_key', k);
      }
    }
    _dismissGate();
    setTimeout(() => startFTUXIntro(), 180);
  }

  submit.addEventListener('click', () => {
    const key = (input.value || '').trim();
    if (!key) { errEl.textContent = 'Please paste your API key first.'; return; }
    errEl.textContent = '';
    _startWithKey(key);
  });

  input.addEventListener('keydown', e => { if (e.key === 'Enter') submit.click(); });
  input.addEventListener('input', () => { errEl.textContent = ''; });

  skip.addEventListener('click', () => _startWithKey(''));
}

function replayFTUX() {
  window._ftuxTourSkipped = false;
  clearFtuxTimers(); cancelAnimationFrame(ftuxBgRaf);
  window._ftuxNodeWatcher = null; window._ftuxWireWatcher = null;
  window._ftuxDblClickWatcher = null; window._ftuxGenerateWatcher = null;
  window._ftuxModalCloseWatcher = null; window._ftuxPanZoomWatcher = false;
  window._ftuxInterceptGenerate = false;
  ftuxDemoNodeA = null; ftuxDemoNodeB = null;
  ftuxStep = 0; window._ftuxPanZoomFired = false;
  document.getElementById('ftux-tooltip').classList.remove('active');
  document.getElementById('ftux-ready')?.classList.remove('visible');
  ftuxHideRing(); hideFTUXArrow();
  const wrap = document.getElementById('ftux-sentence');
  if (wrap) wrap.innerHTML = '';
  startFTUXIntro();
}

let ftuxIntroTimers = [];
/** Cleared whenever revealCanvas re-enters so stacked intro→onboarding timeouts cannot cancel each other. */
let _revealFromIntroTimer = null;
function ftuxTimer(fn, ms) { const t = setTimeout(fn, ms); ftuxIntroTimers.push(t); return t; }
function clearFtuxTimers() { ftuxIntroTimers.forEach(clearTimeout); ftuxIntroTimers = []; }

function skipFTUXIntro() {
  // Skip text animation only Ã¢â‚¬â€ FTUX demo tour still runs after
  clearFtuxTimers();
  cancelAnimationFrame(ftuxBgRaf);
  cancelAnimationFrame(ftuxBloomRaf);
  ftuxSentenceState = null;
  document.getElementById('ftux-skip').classList.remove('visible');
  document.getElementById('intro-bottom-bar')?.classList.remove('visible');
  revealCanvas(); // revealCanvas always starts FTUX demo
}

function revealCanvas() {
  const intro = document.getElementById('ftux-intro');
  if (!intro) return;
  if (_revealFromIntroTimer) {
    clearTimeout(_revealFromIntroTimer);
    _revealFromIntroTimer = null;
  }

  if (shouldRunOnboarding()) {
    // Keep intro canvas as background, open onboarding on top of it
    intro.classList.add('exit');
    _revealFromIntroTimer = setTimeout(() => {
      _revealFromIntroTimer = null;
      intro.classList.add('hidden');
      openOnboarding();
    }, 600);
  } else {
    // Returning user â€” reveal canvas directly
    intro.classList.add('exit');
    document.getElementById('app').classList.add('visible');
    setTimeout(() => document.getElementById('bg-canvas')?.classList.add('visible'), 100);
    document.getElementById('left-trigger')?.classList.remove('intro-hidden');
    document.getElementById('right-trigger')?.classList.remove('intro-hidden');
    setTimeout(() => {
      intro.classList.add('hidden');
      ['left','right'].forEach(side => {
        const panel = document.getElementById(side+'-panel');
        if (side==='left') S.leftVisible=true; else S.rightVisible=true;
        panel?.classList.add('open');
      });
      document.getElementById('left-trigger')?.classList.add('hidden');
      document.getElementById('right-trigger')?.classList.add('hidden');
      updateGridClass();
      setTimeout(() => startFTUXDemoWithPersona(), 550);
    }, 650);
  }
}

// Called by onboarding when user is ready to enter canvas
function revealCanvasAfterOnboarding() {
  const intro = document.getElementById('ftux-intro');
  intro.classList.add('hidden');
  document.getElementById('app').classList.add('visible');
  setTimeout(() => document.getElementById('bg-canvas')?.classList.add('visible'), 100);
  document.getElementById('left-trigger')?.classList.remove('intro-hidden');
  document.getElementById('right-trigger')?.classList.remove('intro-hidden');
  // Match post–intro canvas: both panels visible so Story Cards + CONFIG aren’t hidden off-screen.
  S.leftVisible = true;
  S.rightVisible = true;
  document.getElementById('left-panel')?.classList.add('open');
  document.getElementById('right-panel')?.classList.add('open');
  document.getElementById('left-trigger')?.classList.add('hidden');
  document.getElementById('right-trigger')?.classList.add('hidden');
  updateGridClass();
}

async function startFTUXIntro() {
  document.getElementById('app').classList.remove('visible');
  // Hide edge strips during intro
  document.getElementById('left-trigger')?.classList.add('intro-hidden');
  document.getElementById('right-trigger')?.classList.add('intro-hidden');
  const intro = document.getElementById('ftux-intro');
  intro.classList.remove('exit','hidden');
  intro.style.opacity = ''; intro.style.transform = '';
  document.getElementById('ftux-skip').classList.add('visible');
  document.getElementById('intro-bottom-bar')?.classList.add('visible');
  // Set active state on intro theme buttons to match current theme
  const _curTheme = document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
  document.querySelectorAll('.intro-theme-btn').forEach(b => b.classList.toggle('active', b.dataset.theme === _curTheme));
  // Always show the picker during intro so user can change their preference
  const _pick = document.getElementById('intro-theme-pick');
  if (_pick) _pick.style.display = '';

  // Size both canvases once Ã¢â‚¬â€ resizing mid-animation causes flash
  const cvs = document.getElementById('ftux-canvas');
  cvs.width = window.innerWidth; cvs.height = window.innerHeight;
  const bloom = document.getElementById('ftux-bloom');
  if (bloom) {
    bloom.width  = window.innerWidth;
    bloom.height = window.innerHeight;
    bloom.style.width  = window.innerWidth  + 'px';
    bloom.style.height = window.innerHeight + 'px';
  }

  ftuxBgT = 0; cancelAnimationFrame(ftuxBgRaf); animateFTUXBg();
  const wrap = document.getElementById('ftux-sentence');
  if (wrap) wrap.innerHTML = '';
  await new Promise(r => { const t=setTimeout(r,650); ftuxIntroTimers.push(t); });
  for (const sentence of FTUX_SENTENCES) {
    if (document.getElementById('ftux-intro')?.classList.contains('hidden')) break;
    await new Promise(r => { const t=setTimeout(async()=>{await playFTUXSentence(sentence);r();},0); ftuxIntroTimers.push(t); });
    await new Promise(r => { const t=setTimeout(r,280); ftuxIntroTimers.push(t); });
  }
  await new Promise(r => { const t=setTimeout(r,400); ftuxIntroTimers.push(t); });
  cancelAnimationFrame(ftuxBgRaf);
  document.getElementById('ftux-skip').classList.remove('visible');
  document.getElementById('intro-bottom-bar')?.classList.remove('visible');
  revealCanvas();
}

// =============================================================
// NEW ONBOARDING FLOW v2 â€” full-screen cinematic experience
// =============================================================
const ONB_LS_KEY = 'se_onboarding_profile_v2';
// Bump completion key whenever onboarding experience is substantially redesigned.
const ONB_DONE_KEY = 'se_onboarding_completed_v7';
// Runtime-only guard: resets on page refresh.
let onbDismissedThisSession = false;

const RANDOM_SPARKS = [
  "A lighthouse keeper discovers the light has been warning ships away from something alive in the water.",
  "Two strangers keep meeting in each other's dreams but have never spoken in real life.",
  "The last librarian in a world that banned books must decide what to save.",
  "A cartographer is hired to map a city that rearranges itself every night.",
  "An astronaut returns home to find everyone she knew has aged twenty years in three months.",
  "A chef discovers that every dish she cooks reveals a memory from the person who eats it.",
  "The detective realizes the murderer is the only other person who can see the ghost.",
  "A musician finds that every song she writes predicts something that hasn't happened yet.",
];

const GENRES = [
  { word: "Fantasy",     sub: "Epic worlds, ancient magic" },
  { word: "Sci-Fi",      sub: "Future tech, distant stars" },
  { word: "Horror",      sub: "Fear, dread, the unknown" },
  { word: "Thriller",    sub: "Tension, stakes, no way out" },
  { word: "Romance",     sub: "Love, longing, connection" },
  { word: "Mystery",     sub: "Secrets, clues, revelation" },
  { word: "Literary",    sub: "Voice, depth, human truth" },
  { word: "Historical",  sub: "Another era, another world" },
  { word: "Crime",       sub: "Motive, consequence, justice" },
  { word: "Adventure",   sub: "Journey, danger, discovery" },
  { word: "Mythology",   sub: "Gods, fate, ancient power" },
  { word: "Surreal",     sub: "Logic bent, reality soft" },
];

const ONB_SEED_COPY = {
  novelist: {
    headline: "What's the story<br>in your head?",
    sub: "One sentence. Or let us spark one for you.",
    placeholder: "A detective wakes up with no memory in a city that doesn't exist on any map...",
    cta: 'Show me the magic',
  },
  screenwriter: {
    headline: "What's the scene<br>you can't stop writing?",
    sub: 'Set the scene in one line.',
    placeholder: 'An exhausted cop walks into an empty station and finds tomorrow’s case file on her desk...',
    cta: 'Open the script',
  },
  'comic-writer': {
    headline: 'What panel one<br>hook are you chasing?',
    sub: 'Give one line we can explode into a visual sequence.',
    placeholder: 'A masked courier opens a package and finds her own heartbeat inside a glass vial...',
    cta: 'Build my world',
  },
  poet: {
    headline: 'What image is<br>haunting you?',
    sub: 'One line is enough to start a voice-led world.',
    placeholder: 'The moon hangs like a cracked mirror over a field that remembers every footstep...',
    cta: 'Shape the mood',
  },
  'short-stories': {
    headline: "What's the story<br>in your head?",
    sub: "One sentence. Or let us spark one for you.",
    placeholder: 'A retired magician receives one final invitation to perform in a town erased from maps...',
    cta: 'Show me the magic',
  },
  'ad-writer': {
    headline: "What's the brief<br>in your head?",
    sub: 'One line: problem, product, or campaign spark.',
    placeholder: 'Launch a sugar-free energy drink for night-shift workers who hate fake hype.',
    cta: 'Build the brief',
  },
  fallback: {
    headline: "What's the story<br>in your head?",
    sub: 'One sentence. Or let us spark one for you.',
    placeholder: "A detective wakes up with no memory in a city that doesn't exist on any map...",
    cta: 'Show me the magic',
  },
};

function _getOnboardingCreativeCopy() {
  const types = onboardingState.creativeTypes || [];
  const priority = ['ad-writer', 'screenwriter', 'comic-writer', 'novelist', 'short-stories', 'poet'];
  const primary = priority.find(t => types.includes(t)) || types[0];
  return ONB_SEED_COPY[primary] || ONB_SEED_COPY.fallback;
}

function _applyOnbSeedCopy() {
  const step4 = document.querySelector('.onb-step[data-step="4"]');
  if (!step4) return;
  const copy = _getOnboardingCreativeCopy();
  const head = step4.querySelector('.onb-headline');
  const sub = step4.querySelector('.onb-sub');
  const seed = document.getElementById('onb-seed-input');
  const nextBtn = document.getElementById('onb-next');
  if (head) head.innerHTML = copy.headline;
  if (sub) sub.textContent = copy.sub;
  if (seed && (!seed.value || seed.placeholder === ONB_SEED_COPY.fallback.placeholder)) seed.placeholder = copy.placeholder;
  if (nextBtn && onboardingStep === 4) nextBtn.textContent = copy.cta;
}

let onboardingState = {
  name: '',
  creativeTypes: [],
  genre: null,
  seed: '',
};
let onboardingStep = 1;
const ONB_TOTAL_STEPS = 5;

// Genre carousel state
let _genreIdx = 0;
let _genreRaf = null;
let _genreT = 0;
let _genreLocked = false;

// Mouse parallax
let _onbMouseX = 0, _onbMouseY = 0;

function loadOnboardingProfile() {
  try {
    const raw = localStorage.getItem(ONB_LS_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch { return null; }
}

function shouldRunOnboarding() {
  // Product rule:
  // - onboarding should show on every refresh
  // - but if user skips/completes in current runtime, don't reopen again until next refresh
  return !onbDismissedThisSession;
}

function openOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  if (!overlay) return;
  // Full reset: cinematic / close paths can leave inline display, opacity, or stale classes
  // that keep the overlay invisible even when `.visible` is applied.
  overlay.classList.remove('exiting', 'onb-shell-dissolve', 'onb-demo-active');
  overlay.style.display = '';
  overlay.style.opacity = '';
  overlay.style.transition = '';
  const shellInner = overlay.querySelector('.onb-shell');
  if (shellInner) {
    shellInner.style.opacity = '';
    shellInner.style.transform = '';
    shellInner.style.transition = '';
  }
  overlay.querySelectorAll('.onb-orb').forEach((orb) => {
    orb.style.transform = '';
  });
  onboardingStep = 1;
  // Restart CSS fade-in (re-applying .visible alone does not retrigger animation in WebKit)
  overlay.classList.remove('visible');
  void overlay.offsetWidth;
  overlay.classList.add('visible');
  overlay.setAttribute('aria-hidden', 'false');
  _updateOnbUI();
  _wireOnbOnce();
  _startOnbParallax();
  _startGenreCarousel();
  // Focus name input after transition
  setTimeout(() => {
    const inp = document.getElementById('onb-name-input');
    if (inp) inp.focus();
  }, 600);
}

function _parseCssDurationMs(value) {
  const v = String(value || '').trim();
  if (!v) return 0;
  if (/ms$/i.test(v)) return parseFloat(v) || 0;
  if (/s$/i.test(v)) return (parseFloat(v) || 0) * 1000;
  const n = parseFloat(v);
  return Number.isFinite(n) ? n * 1000 : 0;
}

function closeOnboarding() {
  const overlay = document.getElementById('onboarding-overlay');
  if (!overlay) return;
  overlay.classList.add('exiting');
  const exitMs = _parseCssDurationMs(
    getComputedStyle(document.documentElement).getPropertyValue('--dur-onb-exit')
  ) || 500;
  const wait = Math.max(120, Math.ceil(exitMs + 80));
  setTimeout(() => {
    overlay.classList.remove('visible', 'exiting', 'onb-demo-active');
    overlay.style.display = '';
    overlay.style.opacity = '';
    overlay.style.transition = '';
    overlay.setAttribute('aria-hidden', 'true');
  }, wait);
}

function _updateOnbUI() {
  // Update dots
  document.querySelectorAll('.onb-dot').forEach(d => {
    const s = Number(d.dataset.step);
    d.classList.toggle('active', s === onboardingStep);
    d.classList.toggle('done', s < onboardingStep);
  });

  // Show/hide steps
  document.querySelectorAll('.onb-step').forEach(sec => {
    const s = Number(sec.dataset.step);
    if (s === onboardingStep) {
      sec.hidden = false;
      sec.classList.add('onb-step-enter');
      setTimeout(() => sec.classList.remove('onb-step-enter'), 600);
    } else {
      sec.hidden = true;
    }
  });

  // Footer
  const footer = document.getElementById('onb-footer');
  const backBtn = document.getElementById('onb-back');
  const nextBtn = document.getElementById('onb-next');
  const skipBtn = document.getElementById('onb-skip-all'); // lives in topbar

  // Hide footer on demo step
  if (footer) footer.hidden = (onboardingStep === 5);

  if (backBtn) {
    // Hide entirely on step 1 (nothing to go back to) — preserves slot so right cluster doesn't shift
    const hidden = onboardingStep === 1;
    backBtn.setAttribute('data-hidden', hidden ? 'true' : 'false');
    backBtn.disabled = hidden;
    backBtn.setAttribute('aria-hidden', hidden ? 'true' : 'false');
  }
  if (nextBtn) {
    nextBtn.disabled = !_isOnbStepValid(onboardingStep);
    nextBtn.textContent = onboardingStep === 4 ? _getOnboardingCreativeCopy().cta : 'Continue';
  }
  // Hide skip during demo step (footer is already hidden there, but keep defensive for safety)
  if (skipBtn) skipBtn.style.visibility = onboardingStep === 5 ? 'hidden' : '';

  // Restart carousel if on step 3
  if (onboardingStep === 3 && !_genreLocked) {
    _genreIdx = 0;
    _startGenreCarousel();
  }

  // Wire seed particles on step 4
  if (onboardingStep === 4) {
    _applyOnbSeedCopy();
    setTimeout(_initSeedParticles, 100);
  }
}

function _isOnbStepValid(step) {
  if (step === 1) return onboardingState.name.trim().length > 0;
  if (step === 2) return onboardingState.creativeTypes.length > 0;
  if (step === 3) return true; // can skip genre
  if (step === 4) return onboardingState.seed.trim().length > 0;
  return true;
}

let _onbWired = false;
function _wireOnbOnce() {
  if (_onbWired) return;
  _onbWired = true;

  // Step 1: Name input
  const nameInput = document.getElementById('onb-name-input');
  if (nameInput) {
    nameInput.addEventListener('input', e => {
      onboardingState.name = e.target.value;
      const nextBtn = document.getElementById('onb-next');
      if (nextBtn) nextBtn.disabled = !_isOnbStepValid(1);
    });
    nameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') {
        e.preventDefault();
        if (_isOnbStepValid(1)) _onbAdvance();
      }
    });
  }

  // Step 2: Tag cloud (multi-select)
  document.querySelectorAll('.onb-tag').forEach(tag => {
    tag.addEventListener('click', () => {
      tag.classList.toggle('onb-tag-selected');
      const type = tag.dataset.creative;
      if (tag.classList.contains('onb-tag-selected')) {
        if (!onboardingState.creativeTypes.includes(type)) onboardingState.creativeTypes.push(type);
      } else {
        onboardingState.creativeTypes = onboardingState.creativeTypes.filter(t => t !== type);
      }
      const nextBtn = document.getElementById('onb-next');
      if (nextBtn) nextBtn.disabled = !_isOnbStepValid(2);
      _applyOnbSeedCopy();
    });
  });

  // Step 3: Genre carousel lock
  const lockBtn = document.getElementById('onb-carousel-lock');
  if (lockBtn) {
    lockBtn.addEventListener('click', () => {
      const genre = GENRES[_genreIdx];
      onboardingState.genre = genre.word;
      _genreLocked = true;
      _stopGenreCarousel();
      // Show locked state
      const wrap = document.getElementById('onb-selected-genre-wrap');
      const val = document.getElementById('onb-selected-genre-val');
      const carouselWrap = document.querySelector('.onb-carousel-wrap');
      const actions = document.querySelector('.onb-carousel-actions');
      if (val) val.textContent = genre.word;
      if (wrap) wrap.hidden = false;
      if (carouselWrap) carouselWrap.style.opacity = '0.35';
      if (actions) actions.style.display = 'none';
      // Auto-advance after a beat
      setTimeout(() => _onbAdvance(), 900);
    });
  }

  const skipGenreBtn = document.getElementById('onb-carousel-skip-genre');
  if (skipGenreBtn) {
    skipGenreBtn.addEventListener('click', () => {
      _genreLocked = true;
      _stopGenreCarousel();
      _onbAdvance();
    });
  }

  const changeGenreBtn = document.getElementById('onb-genre-change');
  if (changeGenreBtn) {
    changeGenreBtn.addEventListener('click', () => {
      onboardingState.genre = null;
      _genreLocked = false;
      const wrap = document.getElementById('onb-selected-genre-wrap');
      const carouselWrap = document.querySelector('.onb-carousel-wrap');
      const actions = document.querySelector('.onb-carousel-actions');
      if (wrap) wrap.hidden = true;
      if (carouselWrap) carouselWrap.style.opacity = '';
      if (actions) actions.style.display = '';
      _startGenreCarousel();
    });
  }

  // Step 4: Seed input
  const seedInput = document.getElementById('onb-seed-input');
  if (seedInput) {
    seedInput.addEventListener('input', e => {
      const ta = e.target;
      onboardingState.seed = ta.value;
      const nextBtn = document.getElementById('onb-next');
      if (nextBtn) nextBtn.disabled = !_isOnbStepValid(4);
      _pulseSeedGlow(ta.value.length);
      // Fixed-height box: keep caret in view when typing at end (typewriter-style).
      try {
        if (ta.selectionEnd === ta.value.length) ta.scrollTop = ta.scrollHeight;
      } catch {}
    });
  }

  // Spark button
  const sparkBtn = document.getElementById('onb-spark-btn');
  if (sparkBtn) {
    sparkBtn.addEventListener('click', () => {
      const spark = RANDOM_SPARKS[Math.floor(Math.random() * RANDOM_SPARKS.length)];
      const inp = document.getElementById('onb-seed-input');
      if (inp) {
        sparkBtn.classList.add('is-channeling');
        sparkBtn.setAttribute('aria-busy', 'true');
        sparkBtn.disabled = true;
        inp.value = '';
        onboardingState.seed = spark;
        let i = 0;
        const finish = () => {
          sparkBtn.classList.remove('is-channeling');
          sparkBtn.removeAttribute('aria-busy');
          sparkBtn.disabled = false;
        };
        const type = () => {
          if (i <= spark.length) {
            inp.value = spark.substring(0, i);
            _pulseSeedGlow(i);
            try { inp.scrollTop = inp.scrollHeight; } catch {}
            i++;
            setTimeout(type, 18);
          } else {
            onboardingState.seed = spark;
            const nextBtn = document.getElementById('onb-next');
            if (nextBtn) nextBtn.disabled = false;
            finish();
          }
        };
        type();
      }
    });
  }

  // Navigation
  const backBtn = document.getElementById('onb-back');
  const nextBtn = document.getElementById('onb-next');
  const skipAllBtn = document.getElementById('onb-skip-all');

  if (backBtn) {
    backBtn.addEventListener('click', () => {
      if (onboardingStep > 1) {
        onboardingStep--;
        _updateOnbUI();
      }
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      if (!_isOnbStepValid(onboardingStep)) return;
      _onbAdvance();
    });
  }
  if (skipAllBtn) {
    skipAllBtn.addEventListener('click', () => {
      onbDismissedThisSession = true;
      _saveOnbProfile();
      localStorage.setItem(ONB_DONE_KEY, '1');
      closeOnboarding();
      revealCanvasAfterOnboarding();
      setTimeout(() => startMiniTour(), 800);
    });
  }

  // Demo enter button — close onboarding and run ghost world-building animation
  const demoEnterBtn = document.getElementById('onb-demo-enter');
  if (demoEnterBtn) {
    demoEnterBtn.addEventListener('click', () => {
      onbDismissedThisSession = true;
      _saveOnbProfile();
      localStorage.setItem(ONB_DONE_KEY, '1');
      closeOnboarding();
      revealCanvasAfterOnboarding();
      // Ghost animation starts after canvas is settled
      setTimeout(() => _runGhostAnimation(), 600);
    });
  }
}

function _onbAdvance() {
  if (onboardingStep < 4) {
    onboardingStep++;
    _updateOnbUI();
  } else if (onboardingStep === 4) {
    // Cinematic path: skip step 5 shimmer, go straight to full-screen transition
    onbDismissedThisSession = true;
    _saveOnbProfile();
    localStorage.setItem(ONB_DONE_KEY, '1');
    _runCinematicOnboarding();
  }
}

// ── ONBOARDING STEP 5 — AI generation with shimmer ──
async function _startOnbGeneration() {
  const seed = onboardingState.seed || RANDOM_SPARKS[0];

  const storyEl  = document.getElementById('onb-story-text');
  const headEl   = document.getElementById('onb-gen-headline');
  const shimmerEl = document.getElementById('onb-story-shimmer');
  const statusEl  = document.getElementById('onb-gen-status');
  const actionsEl = document.getElementById('onb-demo-actions');

  if (storyEl)   storyEl.textContent = seed;
  if (headEl)    headEl.textContent  = 'Building your world\u2026';
  if (shimmerEl) shimmerEl.classList.add('active');
  if (statusEl) { statusEl.textContent = 'Analyzing your story\u2026'; statusEl.classList.remove('ready'); }
  if (actionsEl) actionsEl.hidden = true;

  const systemPrompt = `You are a story analysis AI for StoryEngine. Analyze a story seed and return ONLY valid JSON — no prose, no markdown, no explanation.

JSON format:
{
  "nodes": [
    {"type":"person","cat":"character","name":"Character Name","desc":"Psychological profile in 1-2 sentences"},
    {"type":"location","cat":"world","name":"Place Name","desc":"Atmosphere and meaning in 1-2 sentences"},
    {"type":"action","cat":"scene","name":"Inciting Event","desc":"What triggers the story in 1-2 sentences"},
    {"type":"conflict","cat":"narrative","name":"Central Conflict","desc":"Core tension in 1-2 sentences"},
    {"type":"mood","cat":"scene","name":"Emotional Tone","desc":"The feeling that pervades the story"}
  ],
  "wires":[[0,2],[1,2],[2,3],[3,4]],
  "groups":[{"name":"World","nodeIndices":[0,1]}]
}

Rules:
- Use 4–7 nodes. More is richer.
- Available types: person, location, era, action, conflict, mood, emotion, director, genre, backstory, consequence, weather, time, prop, animal
- cat must match type: person/emotion/animal → "character"; location/era/weather/time → "world"; action/mood/prop/genre → "scene"; conflict/backstory/consequence → "narrative"; director → "director"
- Make names and descriptions evocative and specific — never generic
- Wires are pairs of node indices [a, b]
- Keep groups to 0–1`;

  const userPrompt = `Story seed: "${seed}"
Creative type: ${onboardingState.creativeTypes.join(', ') || 'Writer'}
Preferred genre: ${onboardingState.genre || 'Drama'}

Build a rich, specific story canvas from this seed.`;

  try {
    const hasKey = hasActiveProviderKey();
    if (!hasKey) throw new Error('no-key');

    const response = await window.callAI(systemPrompt, userPrompt, 1500);
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('No JSON in response');
    const parsed = JSON.parse(jsonMatch[0]);
    if (!parsed.nodes || !Array.isArray(parsed.nodes) || parsed.nodes.length === 0) throw new Error('Empty nodes');

    onboardingState.generatedNodes = parsed;

    const firstName = onboardingState.name ? onboardingState.name.split(' ')[0] : null;
    if (headEl)    headEl.textContent  = firstName ? `${firstName}\u2019s world is ready.` : 'Your world is ready.';
    if (shimmerEl) shimmerEl.classList.remove('active');
    if (statusEl) { statusEl.textContent = `${parsed.nodes.length} story elements generated`; statusEl.classList.add('ready'); }
    if (actionsEl) actionsEl.hidden = false;

  } catch (_err) {
    // Graceful fallback — use local heuristic nodes regardless of error type
    const fallback = _inferNodesFromSentence(seed);
    onboardingState.generatedNodes = {
      nodes: fallback.map(n => ({
        type: n.type === 'event' ? 'action' : n.type,
        cat:  n.type === 'person'   ? 'character'
            : n.type === 'location' ? 'world'
            : n.type === 'event'    ? 'scene'
            : 'narrative',
        name: n.label || 'Story Element',
        desc: n.desc  || seed.substring(0, 100),
      })),
      wires:  fallback.length > 1 ? [[0, 1]] : [],
      groups: [],
    };

    const noKey = _err && _err.message === 'no-key';
    if (headEl)    headEl.textContent = 'Your world is ready.';
    if (shimmerEl) shimmerEl.classList.remove('active');
    if (statusEl)  {
      statusEl.textContent = noKey ? 'No API key — story elements prepared locally' : 'Story elements prepared';
      statusEl.classList.add('ready');
    }
    if (actionsEl) actionsEl.hidden = false;
  }
}

// Pure async fetch — returns { nodes, wires, groups } or heuristic fallback.
// Used by _runCinematicOnboarding so the AI call runs in parallel with animation.
async function _fetchStoryNodes(seed) {
  const systemPrompt = `You are a story analysis AI for StoryEngine. Analyze a story seed and return ONLY valid JSON — no prose, no markdown, no explanation.

JSON format:
{
  "nodes": [
    {"type":"person","cat":"character","name":"Character Name","desc":"Psychological profile in 1-2 sentences"},
    {"type":"location","cat":"world","name":"Place Name","desc":"Atmosphere and meaning in 1-2 sentences"},
    {"type":"action","cat":"scene","name":"Inciting Event","desc":"What triggers the story in 1-2 sentences"},
    {"type":"conflict","cat":"narrative","name":"Central Conflict","desc":"Core tension in 1-2 sentences"},
    {"type":"mood","cat":"scene","name":"Emotional Tone","desc":"The feeling that pervades the story"}
  ],
  "wires":[[0,2],[1,2],[2,3],[3,4]],
  "groups":[{"name":"World","nodeIndices":[0,1]}]
}

Rules:
- Use 4-7 nodes. More is richer.
- Available types: person, location, era, action, conflict, mood, emotion, director, genre, backstory, consequence, weather, time, prop, animal
- cat must match type: person/emotion/animal -> "character"; location/era/weather/time -> "world"; action/mood/prop/genre -> "scene"; conflict/backstory/consequence -> "narrative"; director -> "director"
- Make names and descriptions evocative and specific - never generic
- Wires are pairs of node indices [a, b]
- Keep groups to 0-1`;

  const userPrompt = `Story seed: "${seed}"
Creative type: ${onboardingState.creativeTypes.join(', ') || 'Writer'}
Preferred genre: ${onboardingState.genre || 'Drama'}

Build a rich, specific story canvas from this seed.`;

  try {
    if (!hasActiveProviderKey()) throw new Error('no-key');
    const response = await window.callAI(systemPrompt, userPrompt, 1500);
    const jsonMatch = response.match(/\{[\s\S]*\}/);
    if (!jsonMatch) throw new Error('no-json');
    const parsed = JSON.parse(jsonMatch[0]);
    if (!parsed.nodes || !Array.isArray(parsed.nodes) || parsed.nodes.length === 0) throw new Error('empty');
    return parsed;
  } catch (_err) {
    const fallback = _inferNodesFromSentence(seed);
    return {
      nodes: fallback.map(n => ({
        type: n.type === 'event' ? 'action' : n.type,
        cat:  n.type === 'person'   ? 'character'
            : n.type === 'location' ? 'world'
            : n.type === 'event'    ? 'scene'
            : 'narrative',
        name: n.label || 'Story Element',
        desc: n.desc  || seed.substring(0, 100),
      })),
      wires:  fallback.length > 1 ? [[0, 1]] : [],
      groups: [],
    };
  }
}

function _saveOnbProfile() {
  try {
    localStorage.setItem(ONB_LS_KEY, JSON.stringify(onboardingState));
  } catch {}
  window.__SE_ONBOARDING = onboardingState;
}

// â”€â”€ GENRE CAROUSEL â”€â”€
function _startGenreCarousel() {
  _stopGenreCarousel();
  if (_genreLocked) return;
  let lastSwitch = performance.now();
  const INTERVAL = 2200;

  const wordEl = document.getElementById('onb-carousel-word');
  const subEl = document.getElementById('onb-carousel-sub');

  function tick(now) {
    if (_genreLocked) return;
    if (now - lastSwitch > INTERVAL) {
      lastSwitch = now;
      _genreIdx = (_genreIdx + 1) % GENRES.length;
      const g = GENRES[_genreIdx];
      if (wordEl) {
        wordEl.classList.add('onb-carousel-exit');
        setTimeout(() => {
          wordEl.textContent = g.word;
          wordEl.classList.remove('onb-carousel-exit');
          wordEl.classList.add('onb-carousel-enter');
          setTimeout(() => wordEl.classList.remove('onb-carousel-enter'), 500);
        }, 250);
      }
      if (subEl) {
        subEl.classList.add('onb-carousel-exit');
        setTimeout(() => {
          subEl.textContent = g.sub;
          subEl.classList.remove('onb-carousel-exit');
        }, 300);
      }
    }
    _genreRaf = requestAnimationFrame(tick);
  }
  _genreRaf = requestAnimationFrame(tick);
}

function _stopGenreCarousel() {
  if (_genreRaf) { cancelAnimationFrame(_genreRaf); _genreRaf = null; }
}

// â”€â”€ SEED PARTICLES â”€â”€
let _seedParticles = [];
let _seedRaf = null;
let _seedCanvas = null;
let _seedCtx = null;

function _initSeedParticles() {
  const container = document.getElementById('onb-seed-particles');
  if (!container) return;
  container.innerHTML = '';
  _seedCanvas = document.createElement('canvas');
  _seedCanvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;border-radius:12px;';
  container.appendChild(_seedCanvas);
  _seedCtx = _seedCanvas.getContext('2d');
  _seedParticles = [];
  _animateSeedParticles();
}

function _pulseSeedGlow(len) {
  const wrap = document.querySelector('.onb-seed-wrap');
  if (wrap) wrap.classList.toggle('onb-seed-wrap--glow', len > 0);
  // Spawn particles
  if (_seedCtx && len > 0 && Math.random() < 0.4) {
    const inp = document.getElementById('onb-seed-input');
    if (inp) {
      const r = inp.getBoundingClientRect();
      const cr = _seedCanvas.getBoundingClientRect();
      _seedParticles.push({
        x: r.left - cr.left + Math.random() * r.width,
        y: r.top - cr.top + r.height * 0.5,
        vx: (Math.random() - 0.5) * 1.5,
        vy: -Math.random() * 2 - 0.5,
        life: 1,
        size: Math.random() * 3 + 1,
        hue: 200 + Math.random() * 60,
      });
    }
  }
}

function _animateSeedParticles() {
  if (!_seedCtx || !_seedCanvas) return;
  const w = _seedCanvas.offsetWidth;
  const h = _seedCanvas.offsetHeight;
  _seedCanvas.width = w;
  _seedCanvas.height = h;
  _seedCtx.clearRect(0, 0, w, h);
  _seedParticles = _seedParticles.filter(p => p.life > 0);
  for (const p of _seedParticles) {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= 0.025;
    p.vy -= 0.02;
    _seedCtx.beginPath();
    _seedCtx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
    _seedCtx.fillStyle = `hsla(${p.hue}, 80%, 75%, ${p.life * 0.8})`;
    _seedCtx.fill();
  }
  _seedRaf = requestAnimationFrame(_animateSeedParticles);
}

// â”€â”€ PARALLAX â”€â”€
function _onbParallaxMove(e) {
  const overlay = document.getElementById('onboarding-overlay');
  if (!overlay || !overlay.classList.contains('visible')) return;
  const w = window.innerWidth || 1;
  const h = window.innerHeight || 1;
  _onbMouseX = (e.clientX / w - 0.5) * 2;
  _onbMouseY = (e.clientY / h - 0.5) * 2;
  const orbs = overlay.querySelectorAll('.onb-orb');
  orbs.forEach((orb, i) => {
    const depth = (i + 1) * 12;
    orb.style.transform = `translate(${_onbMouseX * depth}px, ${_onbMouseY * depth}px)`;
  });
}

function _startOnbParallax() {
  const overlay = document.getElementById('onboarding-overlay');
  if (!overlay) return;
  overlay.removeEventListener('mousemove', _onbParallaxMove);
  overlay.addEventListener('mousemove', _onbParallaxMove);
}

// â”€â”€ DEMO SEQUENCE â”€â”€
function _runOnbDemo() {
  const headline = document.getElementById('onb-demo-headline');
  const captionEl = document.getElementById('onb-demo-caption');
  const actionsEl = document.getElementById('onb-demo-actions');
  const overlay = document.getElementById('onboarding-overlay');

  const name = onboardingState.name ? onboardingState.name.split(' ')[0] : 'Writer';
  if (headline) headline.textContent = `Watch, ${name}.`;

  // Make overlay semi-transparent so the canvas is visible behind it
  if (overlay) overlay.classList.add('onb-demo-active');

  // Build ALL nodes immediately so they're visible behind the overlay
  const nodeIds = _buildDemoNodes(onboardingState.seed || RANDOM_SPARKS[0]);

  // After nodes are placed, run caption sequence that highlights each node
  const CAPTION_DELAY = 600; // wait for nodes to animate in
  const captions = [
    { text: "Every word you wrote is now a living element.", nodeIdx: null, delay: CAPTION_DELAY },
    { text: "This is your protagonist — the heart of the story.", nodeIdx: 0, delay: CAPTION_DELAY + 2000 },
    { text: "The world they inhabit, ready to be named.", nodeIdx: 1, delay: CAPTION_DELAY + 4000 },
    { text: "The event that sets everything in motion.", nodeIdx: 2, delay: CAPTION_DELAY + 6000 },
    { text: "Every node connects. Every connection is a story beat.", nodeIdx: null, delay: CAPTION_DELAY + 8000 },
  ];

  captions.forEach(({ text, nodeIdx, delay }) => {
    setTimeout(() => {
      if (!captionEl) return;
      captionEl.classList.remove('onb-caption-visible');

      // Highlight the referenced node
      if (nodeIdx !== null) {
        const ids = Object.keys(S.nodes);
        const targetId = ids[nodeIdx];
        if (targetId) {
          document.querySelectorAll('.node').forEach(n => n.classList.remove('onb-node-highlight'));
          const el = document.getElementById(targetId);
          if (el) {
            el.classList.add('onb-node-highlight');
            el.scrollIntoView && el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
        }
      } else {
        document.querySelectorAll('.node').forEach(n => n.classList.remove('onb-node-highlight'));
      }

      setTimeout(() => {
        captionEl.textContent = text;
        captionEl.classList.add('onb-caption-visible');
      }, 180);
    }, delay);
  });

  // Show enter button after last caption
  const lastDelay = captions[captions.length - 1].delay;
  setTimeout(() => {
    document.querySelectorAll('.node').forEach(n => n.classList.remove('onb-node-highlight'));
    if (actionsEl) actionsEl.hidden = false;
    if (captionEl) {
      captionEl.classList.remove('onb-caption-visible');
      setTimeout(() => {
        captionEl.textContent = 'Your world is ready. Step inside.';
        captionEl.classList.add('onb-caption-visible');
      }, 200);
    }
  }, lastDelay + 2200);
}

function _buildDemoNodes(sentence) {
  const nodeTypes = _inferNodesFromSentence(sentence);
  const cw = document.getElementById('canvas-wrapper');
  const cx = cw ? cw.offsetWidth / 2 : 500;
  const cy = cw ? cw.offsetHeight / 2 : 350;
  // Place nodes immediately — they're visible behind the semi-transparent overlay
  return _placeNodes(nodeTypes, cx, cy);
}

function _inferNodesFromSentence(sentence) {
  const s = sentence.toLowerCase();
  const nodes = [];

  // Heuristic: look for character-like words (capitalized nouns, pronouns)
  const words = sentence.split(/\s+/);
  const capitalWords = words.filter(w => /^[A-Z][a-z]{2,}/.test(w) && !['The','A','An','In','On','At','To','Of','And','But','Or'].includes(w));

  // Always create a protagonist
  nodes.push({ type: 'person', label: capitalWords[0] || 'Protagonist', desc: sentence.substring(0, 80) });

  // Look for location hints
  if (s.includes('city') || s.includes('town') || s.includes('village') || s.includes('world') || s.includes('island') || s.includes('house') || s.includes('ship') || s.includes('station')) {
    const locWords = ['city','town','village','world','island','house','ship','station','lighthouse','library','forest','mountain'];
    const found = locWords.find(w => s.includes(w));
    nodes.push({ type: 'location', label: found ? (found.charAt(0).toUpperCase() + found.slice(1)) : 'Setting', desc: 'The world of this story.' });
  }

  // Look for conflict/event hints
  if (s.includes('discover') || s.includes('find') || s.includes('wake') || s.includes('return') || s.includes('must') || s.includes('decide') || s.includes('realize')) {
    nodes.push({ type: 'event', label: 'Inciting Event', desc: sentence.substring(0, 100) });
  }

  // Add a second character if multiple capitalized words
  if (capitalWords.length > 1) {
    nodes.push({ type: 'person', label: capitalWords[1], desc: 'A key figure in this story.' });
  }

  return nodes.slice(0, 4);
}

function _animateSentenceDissolve(sentence, nodeTypes, cx, cy) {
  // Create a temporary overlay for the dissolve animation
  const cw = document.getElementById('canvas-wrapper');
  if (!cw) { _placeNodes(nodeTypes, cx, cy); return; }

  const overlay = document.createElement('div');
  overlay.style.cssText = `
    position:absolute;inset:0;z-index:100;pointer-events:none;
    display:flex;align-items:center;justify-content:center;
    font-family:'Syne',sans-serif;font-size:clamp(14px,2vw,22px);
    color:rgba(255,255,255,0.9);letter-spacing:0.05em;text-align:center;
    padding:20px;line-height:1.6;
  `;
  overlay.textContent = sentence;
  cw.style.position = 'relative';
  cw.appendChild(overlay);

  // Fade in sentence
  overlay.animate([{opacity:0,transform:'scale(0.95)'},{opacity:1,transform:'scale(1)'}], {duration:600, fill:'forwards'});

  // After a beat, dissolve words outward and place nodes
  setTimeout(() => {
    const words = sentence.split(/\s+/);
    overlay.innerHTML = words.map(w => `<span style="display:inline-block;margin:0 4px;transition:all 0.8s cubic-bezier(0.2,0,0.8,1)">${w}</span>`).join(' ');

    setTimeout(() => {
      const spans = overlay.querySelectorAll('span');
      spans.forEach((span, i) => {
        const angle = (i / spans.length) * Math.PI * 2;
        const dist = 80 + Math.random() * 120;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        span.style.transform = `translate(${tx}px, ${ty}px) scale(0)`;
        span.style.opacity = '0';
        span.style.transitionDelay = `${i * 40}ms`;
      });

      // Place real nodes as words dissolve
      setTimeout(() => {
        overlay.remove();
        _placeNodes(nodeTypes, cx, cy);
      }, 900);
    }, 400);
  }, 1200);
}

function _placeNodes(nodeTypes, cx, cy) {
  const angles = nodeTypes.map((_, i) => (i / nodeTypes.length) * Math.PI * 2 - Math.PI / 2);
  const radius = Math.min(cx, cy) * 0.5;
  const placedIds = [];

  nodeTypes.forEach((nodeSpec, i) => {
    setTimeout(() => {
      const angle = angles[i];
      const wx = cx + Math.cos(angle) * radius;
      const wy = cy + Math.sin(angle) * radius;

      const worldX = (wx - S.tx) / S.scale;
      const worldY = (wy - S.ty) / S.scale;

      const id = createNode(
        nodeSpec.type || 'person',
        nodeSpec.type === 'location' ? 'world' : nodeSpec.type === 'event' ? 'scene' : 'character',
        worldX, worldY,
        { name: nodeSpec.label || '', _desc: nodeSpec.desc || '' }
      );
      if (id) {
        placedIds.push(id);
      }

      // Animate node entrance
      const el = document.getElementById(id);
      if (el) {
        el.style.opacity = '0';
        el.style.transform = 'scale(0.3)';
        el.style.transition = 'opacity 0.5s ease-out, transform 0.6s cubic-bezier(0.34,1.56,0.64,1)';
        setTimeout(() => {
          el.style.opacity = '';
          el.style.transform = '';
        }, 50);
      }

      if (i === nodeTypes.length - 1) {
        setTimeout(() => {
          _wireFirstNodes();
          setTimeout(fitAllNodes, 300);
        }, 500);
      }
    }, i * 280);
  });

  return placedIds;
}

function _wireFirstNodes() {
  const ids = Object.keys(S.nodes);
  if (ids.length >= 2) {
    try { createWire(ids[0], ids[1]); } catch {}
  }
  if (ids.length >= 3) {
    try { createWire(ids[0], ids[2]); } catch {}
  }
  setTimeout(() => {
    fitAllNodes();
  }, 400);
}

// â”€â”€ MINI TOUR (3-step FTUX) â”€â”€
function startMiniTour() {
  if (window._ftuxTourSkipped) return;
  ftuxStep = 0;
  window._ftuxPanZoomFired = false;
  document.getElementById('ftux-tooltip')?.classList.add('active');
  const tipBox = document.getElementById('ftux-tip-box');
  if (tipBox) tipBox.style.display = 'block';
  showFTUXStep(0);
}

function startFTUXDemoWithPersona() {
  startMiniTour();
}

// Ã¢â€â‚¬Ã¢â€â‚¬ UNIFIED INTRO RENDERER Ã¢â‚¬â€ one loop, no flash Ã¢â€â‚¬Ã¢â€â‚¬
let ftuxBloomRaf = null; // unused but kept for compat
let ftuxSentenceState = null;
function clearBloomCanvas() { ftuxSentenceState = null; }

const FTUX_INTRO_PAD = 32;

function ftuxTokenRgbTriplet(tokenName, fallbackHex) {
  const cs = getComputedStyle(document.documentElement);
  const raw = (cs.getPropertyValue(tokenName) || "").trim();
  if (!raw) return hexToRgb(fallbackHex);
  if (raw.startsWith("#")) return hexToRgb(raw);
  const m = raw.match(/rgba?\((\d+)\s*,\s*(\d+)\s*,\s*(\d+)/i);
  if (m) return `${m[1]},${m[2]},${m[3]}`;
  return hexToRgb(fallbackHex);
}

function ftuxScaleRgbTriplet(rgbTriplet, factor) {
  const parts = String(rgbTriplet).split(",").map(v => Math.max(0, Math.min(255, Number(v.trim()) || 0)));
  const [r, g, b] = [parts[0] || 0, parts[1] || 0, parts[2] || 0];
  return `${Math.round(r * factor)},${Math.round(g * factor)},${Math.round(b * factor)}`;
}

function buildFtuxGlowLayer(mask, rgbTriplet, alpha, blurPx) {
  const tinted = document.createElement("canvas");
  tinted.width = mask.width;
  tinted.height = mask.height;
  const tctx = tinted.getContext("2d");
  tctx.drawImage(mask, 0, 0);
  tctx.globalCompositeOperation = "source-in";
  tctx.fillStyle = `rgba(${rgbTriplet},${alpha})`;
  tctx.fillRect(0, 0, tinted.width, tinted.height);
  tctx.globalCompositeOperation = "source-over";

  const blurred = document.createElement("canvas");
  blurred.width = mask.width;
  blurred.height = mask.height;
  const bctx = blurred.getContext("2d");
  bctx.filter = `blur(${blurPx}px)`;
  bctx.drawImage(tinted, 0, 0);
  bctx.filter = "none";
  return blurred;
}

function buildFtuxDirectionalTextLayer(mask, textColor, maxShiftPx) {
  const w = mask.width;
  const h = mask.height;

  const base = document.createElement("canvas");
  base.width = w;
  base.height = h;
  const bctx = base.getContext("2d");
  bctx.drawImage(mask, 0, 0);
  bctx.globalCompositeOperation = "source-in";
  bctx.fillStyle = textColor;
  bctx.fillRect(0, 0, w, h);
  bctx.globalCompositeOperation = "source-over";

  const leftSmear = document.createElement("canvas");
  leftSmear.width = w;
  leftSmear.height = h;
  const lctx = leftSmear.getContext("2d");

  const rightSmear = document.createElement("canvas");
  rightSmear.width = w;
  rightSmear.height = h;
  const rctx = rightSmear.getContext("2d");

  const steps = 12;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const shift = t * maxShiftPx;
    const a = Math.pow(1 - t, 1.25) * 0.13;
    lctx.globalAlpha = a;
    lctx.drawImage(base, -shift, 0);
    rctx.globalAlpha = a;
    rctx.drawImage(base, shift, 0);
  }
  lctx.globalAlpha = 1;
  rctx.globalAlpha = 1;

  const leftMasked = document.createElement("canvas");
  leftMasked.width = w;
  leftMasked.height = h;
  const lm = leftMasked.getContext("2d");
  lm.drawImage(leftSmear, 0, 0);
  lm.globalCompositeOperation = "destination-in";
  const lg = lm.createLinearGradient(0, 0, w, 0);
  lg.addColorStop(0, "rgba(255,255,255,1)");
  lg.addColorStop(0.35, "rgba(255,255,255,0.65)");
  lg.addColorStop(0.5, "rgba(255,255,255,0)");
  lg.addColorStop(1, "rgba(255,255,255,0)");
  lm.fillStyle = lg;
  lm.fillRect(0, 0, w, h);
  lm.globalCompositeOperation = "source-over";

  const rightMasked = document.createElement("canvas");
  rightMasked.width = w;
  rightMasked.height = h;
  const rm = rightMasked.getContext("2d");
  rm.drawImage(rightSmear, 0, 0);
  rm.globalCompositeOperation = "destination-in";
  const rg = rm.createLinearGradient(0, 0, w, 0);
  rg.addColorStop(0, "rgba(255,255,255,0)");
  rg.addColorStop(0.5, "rgba(255,255,255,0)");
  rg.addColorStop(0.65, "rgba(255,255,255,0.65)");
  rg.addColorStop(1, "rgba(255,255,255,1)");
  rm.fillStyle = rg;
  rm.fillRect(0, 0, w, h);
  rm.globalCompositeOperation = "source-over";

  const centerSharp = document.createElement("canvas");
  centerSharp.width = w;
  centerSharp.height = h;
  const cs = centerSharp.getContext("2d");
  cs.drawImage(base, 0, 0);
  cs.globalCompositeOperation = "destination-in";
  const cg = cs.createLinearGradient(0, 0, w, 0);
  cg.addColorStop(0, "rgba(255,255,255,0)");
  cg.addColorStop(0.28, "rgba(255,255,255,0.14)");
  cg.addColorStop(0.5, "rgba(255,255,255,1)");
  cg.addColorStop(0.72, "rgba(255,255,255,0.14)");
  cg.addColorStop(1, "rgba(255,255,255,0)");
  cs.fillStyle = cg;
  cs.fillRect(0, 0, w, h);
  cs.globalCompositeOperation = "source-over";

  const out = document.createElement("canvas");
  out.width = w;
  out.height = h;
  const octx = out.getContext("2d");
  octx.drawImage(leftMasked, 0, 0);
  octx.drawImage(rightMasked, 0, 0);
  octx.drawImage(centerSharp, 0, 0);
  return out;
}

function startBloomCanvas(sentence, totalInMs, holdMs, fadeMs) {
  const bloom = document.getElementById('ftux-bloom');
  if (!bloom) return;
  const W = bloom.width, H = bloom.height;
  const ctx = bloom.getContext('2d');
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W/2, cy = H/2;
  const fontSize = Math.min(52, Math.max(28, W * 0.045));
  const lineH = fontSize * 1.35;
  const fontStr = `700 ${fontSize}px 'Syne', sans-serif`;
  ctx.font = fontStr; ctx.textBaseline = 'middle';
  const maxLineW = W * 0.7, spaceW = ctx.measureText(' ').width;
  const words = sentence.split(' ');
  const lines = []; let cur = [], curW = 0;
  words.forEach(word => {
    const ww = ctx.measureText(word).width;
    if (cur.length > 0 && curW + spaceW + ww > maxLineW) { lines.push(cur); cur=[word]; curW=ww; }
    else { cur.push(word); curW += (cur.length>1?spaceW:0)+ww; }
  });
  if (cur.length) lines.push(cur);
  const totalH = lines.length * lineH, startY = cy - totalH/2 + lineH/2;
  const wordPositions = []; let gi = 0;
  lines.forEach((line,li) => {
    const lineW = line.reduce((a,w,i)=>a+ctx.measureText(w).width+(i>0?spaceW:0),0);
    let x = cx - lineW/2; const y = startY + li*lineH;
    line.forEach(word => { wordPositions.push({text:word,x,y,idx:gi++}); x+=ctx.measureText(word).width+spaceW; });
  });
  let ax0=Infinity,ax1=-Infinity;
  let minY = Infinity, maxY = -Infinity;
  wordPositions.forEach(({text,x,y})=>{
    ax0=Math.min(ax0,x); ax1=Math.max(ax1,x+ctx.measureText(text).width);
    minY = Math.min(minY, y - fontSize * 0.55);
    maxY = Math.max(maxY, y + fontSize * 0.55);
  });
  const sentW = ax1 - ax0;
  // Increase real text blur radius (glyph softness), independent from glow intensity.
  const blurPx = Math.max(9, Math.min(22, fontSize * 0.34));
  const pad = FTUX_INTRO_PAD + Math.ceil(blurPx * 1.5);
  const bx0 = ax0 - pad;
  const by0 = minY - pad;
  const offW = Math.ceil(sentW + pad * 2);
  const offH = Math.ceil(maxY - minY + pad * 2);
  const isLight = document.documentElement.dataset.theme === "light";
  const ftuxTextColor = isLight ? "#050505" : "#ffffff";
  const worldRgb = ftuxTokenRgbTriplet("--c-world", "#3b82f6");
  const narrativeRgb = ftuxTokenRgbTriplet("--c-narrative", "#a78bfa");
  const glowPrimaryRgb = isLight ? ftuxScaleRgbTriplet(worldRgb, 0.64) : worldRgb;
  const glowAccentRgb = isLight ? ftuxScaleRgbTriplet(narrativeRgb, 0.58) : narrativeRgb;
  const glowPrimaryMaskAlpha = isLight ? 0.62 : 0.98;
  const glowAccentMaskAlpha = isLight ? 0.44 : 0.72;
  const softTextRgb = isLight ? "0,0,0" : "255,255,255";
  const softTextMaskAlpha = isLight ? 0.34 : 0.28;
  const glowAccentDrawGain = isLight ? 0.24 : 0.42;
  const glowPrimaryDrawGain = isLight ? 0.34 : 0.58;
  const softDrawGain = isLight ? 0.2 : 0.42;
  const sharpDrawGain = isLight ? 0.98 : 1;

  const offMask = document.createElement("canvas");
  offMask.width = offW;
  offMask.height = offH;
  const mctx = offMask.getContext("2d");
  mctx.font = fontStr;
  mctx.textBaseline = "middle";
  mctx.fillStyle = "#ffffff";
  wordPositions.forEach(({text,x,y}) => { mctx.fillText(text, x - bx0, y - by0); });

  const offGlowPrimary = buildFtuxGlowLayer(offMask, glowPrimaryRgb, glowPrimaryMaskAlpha, blurPx * 1.35);
  const offGlowAccent = buildFtuxGlowLayer(offMask, glowAccentRgb, glowAccentMaskAlpha, blurPx * 1.95);
  const offSoft = buildFtuxGlowLayer(offMask, softTextRgb, softTextMaskAlpha, Math.max(3, blurPx * 0.52));

  const offSharp = buildFtuxDirectionalTextLayer(
    offMask,
    ftuxTextColor,
    Math.max(8, fontSize * 0.24)
  );

  ftuxSentenceState = {
    offSharp,
    offSoft,
    offGlowPrimary,
    offGlowAccent,
    bx0,
    by0,
    startT: performance.now(),
    totalIn: totalInMs,
    hold: holdMs,
    fadeOut: fadeMs,
    glowAccentDrawGain,
    glowPrimaryDrawGain,
    softDrawGain,
    sharpDrawGain,
    W,
    H,
  };
}

function animateFTUXBg() {
  /* Mesh = CSS (#ftux-intro). Keep canvas clear: overlay grain + tints lifted blacks toward gray. */
  const cvs = document.getElementById('ftux-canvas');
  if (cvs) {
    const ctx = cvs.getContext('2d');
    ctx.clearRect(0, 0, cvs.width, cvs.height);
  }

  // Ã¢â€â‚¬Ã¢â€â‚¬ Text bloom Ã¢â‚¬â€ drawn on bloom canvas inside same RAF tick Ã¢â€â‚¬Ã¢â€â‚¬
  const bloom = document.getElementById('ftux-bloom');
  if (bloom) {
    const bctx = bloom.getContext('2d');
    if (ftuxSentenceState) {
      const s = ftuxSentenceState;
      bctx.setTransform(1, 0, 0, 1, 0, 0);
      bctx.clearRect(0, 0, s.W, s.H);
      const elapsed = performance.now() - s.startT;
      let gA;
      if (elapsed < s.totalIn) gA = Math.pow(elapsed/s.totalIn, 0.5);
      else if (elapsed < s.totalIn+s.hold) gA = 1;
      else gA = 1-(elapsed-s.totalIn-s.hold)/s.fadeOut;
      gA = Math.max(0,Math.min(1,gA));
      if (gA > 0) {
        const pulse = 0.95 + 0.05 * Math.sin(elapsed / 680);
        const slowPulse = 0.96 + 0.04 * Math.sin(elapsed / 1450);

        bctx.save();
        bctx.globalAlpha = gA * s.glowAccentDrawGain * slowPulse;
        bctx.drawImage(s.offGlowAccent, s.bx0, s.by0);
        bctx.restore();

        bctx.save();
        bctx.globalAlpha = gA * s.glowPrimaryDrawGain * pulse;
        bctx.drawImage(s.offGlowPrimary, s.bx0, s.by0);
        bctx.restore();

        bctx.save();
        bctx.globalAlpha = gA * s.softDrawGain;
        bctx.drawImage(s.offSoft, s.bx0, s.by0);
        bctx.restore();

        bctx.save();
        bctx.globalAlpha = gA * s.sharpDrawGain;
        bctx.drawImage(s.offSharp, s.bx0, s.by0);
        bctx.restore();
      }
      if (elapsed > s.totalIn + s.hold + s.fadeOut + 200) ftuxSentenceState = null;
    } else {
      bctx.clearRect(0,0,bloom.width,bloom.height);
    }
  }

  ftuxBgRaf = requestAnimationFrame(animateFTUXBg);
}


function playFTUXSentence(sentence) {
  return new Promise(resolve => {
    const totalIn = 760;
    const holdDuration = Math.max(1200, Math.min(2300, 920 + sentence.length * 15));
    const fadeOut = 520;

    startBloomCanvas(sentence, totalIn, holdDuration, fadeOut);
    setTimeout(resolve, totalIn + holdDuration + fadeOut + 80);
  });
}

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// SPOTIFY Ã¢â‚¬â€ iframe embed only (no Spotify iFrame API). Parse Ã¢â€ â€™ save Ã¢â€ â€™ mount embed; login/play in widget or open.spotify.com
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
(function initGlobalSpotify() {
  const LS_SPOTIFY = 'se_spotify_url';
  const LS_SPOTIFY_LEGACY = 'se_writer_spotify_url';
  const IFRAME_ID = 'se-spotify-embed-iframe';

  function migrateLs() {
    try {
      const cur = localStorage.getItem(LS_SPOTIFY);
      const leg = localStorage.getItem(LS_SPOTIFY_LEGACY);
      if (!cur && leg) localStorage.setItem(LS_SPOTIFY, leg);
    } catch (_) {}
  }

  function getSavedRaw() {
    migrateLs();
    try {
      return localStorage.getItem(LS_SPOTIFY) || localStorage.getItem(LS_SPOTIFY_LEGACY) || '';
    } catch (_) {
      return '';
    }
  }

  function saveRaw(raw) {
    try {
      const s = String(raw || '').trim();
      if (s) {
        localStorage.setItem(LS_SPOTIFY, s);
        localStorage.setItem(LS_SPOTIFY_LEGACY, s);
      } else {
        localStorage.removeItem(LS_SPOTIFY);
        localStorage.removeItem(LS_SPOTIFY_LEGACY);
      }
    } catch (_) {}
  }

  function syncWriterSpotifyInput(text) {
    const w = document.getElementById('writer-spotify-url');
    if (w) w.value = text;
  }

  function normalizeSpotifyPaste(raw) {
    let s = String(raw ?? '').trim();
    s = s.replace(/[\u200B-\u200D\uFEFF\u00A0]/g, '');
    s = s.replace(/\r\n|\r|\n/g, ' ');
    s = s.replace(/[\t\f\v]+/g, ' ');
    s = s.replace(/\s{2,}/g, ' ');
    s = s.replace(/^[\s"'Ã¢â‚¬Å“Ã¢â‚¬ÂÃ¢â‚¬ËœÃ¢â‚¬â„¢]+|[\s"'Ã¢â‚¬Å“Ã¢â‚¬ÂÃ¢â‚¬ËœÃ¢â‚¬â„¢]+$/g, '');
    return s.trim();
  }

  function uriFromRaw(raw) {
    const s0 = normalizeSpotifyPaste(raw);
    if (!s0) return '';

    const inlineUri = s0.match(/spotify:(playlist|album|track|episode|show|artist):([a-zA-Z0-9]+)/i);
    if (inlineUri) return `spotify:${inlineUri[1].toLowerCase()}:${inlineUri[2]}`;

    let candidate = s0;
    const httpPick = s0.match(/https?:\/\/[^\s<>"']+/i);
    if (httpPick) candidate = httpPick[0];
    else {
      const bare = s0.match(/open\.spotify\.com\/[^\s<>"']+/i);
      if (bare) candidate = 'https://' + bare[0].replace(/^\/+/, '');
      else if (!/^https?:\/\//i.test(s0)) candidate = 'https://' + s0.replace(/^\/+/, '');
    }

    candidate = String(candidate).split(/[\s<>"']/)[0] || candidate;

    try {
      const u = new URL(candidate);
      const host = u.hostname.replace(/^www\./i, '').toLowerCase();
      if (host !== 'open.spotify.com') return '';
      const path = u.pathname || '';
      const matches = [...path.matchAll(/\/(playlist|album|track|episode|show|artist)\/([a-zA-Z0-9]+)/gi)];
      const m = matches.length ? matches[matches.length - 1] : null;
      if (m && m[1] && m[2]) return `spotify:${m[1].toLowerCase()}:${m[2]}`;
    } catch (_) {}
    return '';
  }

  function openSpotifyPageUrlFromUri(uri) {
    const m = String(uri || '').match(/^spotify:(playlist|album|track|episode|show|artist):([a-zA-Z0-9]+)$/i);
    if (!m) return '';
    return `https://open.spotify.com/${m[1].toLowerCase()}/${m[2]}`;
  }

  function embedHttpsFromUri(uri) {
    const m = String(uri || '').match(/^spotify:(playlist|album|track|episode|show|artist):([a-zA-Z0-9]+)$/i);
    if (!m) return '';
    return `https://open.spotify.com/embed/${m[1].toLowerCase()}/${m[2]}?utm_source=generator`;
  }

  function clearSpotifyAlbumArt() {
    const wrap = document.getElementById('dock-spotify-art-wrap');
    const img = document.getElementById('dock-spotify-art');
    if (img) {
      img.removeAttribute('src');
      img.alt = '';
    }
    if (wrap) wrap.hidden = true;
  }

  function refreshSpotifyAlbumArt(uri) {
    const pageUrl = openSpotifyPageUrlFromUri(uri);
    if (!pageUrl) {
      clearSpotifyAlbumArt();
      return;
    }
    if (window.location.protocol === 'file:') {
      clearSpotifyAlbumArt();
      return;
    }
    const wrap = document.getElementById('dock-spotify-art-wrap');
    const img = document.getElementById('dock-spotify-art');
    if (!wrap || !img) return;
    fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(pageUrl)}`)
      .then((r) => (r.ok ? r.json() : Promise.reject()))
      .then((j) => {
        if (j?.thumbnail_url) {
          img.onload = () => {
            if (typeof window.SE_spotifyLayoutDock === 'function') window.SE_spotifyLayoutDock();
          };
          img.src = j.thumbnail_url;
          img.alt = j.title || 'Spotify';
          wrap.hidden = false;
        } else clearSpotifyAlbumArt();
      })
      .catch(() => clearSpotifyAlbumArt());
  }

  window.SE_spotifyUriFromRaw = uriFromRaw;
  window.SE_spotifyEmbedHttpsFromUri = embedHttpsFromUri;

  function panelW() {
    const bar = document.getElementById('dock-spotify-bar');
    if (bar?.offsetWidth) return Math.max(160, bar.offsetWidth);
    try {
      const v = getComputedStyle(document.documentElement).getPropertyValue('--panel-w').trim();
      const n = parseInt(v, 10);
      if (Number.isFinite(n) && n > 0) return Math.min(n, typeof window !== 'undefined' ? window.innerWidth - 32 : n);
    } catch (_) {}
    return Math.min(240, typeof window !== 'undefined' ? window.innerWidth - 32 : 240);
  }

  function embedDims() {
    const w = panelW();
    return { width: w, height: 152 };
  }

  function wrapEl() {
    return document.getElementById('dock-spotify-embed-wrap');
  }

  function playBtnEl() {
    return document.getElementById('dock-spotify-play');
  }

  function connectBtnEl() {
    return document.getElementById('dock-spotify-connect');
  }

  function spotifyIframeInDock() {
    return document.getElementById(IFRAME_ID) || document.querySelector('#dock-spotify-embed-wrap iframe');
  }

  function resizeSpotifyIframe() {
    const iframe = spotifyIframeInDock();
    if (!iframe) return;
    const dim = embedDims();
    iframe.setAttribute('width', String(dim.width));
    iframe.setAttribute('height', String(dim.height));
  }

  /** Mount or refresh official Spotify embed (single code path). */
  function mountEmbed(uri) {
    const src = embedHttpsFromUri(uri);
    const wrap = wrapEl();
    if (!src || !wrap) return;

    let iframe = document.getElementById(IFRAME_ID);
    const dim = embedDims();

    if (iframe && iframe.isConnected && iframe.parentNode === wrap) {
      if (iframe.src !== src) iframe.src = src;
    } else {
      wrap.innerHTML = '';
      iframe = document.createElement('iframe');
      iframe.id = IFRAME_ID;
      iframe.src = src;
      iframe.title = 'Spotify';
      iframe.setAttribute('width', String(dim.width));
      iframe.setAttribute('height', String(dim.height));
      iframe.setAttribute('allowfullscreen', '');
      iframe.setAttribute(
        'allow',
        'autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture'
      );
      iframe.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      iframe.style.cssText = 'border:0;width:100%;max-width:100%;display:block;border-radius:4px';
      wrap.appendChild(iframe);
    }

    iframe.setAttribute('width', String(dim.width));
    iframe.setAttribute('height', String(dim.height));
    wrap.classList.remove('collapsed');
    updatePlayUi(true);
    updateConnectBtn();
  }

  function updatePlayUi(_isPaused) {
    const b = playBtnEl();
    if (!b) return;
    b.dataset.paused = '1';
    b.title = 'Show player / focus embed';
    b.setAttribute('aria-label', b.title);
    updateConnectBtn();
  }

  function updateConnectBtn() {
    const c = connectBtnEl();
    if (!c) return;
    c.dataset.mode = 'setup';
    c.removeAttribute('data-paused');
    const page = openSpotifyPageUrlFromUri(uriFromRaw(getSavedRaw()));
    if (spotifyIframeInDock() && page) {
      c.title = 'Open this music on Spotify (browser) Ã¢â‚¬â€ log in there if needed';
      c.setAttribute('aria-label', c.title);
    } else {
      c.title = 'Set up Spotify Ã¢â‚¬â€ paste a link';
      c.setAttribute('aria-label', c.title);
    }
  }

  function finishSpotifyLoad(uri, textToSave) {
    saveRaw(textToSave);
    syncWriterSpotifyInput(textToSave);
    mountEmbed(uri);
    refreshSpotifyAlbumArt(uri);

    if (window.location.protocol === 'file:' && typeof window.notify === 'function') {
      window.notify(
        `Spotify needs a real origin. Open ${getLocalDevUrl()} (npm start or serve-lan.ps1), not a file:// page.`
      );
    }
    updateConnectBtn();
    return true;
  }

  window.SE_spotifyLoadFromUrl = function (raw) {
    migrateLs();
    const trimmed = normalizeSpotifyPaste(raw);
    const uri = uriFromRaw(trimmed);
    if (uri) return finishSpotifyLoad(uri, trimmed);

    let shortUrl = trimmed;
    if (!/^https?:\/\//i.test(shortUrl)) shortUrl = 'https://' + shortUrl.replace(/^\/+/, '');
    if (/spotify\.link|spoti\.fi/i.test(shortUrl)) {
      fetch(shortUrl, { redirect: 'follow', mode: 'cors', credentials: 'omit' })
        .then((r) => {
          const finalUrl = r.url || shortUrl;
          const u = uriFromRaw(finalUrl);
          if (u) finishSpotifyLoad(u, finalUrl);
          else if (typeof window.notify === 'function')
            window.notify('Could not read that link after redirect. Paste the open.spotify.com URL from the address bar.');
        })
        .catch(() => {
          if (typeof window.notify === 'function')
            window.notify('Could not resolve short link. Open it in a browser, copy the open.spotify.com URL, paste here.');
        });
      return true;
    }

    if (typeof window.notify === 'function')
      window.notify('Could not read that Spotify link. Use Share Ã¢â€ â€™ Copy link (playlist, album, or track).');
    return false;
  };

  window.SE_spotifyClear = function () {
    saveRaw('');
    syncWriterSpotifyInput('');
    const wrap = wrapEl();
    if (wrap) wrap.innerHTML = '<div id="dock-spotify-embed-anchor"></div>';
    clearSpotifyAlbumArt();
    wrap?.classList.add('collapsed');
    updatePlayUi(true);
    updateConnectBtn();
  };

  function openSpotifySetup() {
    const m = document.getElementById('spotify-setup-modal');
    const inp = document.getElementById('spotify-setup-url');
    const w = document.getElementById('writer-spotify-url');
    if (inp) {
      inp.value = getSavedRaw() || (w?.value || '').trim() || '';
      requestAnimationFrame(() => inp.focus?.());
    }
    if (m) m.hidden = false;
  }

  function closeSpotifySetup() {
    const m = document.getElementById('spotify-setup-modal');
    if (m) m.hidden = true;
  }

  window.SE_spotifyOpenSetup = openSpotifySetup;

  function layoutDockSpotifyAndHelp() {
    const shell = document.getElementById('prompt-dock-shell');
    const helpBtn = document.getElementById('help-btn');
    if (!shell || !helpBtn) return;
    const gap = 8;
    const rect = shell.getBoundingClientRect();
    const helpBottom = window.innerHeight - rect.top + gap;
    helpBtn.style.bottom = Math.max(8, helpBottom) + 'px';
    resizeSpotifyIframe();
  }

  window.SE_spotifyLayoutDock = layoutDockSpotifyAndHelp;

  const dockShellEl = document.getElementById('prompt-dock-shell');
  if (dockShellEl && typeof ResizeObserver !== 'undefined') {
    const ro = new ResizeObserver(() => layoutDockSpotifyAndHelp());
    ro.observe(dockShellEl);
  }

  let resizeSpotifyT;
  window.addEventListener(
    'resize',
    () => {
      clearTimeout(resizeSpotifyT);
      resizeSpotifyT = setTimeout(() => layoutDockSpotifyAndHelp(), 100);
    },
    { passive: true }
  );

  function postToEmbed(cmd) {
    const iframe = spotifyIframeInDock();
    if (!iframe?.contentWindow) return;
    try {
      iframe.contentWindow.postMessage({ command: cmd }, '*');
    } catch (_) {}
    try {
      iframe.contentWindow.postMessage(JSON.stringify({ command: cmd }), '*');
    } catch (_) {}
  }

  function focusSpotifyEmbed() {
    const iframe = spotifyIframeInDock();
    if (!iframe) return false;
    try {
      document.getElementById('prompt-dock-shell')?.classList.add('expanded');
      iframe.focus({ preventScroll: false });
    } catch (_) {}
    return true;
  }

  function openSpotifyContentPage() {
    const u = openSpotifyPageUrlFromUri(uriFromRaw(getSavedRaw()));
    if (u) window.open(u, '_blank', 'noopener,noreferrer');
  }

  function bindSpotifyChrome() {
    document.getElementById('dock-spotify-play')?.addEventListener('click', () => {
      if (!focusSpotifyEmbed()) openSpotifySetup();
    });
    document.getElementById('dock-spotify-next')?.addEventListener('click', () => {
      if (focusSpotifyEmbed()) postToEmbed('next');
      else openSpotifySetup();
    });
    document.getElementById('dock-spotify-prev')?.addEventListener('click', () => {
      if (focusSpotifyEmbed()) postToEmbed('previous');
      else openSpotifySetup();
    });
    document.getElementById('dock-spotify-connect')?.addEventListener('click', () => {
      if (spotifyIframeInDock() && uriFromRaw(getSavedRaw())) {
        openSpotifyContentPage();
        return;
      }
      openSpotifySetup();
    });

    document.getElementById('spotify-setup-save')?.addEventListener('click', () => {
      const inp = document.getElementById('spotify-setup-url');
      const raw = normalizeSpotifyPaste(inp?.value || '');
      if (!raw) {
        if (typeof window.notify === 'function') window.notify('Paste a Spotify playlist or album link.');
        return;
      }
      if (window.SE_spotifyLoadFromUrl(raw)) {
        closeSpotifySetup();
        wrapEl()?.classList.remove('collapsed');
      } else if (typeof window.notify === 'function') window.notify('Could not parse that Spotify link.');
    });

    document.getElementById('spotify-setup-url')?.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter') return;
      e.preventDefault();
      document.getElementById('spotify-setup-save')?.click();
    });

    document.getElementById('spotify-setup-close')?.addEventListener('click', closeSpotifySetup);
    document.querySelector('#spotify-setup-modal .spotify-setup-backdrop')?.addEventListener('click', closeSpotifySetup);
    document.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape') return;
      const m = document.getElementById('spotify-setup-modal');
      if (m && !m.hidden) closeSpotifySetup();
    });
  }

  bindSpotifyChrome();
  layoutDockSpotifyAndHelp();

  const bootUri = uriFromRaw(getSavedRaw());
  if (bootUri) {
    mountEmbed(bootUri);
    refreshSpotifyAlbumArt(bootUri);
  }
  updateConnectBtn();
})();

// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// INIT
// Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬Ã¢â€â‚¬
// Clear stale state on fresh load
window._ftuxSkipped = false;
localStorage.removeItem('se_ftux_done'); // remove any old ftux state flags
// Migrate: clear old v1 onboarding so new v2 onboarding always runs fresh
localStorage.removeItem('se_onboarding_completed_v1');
localStorage.removeItem('se_onboarding_profile_v1');
localStorage.removeItem('se_onboarding_completed_v3');
localStorage.removeItem('se_onboarding_completed_v4');
localStorage.removeItem('se_onboarding_completed_v5');
window.__SE_RESET_ONBOARDING = () => {
  localStorage.removeItem('se_onboarding_completed_v2');
  localStorage.removeItem('se_onboarding_completed_v3');
  localStorage.removeItem('se_onboarding_completed_v4');
  localStorage.removeItem('se_onboarding_completed_v5');
  localStorage.removeItem('se_onboarding_completed_v6');
  localStorage.removeItem('se_onboarding_profile_v2');
  localStorage.removeItem('se_onboarding_force');
  location.reload();
};

function applyFigmaCapturePresetFromURL() {
  const params = new URLSearchParams(window.location.search);
  const preset = (params.get('capturePreset') || '').trim();
  if (!preset) return;

  // Stabilize visuals for deterministic captures.
  document.documentElement.classList.add('se-capture-static');
  if (!document.getElementById('se-capture-static-style')) {
    const st = document.createElement('style');
    st.id = 'se-capture-static-style';
    st.textContent = `
      .se-capture-static * {
        animation: none !important;
        transition: none !important;
        caret-color: transparent !important;
      }
    `;
    document.head.appendChild(st);
  }

  const theme = (params.get('theme') || '').trim().toLowerCase();
  if (theme === 'light' || theme === 'dark') toggleTheme(theme);

  const hideGateAndIntro = () => {
    const gate = document.getElementById('api-key-gate');
    if (gate) gate.style.display = 'none';
    const intro = document.getElementById('ftux-intro');
    if (intro) intro.classList.add('hidden');
    document.getElementById('intro-bottom-bar')?.classList.remove('visible');
    document.getElementById('ftux-skip')?.classList.remove('visible');
    document.getElementById('onboarding-overlay')?.classList.remove('exiting');
  };

  const showAppCanvas = () => {
    document.getElementById('app')?.classList.add('visible');
    document.getElementById('bg-canvas')?.classList.add('visible');
    S.leftVisible = true;
    S.rightVisible = true;
    document.getElementById('left-panel')?.classList.add('open');
    document.getElementById('right-panel')?.classList.add('open');
    document.getElementById('left-trigger')?.classList.add('hidden');
    document.getElementById('right-trigger')?.classList.add('hidden');
    updateGridClass();
  };
  const setPanels = (leftOpen, rightOpen) => {
    S.leftVisible = !!leftOpen;
    S.rightVisible = !!rightOpen;
    document.getElementById('left-panel')?.classList.toggle('open', !!leftOpen);
    document.getElementById('right-panel')?.classList.toggle('open', !!rightOpen);
    document.getElementById('left-trigger')?.classList.toggle('hidden', !!leftOpen);
    document.getElementById('right-trigger')?.classList.toggle('hidden', !!rightOpen);
    updateGridClass();
  };
  const closeOverlays = () => {
    closeSettings?.();
    closeHelp?.();
    closeGenModal?.();
    closeCmd?.();
    const ctx = document.getElementById('ctx-menu');
    if (ctx) ctx.style.display = 'none';
  };

  if (preset === 'api-gate') {
    try { localStorage.removeItem('se_api_claude'); } catch {}
    const gate = document.getElementById('api-key-gate');
    if (gate) gate.style.display = '';
    document.getElementById('app')?.classList.remove('visible');
    document.getElementById('bg-canvas')?.classList.remove('visible');
    if (typeof _initApiKeyGate === 'function') {
      _initApiKeyGate();
      // Keep capture deterministic: prefill a sample key so the primary CTA is visible.
      setTimeout(() => {
        const inp = document.getElementById('akg-input');
        if (!inp) return;
        inp.value = 'sk-ant-demo-key';
        inp.dispatchEvent(new Event('input', { bubbles: true }));
      }, 120);
    }
    return;
  }

  if (preset === 'ftux-intro') {
    try { localStorage.setItem('se_api_claude', 'sk-ant-demo-key'); } catch {}
    const gate = document.getElementById('api-key-gate');
    if (gate) gate.style.display = 'none';
    document.getElementById('app')?.classList.remove('visible');
    document.getElementById('bg-canvas')?.classList.remove('visible');
    if (typeof startFTUXIntro === 'function') {
      startFTUXIntro();
      // Keep intro visible for capture and prevent auto-jump.
      setTimeout(() => {
        clearFtuxTimers?.();
      }, 120);
    }
    return;
  }

  hideGateAndIntro();

  if (preset.startsWith('onb-step-')) {
    const n = Number((preset.match(/onb-step-(\d+)/) || [])[1] || 1);
    openOnboarding();
    onboardingStep = Math.min(5, Math.max(1, n));
    _updateOnbUI();
    if (onboardingStep === 3) {
      _genreLocked = true;
      _stopGenreCarousel();
      const genre = GENRES[Math.max(0, _genreIdx)] || GENRES[0];
      onboardingState.genre = genre?.word || null;
      const wrap = document.getElementById('onb-selected-genre-wrap');
      const val = document.getElementById('onb-selected-genre-val');
      const carouselWrap = document.querySelector('.onb-carousel-wrap');
      const actions = document.querySelector('.onb-carousel-actions');
      if (val && genre) val.textContent = genre.word;
      if (wrap) wrap.hidden = false;
      if (carouselWrap) carouselWrap.style.opacity = '0.35';
      if (actions) actions.style.display = 'none';
    }
    return;
  }

  showAppCanvas();
  closeOverlays();
  if (preset === 'app-empty') {
    setPanels(false, false);
    switchTab('config');
  } else if (preset === 'app-left') {
    setPanels(true, false);
    switchTab('config');
  } else if (preset === 'app-tab-config') {
    setPanels(false, true);
    switchTab('config');
  } else if (preset === 'app-tab-script') {
    setPanels(false, true);
    switchTab('script');
  } else if (preset === 'app-tab-room') {
    setPanels(false, true);
    switchTab('room');
  } else if (preset === 'app-settings') {
    setPanels(true, true);
    openSettings();
  } else if (preset === 'app-help') {
    setPanels(true, true);
    openHelp();
  } else if (preset === 'app-generate') {
    setPanels(true, true);
    openGenModal();
  } else if (preset === 'app-context-menu') {
    setPanels(true, false);
    let id = Object.values(S.nodes).find(n => (n.data?.name || '').trim() === '__capture_ctx_person')?.id;
    if (!id) {
      id = createNode('person', 'character', snap(48 * GRID), snap(24 * GRID), { name: '__capture_ctx_person', _desc: 'capture helper node' });
    }
    if (id) {
      S.ctxTarget = id;
      showCtx(Math.round(window.innerWidth * 0.58), Math.round(window.innerHeight * 0.45));
    }
  } else if (preset === 'app-command') {
    setPanels(true, false);
    if (!S.cmdOpen) toggleCmd();
    updateCmdResults?.('');
  } else if (preset === 'writer-view') {
    setPanels(false, false);
    let writerId = Object.values(S.nodes).find(n => n.type === 'scriptWriter')?.id;
    if (!writerId) {
      writerId = createNode('scriptWriter', 'beat', snap(46 * GRID), snap(23 * GRID), { name: 'Script Writer', writerScript: '' });
    }
    if (writerId) openScriptWriter(writerId);
  } else {
    setPanels(true, true);
    switchTab('config');
  }
}

buildLib();
initCanvas();
initPanelAutoCollapse();
initPanelResizing();
setupPanelScrollFeedback();
applyTransform();
initApiKeyInput();
initFTUX();
setTimeout(applyFigmaCapturePresetFromURL, 120);

//
// ── GHOST WORLD-BUILDING ANIMATION ──

function _showGhostBar(msg) {
  const old = document.querySelector('.ghost-build-bar');
  if (old) old.remove();
  const bar = document.createElement('div');
  bar.className = 'ghost-build-bar';
  bar.innerHTML = '<span class="ghost-dot"></span><span class="ghost-bar-text">' + msg + '</span>';
  document.body.appendChild(bar);
  requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('visible')));
  return bar;
}

function _updateGhostBar(bar, msg) {
  if (!bar || !bar.isConnected) return;
  const t = bar.querySelector('.ghost-bar-text');
  if (t) t.textContent = msg;
}

async function _ghostTypeContent(nodeId, text) {
  const ta = document.getElementById('desc_' + nodeId);
  if (!ta || !text) return;
  const chars = text.slice(0, 110);
  ta.value = '';
  for (let i = 0; i < chars.length; i++) {
    await new Promise(r => setTimeout(r, 11 + Math.random() * 9));
    ta.value += chars[i];
    if (S.nodes[nodeId] && S.nodes[nodeId].data) S.nodes[nodeId].data._desc = ta.value;
  }
}

function _showPostAnimationPopup() {
  const existing = document.querySelector('.ghost-popup-overlay');
  if (existing) existing.remove();

  const overlay = document.createElement('div');
  overlay.className = 'ghost-popup-overlay';
  overlay.innerHTML = [
    '<div class="ghost-popup">',
    '  <div class="ghost-popup-eyebrow"><span class="ghost-popup-dot-sm"></span>WORLD BUILT</div>',
    '  <h3 class="ghost-popup-title">Your story world is alive.</h3>',
    '  <p class="ghost-popup-desc">These nodes are yours to explore. Connect them, edit them, and build on this foundation. Or jump into the guided tour to learn every feature.</p>',
    '  <div class="ghost-popup-actions">',
    '    <button class="ghost-popup-btn ghost-popup-primary" id="gpop-explore">Explore my story</button>',
    '    <button class="ghost-popup-btn ghost-popup-secondary" id="gpop-tour">Show me how this works</button>',
    '    <button class="ghost-popup-btn ghost-popup-ghost" id="gpop-clear">Start fresh instead</button>',
    '  </div>',
    '</div>'
  ].join('');

  document.body.appendChild(overlay);
  requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('visible')));

  function dismiss() {
    overlay.classList.remove('visible');
    setTimeout(() => { if (overlay.isConnected) overlay.remove(); }, 400);
  }

  function _revealHelpBtn() {
    document.getElementById('help-btn')?.classList.add('ready');
  }

  document.getElementById('gpop-explore').addEventListener('click', () => {
    dismiss();
    _revealHelpBtn();
    setTimeout(() => notify('Tip: right-click the canvas or press Ctrl+Delete to clear it when you\'re ready to start fresh.'), 500);
  });

  document.getElementById('gpop-tour').addEventListener('click', () => {
    dismiss();
    _revealHelpBtn();
    setTimeout(() => startMiniTour(), 350);
  });

  document.getElementById('gpop-clear').addEventListener('click', () => {
    dismiss();
    _revealHelpBtn();
    setTimeout(() => { clearCanvas(); notify('Canvas cleared — ready to start fresh'); }, 300);
  });
}

async function _runGhostAnimation() {
  const data = onboardingState.generatedNodes;
  const seed = onboardingState.seed || RANDOM_SPARKS[0];

  let nodes, wires, groups;
  if (data && Array.isArray(data.nodes) && data.nodes.length > 0) {
    nodes  = data.nodes;
    wires  = data.wires  || [];
    groups = data.groups || [];
  } else {
    const fb = _inferNodesFromSentence(seed);
    nodes  = fb.map(n => ({
      type: n.type === 'event' ? 'action' : n.type,
      cat:  n.type === 'person' ? 'character' : n.type === 'location' ? 'world' : 'scene',
      name: n.label, desc: n.desc,
    }));
    wires  = nodes.length > 1 ? [[0, 1]] : [];
    groups = [];
  }

  const cw = document.getElementById('canvas-wrapper');
  if (!cw) { setTimeout(() => _showPostAnimationPopup(), 1000); return; }

  const bar = _showGhostBar('Building your world...');
  await new Promise(r => setTimeout(r, 400));

  // ── Grid layout in world coordinates ──
  // Use the current viewport centre in world space so nodes land in frame
  const COLS    = 3;
  const NODE_W  = 210;
  const NODE_H  = 180;
  const GAP_X   = 60;
  const GAP_Y   = 60;
  const cols    = Math.min(nodes.length, COLS);
  const rows    = Math.ceil(nodes.length / cols);
  const gridW   = cols * (NODE_W + GAP_X) - GAP_X;
  const gridH   = rows * (NODE_H + GAP_Y) - GAP_Y;
  // Derive viewport centre in world coords from live pan/scale
  const vW = cw.offsetWidth  || window.innerWidth;
  const vH = cw.offsetHeight || window.innerHeight;
  const WORLD_CX = (-S.pan.x + vW / 2) / S.scale;
  const WORLD_CY = (-S.pan.y + vH / 2) / S.scale;
  const startX   = WORLD_CX - gridW / 2;
  const startY   = WORLD_CY - gridH / 2;

  // Track which wires have been drawn (by source index pair)
  const drawnWires = new Set();

  // Helper — draw any wires whose both endpoints are now placed
  async function _drawReadyWires(currentIndex) {
    let drewAny = false;
    // AI-provided wires
    for (let wi = 0; wi < wires.length; wi++) {
      const [ai, bi] = wires[wi];
      const key = ai + '_' + bi;
      if (drawnWires.has(key)) continue;
      if (placedIds[ai] && placedIds[bi]) {
        drawnWires.add(key);
        await new Promise(r => setTimeout(r, 150));
        try { createWire(placedIds[ai], placedIds[bi]); } catch {}
        drewAny = true;
      }
    }
    // Fallback sequential chain when no wires provided
    if (wires.length === 0 && currentIndex >= 1) {
      const key = (currentIndex - 1) + '_' + currentIndex;
      if (!drawnWires.has(key) && placedIds[currentIndex - 1] && placedIds[currentIndex]) {
        drawnWires.add(key);
        await new Promise(r => setTimeout(r, 150));
        try { createWire(placedIds[currentIndex - 1], placedIds[currentIndex]); } catch {}
        drewAny = true;
      }
    }
    return drewAny;
  }

  const placedIds = [];
  for (let i = 0; i < nodes.length; i++) {
    // First node has an anticipation pause; same-row nodes follow quickly,
    // new rows get a slightly longer breath (principle #2 anticipation, #5 stagger).
    const isFirstInRow = (i % COLS) === 0;
    const delay = i === 0 ? 500 : isFirstInRow ? 420 : 300;
    await new Promise(r => setTimeout(r, delay));

    const spec   = nodes[i];
    const col    = i % COLS;
    const row    = Math.floor(i / COLS);
    const worldX = startX + col * (NODE_W + GAP_X);
    const worldY = startY + row * (NODE_H + GAP_Y);

    const id = createNode(
      spec.type || 'person',
      spec.cat  || 'character',
      worldX, worldY,
      { name: spec.name || '', _desc: '' }
    );
    if (!id) continue;
    placedIds.push(id);

    // ── Node entrance — principles #6 (slow-in/out), #10 (exaggeration/spring) ──
    // Start from a tiny scale + slight upward offset so the node "rises" into place.
    const el = document.getElementById(id);
    if (el) {
      el.style.willChange  = 'opacity, transform';
      el.style.opacity     = '0';
      el.style.transform   = 'scale(0.08) translateY(28px)';
      el.style.transition  = 'none';
      // Two rAF ticks guarantee the browser has painted the starting state
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      // Spring overshoot (exaggeration) + slow-out easing
      el.style.transition  = 'opacity 0.5s cubic-bezier(0.0,0,0.2,1), transform 0.6s cubic-bezier(0.34,1.42,0.64,1)';
      el.style.opacity     = '1';
      el.style.transform   = '';
      // Clear will-change after animation so it doesn't hog GPU memory
      setTimeout(() => { if (el.isConnected) el.style.willChange = ''; }, 700);
    }

    _updateGhostBar(bar, 'Placing ' + (spec.name || spec.type) + '\u2026');

    // Let the entrance settle before typing (principle #5 follow-through)
    await new Promise(r => setTimeout(r, 180));

    // Type content — reads naturally while the node is already visible
    if (spec.desc) {
      await _ghostTypeContent(id, spec.desc);
    }

    // Draw any wires whose endpoints are now both placed
    await _drawReadyWires(placedIds.length - 1);
  }

  // ── Groups ──
  if (groups.length > 0) {
    _updateGhostBar(bar, 'Grouping world elements...');
    await new Promise(r => setTimeout(r, 400));
    for (const grp of groups) {
      const gIds = (grp.nodeIndices || []).map(idx => placedIds[idx]).filter(Boolean);
      if (gIds.length >= 2) {
        S.selectedNodes = [...gIds];
        groupSelectedNodes();
        S.selectedNodes = [];
        await new Promise(r => setTimeout(r, 260));
      }
    }
  }

  // ── Single frame of ALL story nodes + wires after everything is placed ──
  await new Promise(r => setTimeout(r, 350));
  fitAllNodes();

  // ── Preview node — anticipation pause, then spring entrance ──────
  // (principle #2: anticipation beat before the final reveal)
  await new Promise(r => setTimeout(r, 550));
  _updateGhostBar(bar, 'Writing story preview\u2026');

  // Place preview centred below the last row of the grid
  const lastRow       = Math.floor((nodes.length - 1) / COLS);
  const previewWorldX = WORLD_CX - NODE_W / 2;
  const previewWorldY = startY + lastRow * (NODE_H + GAP_Y) + NODE_H + GAP_Y * 1.5;
  const previewId = createNode('preview', 'beat', previewWorldX, previewWorldY, { name: 'Story Preview' });

  if (previewId) {
    const pel = document.getElementById(previewId);
    if (pel) {
      pel.style.willChange = 'opacity, transform';
      pel.style.opacity    = '0';
      pel.style.transform  = 'scale(0.08) translateY(24px)';
      pel.style.transition = 'none';
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      // Slightly slower entrance so it feels like a bigger moment (principle #10 exaggeration)
      pel.style.transition = 'opacity 0.6s cubic-bezier(0.0,0,0.2,1), transform 0.75s cubic-bezier(0.34,1.35,0.64,1)';
      pel.style.opacity    = '1';
      pel.style.transform  = '';
      setTimeout(() => { if (pel.isConnected) pel.style.willChange = ''; }, 900);
    }
    await new Promise(r => setTimeout(r, 420));
    // Wire from the LAST placed node
    if (placedIds.length > 0) {
      try { createWire(placedIds[placedIds.length - 1], previewId); } catch {}
    }
    await new Promise(r => setTimeout(r, 250));
    await new Promise(r => setTimeout(r, 300));
    generatePreviewNode(previewId);
    // Frame everything — story nodes + preview — once generation starts flowing
    await new Promise(r => setTimeout(r, 600));
    fitAllNodes();
  }

  // ── Done — reveal ? button + bar fades out gracefully ───────────
  // Reveal the help button unconditionally — don't require popup interaction
  document.getElementById('help-btn')?.classList.add('ready');

  await new Promise(r => setTimeout(r, 900));
  _updateGhostBar(bar, 'Your world is ready \u2728');
  const dot = bar.querySelector('.ghost-dot');
  if (dot) { dot.style.background = 'var(--c-scene, #34D399)'; dot.style.animation = 'none'; }

  // Slow fade-out for the bar (principle #6)
  setTimeout(() => {
    bar.style.transition = 'opacity 0.6s cubic-bezier(0.4,0,1,1), transform 0.5s cubic-bezier(0.4,0,1,1)';
    bar.style.opacity    = '0';
    bar.style.transform  = 'translateX(-50%) translateY(8px)';
    setTimeout(() => { if (bar.isConnected) bar.remove(); }, 650);
  }, 2200);

  // Show popup with options instead of auto-starting FTUX
  setTimeout(() => _showPostAnimationPopup(), 2800);
}

// ─────────────────────────────────────────────────────────────────
// CINEMATIC LOADER — 4-phase animated blob canvas
// Returns a Promise that resolves once the contract phase begins
// (minimum ~3.5 s), looping the swirl if AI takes longer.
// ─────────────────────────────────────────────────────────────────
function _playCinematicLoader() {
  return new Promise(resolve => {
    const cc = document.getElementById('cinematic-canvas');
    if (!cc) { setTimeout(resolve, 3500); return; }

    cc.width  = window.innerWidth;
    cc.height = window.innerHeight;
    cc.style.opacity = '0';
    cc.style.display = 'block';

    const ctx = cc.getContext('2d');
    const W = cc.width, H = cc.height;
    const CX = W / 2, CY = H / 2;

    // Colour stops from existing CSS vars (read from computed style)
    const cs = getComputedStyle(document.documentElement);
    const COL = {
      amber:  cs.getPropertyValue('--amber').trim()    || '#F59E0B',
      purple: cs.getPropertyValue('--c-narrative').trim() || '#A78BFA',
      blue:   cs.getPropertyValue('--c-world').trim()  || '#3B82F6',
      green:  cs.getPropertyValue('--c-scene').trim()  || '#34D399',
    };

    // Phase timing (ms)
    const T_FADE_IN   = 400;
    const T_EXPAND    = 800;
    const T_SWIRL     = 1800;   // min — loops if needed
    const T_CONTRACT  = 500;
    const MIN_TOTAL   = T_FADE_IN + T_EXPAND + T_SWIRL + T_CONTRACT;

    // Blob descriptors  [color, start-orbit-radius, start-angle, orbit-speed]
    const blobs = [
      { col: COL.amber,  r: 0, a: Math.PI * 0.25,  spd: 0.5,  base: Math.max(W,H)*0.62 },
      { col: COL.purple, r: 0, a: Math.PI * 1.0,   spd: -0.4, base: Math.max(W,H)*0.58 },
      { col: COL.blue,   r: 0, a: Math.PI * 1.6,   spd: 0.35, base: Math.max(W,H)*0.65 },
      { col: COL.green,  r: 0, a: Math.PI * 0.7,   spd: -0.45,base: Math.max(W,H)*0.55 },
    ];

    const BLOB_RADIUS = Math.max(W, H) * 0.38;

    let raf;
    let startTime = null;
    let phase = 'fade-in';  // fade-in | expand | swirl | contract
    let swirlStart = 0;
    let swirlMs = 0;
    let resolved = false;

    function _resolve() {
      if (!resolved) { resolved = true; resolve(); }
    }

    function draw(ts) {
      if (!startTime) startTime = ts;
      const elapsed = ts - startTime;
      ctx.clearRect(0, 0, W, H);

      // Overall canvas opacity during fade-in
      if (phase === 'fade-in') {
        const p = Math.min(elapsed / T_FADE_IN, 1);
        cc.style.opacity = String(p);
        if (p >= 1) { phase = 'expand'; startTime = ts; }
      }

      if (phase === 'expand') {
        const p = Math.min(elapsed / T_EXPAND, 1);
        const ease = 1 - Math.pow(1 - p, 3);
        blobs.forEach(b => { b.r = b.base * ease; });
        if (p >= 1) { phase = 'swirl'; swirlStart = ts; startTime = ts; }
      }

      if (phase === 'swirl') {
        swirlMs = ts - swirlStart;
        blobs.forEach(b => {
          b.a += b.spd * 0.008;
          b.r  = b.base + Math.sin(ts * 0.0008 + b.a) * b.base * 0.12;
        });
        if (swirlMs >= T_SWIRL) { _resolve(); phase = 'contract'; startTime = ts; }
      }

      if (phase === 'contract') {
        const p = Math.min(elapsed / T_CONTRACT, 1);
        const ease = Math.pow(p, 2);
        blobs.forEach(b => {
          b.r = b.base * (1 - ease * 0.85);
          b.a += b.spd * 0.005;
        });
        if (p >= 1) { cancelAnimationFrame(raf); cc.style.opacity = '0'; return; }
      }

      // Fill background — respect active theme
      const isLight = document.documentElement.dataset.theme === 'light';
      ctx.fillStyle = isLight ? 'rgba(242,240,235,0.94)' : 'rgba(5,5,5,0.92)';
      ctx.fillRect(0, 0, W, H);

      // Draw each blob as a radial gradient
      blobs.forEach(b => {
        const bx = CX + Math.cos(b.a) * b.r * 0.45;
        const by = CY + Math.sin(b.a) * b.r * 0.35;
        const rad = BLOB_RADIUS * (phase === 'contract' ? (1 - (elapsed/T_CONTRACT) * 0.6) : 1);
        const isLightMode = document.documentElement.dataset.theme === 'light';
        const pulseBase = isLightMode ? 0.45 : 0.55;
        const pulse = phase === 'swirl' ? pulseBase + 0.2 * Math.sin(ts * 0.0015 + b.a * 2) : pulseBase;
        const g = ctx.createRadialGradient(bx, by, 0, bx, by, Math.max(rad, 1));
        g.addColorStop(0,   hexToRgba(b.col, pulse));
        g.addColorStop(0.6, hexToRgba(b.col, pulse * 0.35));
        g.addColorStop(1,   hexToRgba(b.col, 0));
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
      });

      raf = requestAnimationFrame(draw);
    }

    // Safety: resolve after max wait even if loop breaks
    setTimeout(_resolve, MIN_TOTAL + 8000);
    raf = requestAnimationFrame(draw);
  });
}

// Helper: parse a hex colour to rgba(…) with given alpha
function hexToRgba(hex, alpha) {
  hex = hex.trim().replace('#','');
  if (hex.length === 3) hex = hex.split('').map(c=>c+c).join('');
  const r = parseInt(hex.substring(0,2),16);
  const g = parseInt(hex.substring(2,4),16);
  const b = parseInt(hex.substring(4,6),16);
  return `rgba(${r},${g},${b},${alpha.toFixed(3)})`;
}

// ─────────────────────────────────────────────────────────────────
// CINEMATIC ORCHESTRATOR
// Principles applied:
//  #3 Staging  — one focal layer visible at a time
//  #5 Overlap  — cinematic canvas and real canvas crossfade
//  #6 Slow in/out — cubic-bezier on every transition
//  #9 Timing   — durations scaled to distance/importance
// ─────────────────────────────────────────────────────────────────
async function _runCinematicOnboarding() {
  const seed = onboardingState.seed || (window.RANDOM_SPARKS && RANDOM_SPARKS[0]) || 'A lone traveller finds a map that leads to a forgotten city';

  const shell = document.getElementById('onboarding-overlay');
  const cc    = document.getElementById('cinematic-canvas');
  const app   = document.getElementById('app');

  // ── Phase 1: Dissolve the onboarding shell content ──────────────
  // The cinematic canvas will cover the overlay (z-index 9300 > 9200),
  // so we animate the inner shell out, then immediately kill the overlay.
  const shellInner = shell?.querySelector('.onb-shell');
  if (shellInner) {
    shellInner.style.transition = 'opacity 0.35s cubic-bezier(0.4,0,1,1), transform 0.4s cubic-bezier(0.4,0,1,1)';
    shellInner.style.opacity    = '0';
    shellInner.style.transform  = 'scale(0.95) translateY(-12px)';
  }
  await new Promise(r => setTimeout(r, 180)); // brief anticipation pause

  // ── Phase 2: Fire parallel tasks (fetch + cinematic loader) ─────
  // Loader covers the screen immediately; we hide the overlay silently
  // under it so there's nothing to flicker back to.
  const loaderPromise = _playCinematicLoader();
  const fetchPromise  = _fetchStoryNodes(seed);

  // Keep onboarding visible until the loader finishes its fade-in (T_FADE_IN = 400ms
  // inside _playCinematicLoader). Hiding at ~50ms left the canvas nearly transparent so
  // the app/body showed through — read as a flash straight to the canvas.
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
  await new Promise(r => setTimeout(r, 420));
  if (shell) {
    shell.style.transition = 'none';
    shell.style.opacity    = '0';
    shell.style.display    = 'none';
    shell.classList.remove('visible', 'exiting', 'onb-shell-dissolve');
    shell.setAttribute('aria-hidden', 'true');
    if (shellInner) { shellInner.style.transition = ''; shellInner.style.opacity = ''; shellInner.style.transform = ''; }
  }

  // ── Phase 3: Prepare real canvas behind the cinematic layer ─────
  revealCanvasAfterOnboarding();
  if (app) { app.style.transition = 'none'; app.style.opacity = '0'; }

  // ── Phase 4: Wait for both tasks ────────────────────────────────
  const [generatedData] = await Promise.all([fetchPromise, loaderPromise]);
  onboardingState.generatedNodes = generatedData;

  // ── Phase 5: Prime grid at opacity-0 so we can fade it in ───────
  const gridCanvas = document.getElementById('grid-canvas');
  if (gridCanvas) { gridCanvas.style.transition = 'none'; gridCanvas.style.opacity = '0'; }
  await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));

  // ── Phase 6: Crossfade — cinematic out, real canvas in ──────────
  // Overlap the two fades (principle #5) so there's never a blank frame.
  if (cc) {
    cc.style.transition = 'opacity 0.85s cubic-bezier(0.4,0,0.2,1)';
    cc.style.opacity    = '0';
  }
  // App fades in slightly delayed for a clean stage handoff
  await new Promise(r => setTimeout(r, 80));
  if (app) {
    app.style.transition = 'opacity 0.7s cubic-bezier(0.0,0,0.2,1)';
    app.style.opacity    = '1';
  }
  // Grid canvas emerges after app is visible
  await new Promise(r => setTimeout(r, 200));
  if (gridCanvas) {
    gridCanvas.style.transition = 'opacity 0.75s cubic-bezier(0.4,0,0.2,1)';
    gridCanvas.style.opacity    = '1';
  }

  // ── Phase 7: Clean up cinematic canvas ──────────────────────────
  await new Promise(r => setTimeout(r, 750));
  if (cc) { cc.style.display = 'none'; cc.style.transition = ''; cc.style.opacity = '0'; }
  if (app) app.style.transition = '';

  // ── Phase 8: Ghost node animation after a beat of quiet ─────────
  // Short pause lets the grid settle (principle #2 anticipation)
  await new Promise(r => setTimeout(r, 280));
  _runGhostAnimation();
}
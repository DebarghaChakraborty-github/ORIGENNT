/* Theme data of the old studio.html inline script (section 1), copied verbatim. */

export type ThemeColors = {
  bg: string; surface: string; text: string; muted: string; accent: string; accent2?: string;
  onAccent: string; border: string; neuDark?: string; neuLight?: string;
};
export type ThemeMeta = {
  industry: string; bestFor: string; premium: string; modern: number; conversion: number;
  complexity: string; time: string; budget: string; businesses: string;
};
export type Theme = {
  key: string; name: string; group: string; family: string; premium?: boolean; shop?: boolean;
  colors: ThemeColors; font: { display: string; body: string }; radiusCard: string; radiusBtn: string; meta: ThemeMeta;
};

export const FONT = {
  serifLux:"'Cormorant Garamond', serif", grotesk:"'Space Grotesk', sans-serif", outfit:"'Outfit', sans-serif",
  playfair:"'Playfair Display', serif", fraunces:"'Fraunces', serif", dmserif:"'DM Serif Display', serif", mono:"'IBM Plex Mono', monospace"
} as const;

export const THEMES: Theme[] = [
// ---------- FOUNDATIONAL SYSTEMS ----------
{key:'minimalism',name:'Minimalism',group:'Foundational Systems',family:'fam-minimal',
 colors:{bg:'#ffffff',surface:'#f7f7f6',text:'#141414',muted:'#6b6b6b',accent:'#141414',accent2:'#141414',onAccent:'#fff',border:'rgba(0,0,0,.12)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'2px',radiusBtn:'0px',
 meta:{industry:'Any premium brand',bestFor:'Founders, professional services',premium:'High',modern:88,conversion:74,complexity:'Low',time:'2–3 weeks',budget:'$8K–15K',businesses:'Studios, consultants, boutique firms'}},

{key:'glassmorphism',name:'Glassmorphism',group:'Foundational Systems',family:'fam-glass',
 colors:{bg:'#0f1620',surface:'#141c29',text:'#ffffff',muted:'#aab3c2',accent:'#7dd3fc',accent2:'#a78bfa',onAccent:'#0f1620',border:'rgba(255,255,255,.2)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'20px',radiusBtn:'12px',
 meta:{industry:'Tech, fintech, product',bestFor:'Modern SaaS & app landing pages',premium:'High',modern:95,conversion:80,complexity:'Medium',time:'3–4 weeks',budget:'$12K–20K',businesses:'Startups, fintech, AI products'}},

{key:'neumorphism',name:'Neumorphism',group:'Foundational Systems',family:'fam-neu',
 colors:{bg:'#e9edf1',surface:'#e9edf1',text:'#2b2f36',muted:'#6f7683',accent:'#5b6ee8',accent2:'#5b6ee8',onAccent:'#fff',border:'rgba(0,0,0,.06)',neuDark:'rgba(163,177,198,.55)',neuLight:'rgba(255,255,255,.85)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'22px',radiusBtn:'14px',
 meta:{industry:'Product / lifestyle apps',bestFor:'Soft, tactile digital products',premium:'Medium',modern:70,conversion:66,complexity:'Medium',time:'3–4 weeks',budget:'$10K–16K',businesses:'Wellness apps, consumer tech'}},

{key:'material',name:'Material Design',group:'Foundational Systems',family:'fam-material',
 colors:{bg:'#ffffff',surface:'#f2f3f7',text:'#1a1c1e',muted:'#5f6368',accent:'#4361ee',accent2:'#4361ee',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'16px',radiusBtn:'10px',
 meta:{industry:'Platforms, dashboards',bestFor:'Data-driven products',premium:'Medium',modern:80,conversion:78,complexity:'Medium',time:'3–5 weeks',budget:'$12K–22K',businesses:'B2B software, internal tools'}},

{key:'flat',name:'Flat Design',group:'Foundational Systems',family:'fam-minimal',
 colors:{bg:'#fefcf8',surface:'#f1ede4',text:'#22242a',muted:'#6c6f78',accent:'#ef7f4d',accent2:'#ef7f4d',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'10px',radiusBtn:'8px',
 meta:{industry:'General business',bestFor:'Fast, budget-friendly builds',premium:'Low–Medium',modern:60,conversion:70,complexity:'Low',time:'1–2 weeks',budget:'$5K–9K',businesses:'SMEs, local businesses'}},

{key:'corporate-modern',name:'Corporate Modern',group:'Foundational Systems',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f4f5f7',text:'#151b2e',muted:'#5a6178',accent:'#1c3fae',accent2:'#1c3fae',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'4px',radiusBtn:'3px',
 meta:{industry:'Enterprise, finance',bestFor:'Trust-first B2B',premium:'High',modern:75,conversion:82,complexity:'Medium',time:'3–4 weeks',budget:'$14K–24K',businesses:'Banks, enterprise vendors'}},

{key:'editorial',name:'Editorial',group:'Foundational Systems',family:'fam-editorial',
 colors:{bg:'#faf8f4',surface:'#f1ede3',text:'#1c1c1c',muted:'#5a5a52',accent:'#7c1c2e',accent2:'#7c1c2e',onAccent:'#fff',border:'rgba(0,0,0,.18)'},
 font:{display:FONT.dmserif,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Media, publishing, consulting',bestFor:'Narrative-led brands',premium:'High',modern:72,conversion:68,complexity:'Medium',time:'3–4 weeks',budget:'$12K–20K',businesses:'Publications, think tanks, agencies'}},

{key:'swiss',name:'Swiss Typography',group:'Foundational Systems',family:'fam-editorial',
 colors:{bg:'#ffffff',surface:'#f2f2f2',text:'#111111',muted:'#5c5c5c',accent:'#d1001f',accent2:'#d1001f',onAccent:'#fff',border:'#111111'},
 font:{display:FONT.grotesk,body:FONT.grotesk},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Design, architecture',bestFor:'Grid-driven precision brands',premium:'High',modern:78,conversion:66,complexity:'Medium',time:'3 weeks',budget:'$10K–18K',businesses:'Design studios, architects'}},

{key:'bento',name:'Bento Grid',group:'Foundational Systems',family:'fam-bento',
 colors:{bg:'#fafafa',surface:'#ffffff',text:'#151515',muted:'#6a6a6a',accent:'#111111',accent2:'#f2545b',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'20px',radiusBtn:'12px',
 meta:{industry:'Product portfolios',bestFor:'Feature-rich showcases',premium:'Medium–High',modern:92,conversion:76,complexity:'Medium',time:'3–4 weeks',budget:'$12K–20K',businesses:'Product studios, app suites'}},

{key:'dark-luxury',name:'Dark Luxury',group:'Foundational Systems',family:'fam-luxury',
 colors:{bg:'#0a0a0a',surface:'#111111',text:'#f5f2ec',muted:'#a8a29a',accent:'#c9a24b',accent2:'#c9a24b',onAccent:'#0a0a0a',border:'rgba(255,255,255,.15)'},
 font:{display:FONT.serifLux,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Luxury goods, hospitality',bestFor:'High-ticket premium brands',premium:'Very High',modern:82,conversion:70,complexity:'Medium',time:'4 weeks',budget:'$16K–26K',businesses:'Luxury retail, private clubs'}},

{key:'luxury-black',name:'Luxury Black',group:'Foundational Systems',family:'fam-luxury',
 colors:{bg:'#000000',surface:'#0d0d0d',text:'#ffffff',muted:'#9a9a9a',accent:'#d4af37',accent2:'#d4af37',onAccent:'#000',border:'rgba(212,175,55,.35)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Luxury automotive, jewellery',bestFor:'Maximum prestige positioning',premium:'Very High',modern:80,conversion:68,complexity:'Medium–High',time:'4–5 weeks',budget:'$18K–30K',businesses:'Jewellers, private banking'}},

{key:'startup',name:'Startup',group:'Foundational Systems',family:'fam-bold',
 colors:{bg:'#0e0f13',surface:'#15161c',text:'#ffffff',muted:'#a3a7b3',accent:'#7c5cff',accent2:'#ff5c8a',onAccent:'#fff',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'16px',radiusBtn:'100px',
 meta:{industry:'Early-stage tech',bestFor:'Fundraising & launch pages',premium:'Medium',modern:90,conversion:75,complexity:'Low–Medium',time:'2 weeks',budget:'$8K–14K',businesses:'Seed/Series A startups'}},

{key:'premium-saas',name:'Premium SaaS',group:'Foundational Systems',family:'fam-techsaas',
 colors:{bg:'#ffffff',surface:'#f6f7fb',text:'#12131a',muted:'#5b5f70',accent:'#5b6ee8',accent2:'#9c5bff',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'18px',radiusBtn:'100px',
 meta:{industry:'B2B software',bestFor:'Conversion-optimised SaaS',premium:'High',modern:93,conversion:88,complexity:'Medium',time:'3 weeks',budget:'$12K–20K',businesses:'SaaS platforms, tools'}},

{key:'futuristic-ai',name:'Futuristic AI',group:'Foundational Systems',family:'fam-bold',
 colors:{bg:'#06070c',surface:'#0d0f18',text:'#e8ecff',muted:'#8d93b0',accent:'#00e5ff',accent2:'#7c5cff',onAccent:'#06070c',border:'rgba(0,229,255,.3)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'14px',radiusBtn:'10px',
 meta:{industry:'AI / deep tech',bestFor:'Frontier tech credibility',premium:'High',modern:97,conversion:74,complexity:'High',time:'4–5 weeks',budget:'$16K–28K',businesses:'AI labs, robotics'}},

{key:'mesh-gradient',name:'Mesh Gradient',group:'Foundational Systems',family:'fam-bold',
 colors:{bg:'#120d1e',surface:'#1a1329',text:'#ffffff',muted:'#c3b8dd',accent:'#ff7ab8',accent2:'#5ec9ff',onAccent:'#120d1e',border:'rgba(255,255,255,.16)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'20px',radiusBtn:'100px',
 meta:{industry:'Creative, consumer apps',bestFor:'Vibrant D2C / creative brands',premium:'Medium–High',modern:94,conversion:72,complexity:'Medium',time:'3 weeks',budget:'$10K–18K',businesses:'Consumer apps, creative agencies'}},

{key:'aurora',name:'Aurora Gradient',group:'Foundational Systems',family:'fam-bold',
 colors:{bg:'#0a0f1e',surface:'#111a2e',text:'#eef2ff',muted:'#a6b0d1',accent:'#34d399',accent2:'#60a5fa',onAccent:'#0a0f1e',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'18px',radiusBtn:'100px',
 meta:{industry:'Climate, wellness tech',bestFor:'Calm, ambient premium feel',premium:'Medium–High',modern:91,conversion:73,complexity:'Medium',time:'3 weeks',budget:'$10K–18K',businesses:'Climate tech, wellness platforms'}},

{key:'liquid-glass',name:'Liquid Glass',group:'Foundational Systems',family:'fam-glass',
 colors:{bg:'#0c1220',surface:'#121a2b',text:'#ffffff',muted:'#a9b3c9',accent:'#6ee7ff',accent2:'#c084fc',onAccent:'#0c1220',border:'rgba(255,255,255,.22)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'26px',radiusBtn:'100px',
 meta:{industry:'Consumer tech, apps',bestFor:'Apple-adjacent premium feel',premium:'High',modern:96,conversion:79,complexity:'Medium–High',time:'4 weeks',budget:'$14K–22K',businesses:'Consumer hardware, apps'}},

{key:'frosted-glass',name:'Frosted Glass',group:'Foundational Systems',family:'fam-glass',
 colors:{bg:'#f2f4f8',surface:'#e8ecf3',text:'#161a22',muted:'#565d6d',accent:'#5b7cfa',accent2:'#8f7bfa',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'20px',radiusBtn:'12px',
 meta:{industry:'Light-mode SaaS',bestFor:'Soft professional products',premium:'Medium–High',modern:86,conversion:78,complexity:'Medium',time:'3 weeks',budget:'$11K–18K',businesses:'B2B tools, productivity apps'}},

{key:'storytelling',name:'Interactive Storytelling',group:'Foundational Systems',family:'fam-bold',
 colors:{bg:'#111014',surface:'#1a1820',text:'#f5f2ea',muted:'#b8ada0',accent:'#e08a3e',accent2:'#c9524b',onAccent:'#111014',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.fraunces,body:FONT.outfit},radiusCard:'12px',radiusBtn:'8px',
 meta:{industry:'Brand campaigns',bestFor:'Scroll-driven narrative sites',premium:'High',modern:88,conversion:69,complexity:'High',time:'5+ weeks',budget:'$20K–35K',businesses:'Campaign microsites, NGOs'}},

{key:'high-contrast',name:'High Contrast',group:'Foundational Systems',family:'fam-minimal',
 colors:{bg:'#ffffff',surface:'#000000',text:'#000000',muted:'#333333',accent:'#000000',accent2:'#000000',onAccent:'#fff',border:'#000000'},
 font:{display:FONT.grotesk,body:FONT.grotesk},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Accessibility-first brands',bestFor:'WCAG AAA compliance needs',premium:'Medium',modern:65,conversion:71,complexity:'Low',time:'2 weeks',budget:'$7K–12K',businesses:'Public sector, accessibility-led orgs'}},

// ---------- GLOBAL AGENCY & BRAND INSPIRED ----------
{key:'apple',name:'Apple Inspired',group:'Global Agency & Brand Inspired',family:'fam-techsaas',
 colors:{bg:'#ffffff',surface:'#f5f5f7',text:'#1d1d1f',muted:'#6e6e73',accent:'#0071e3',accent2:'#0071e3',onAccent:'#fff',border:'rgba(0,0,0,.06)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'22px',radiusBtn:'980px',
 meta:{industry:'Consumer hardware',bestFor:'Product-first premium reveal pages',premium:'Very High',modern:90,conversion:83,complexity:'High',time:'4–5 weeks',budget:'$18K–30K',businesses:'Hardware, premium consumer brands'}},

{key:'stripe',name:'Stripe Inspired',group:'Global Agency & Brand Inspired',family:'fam-techsaas',
 colors:{bg:'#0a2540',surface:'#0f2f52',text:'#ffffff',muted:'#b3c5d9',accent:'#635bff',accent2:'#00d4ff',onAccent:'#fff',border:'rgba(255,255,255,.12)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'16px',radiusBtn:'8px',
 meta:{industry:'Fintech, infrastructure',bestFor:'Developer & finance trust',premium:'High',modern:92,conversion:85,complexity:'Medium–High',time:'4 weeks',budget:'$14K–24K',businesses:'Fintech, payments, APIs'}},

{key:'linear',name:'Linear Inspired',group:'Global Agency & Brand Inspired',family:'fam-techsaas',
 colors:{bg:'#08090a',surface:'#101113',text:'#f7f8f8',muted:'#8a8f98',accent:'#5e6ad2',accent2:'#5e6ad2',onAccent:'#fff',border:'rgba(255,255,255,.09)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'14px',radiusBtn:'8px',
 meta:{industry:'Dev tools',bestFor:'Fast, precise product UI feel',premium:'High',modern:94,conversion:80,complexity:'Medium',time:'3 weeks',budget:'$12K–20K',businesses:'Dev tools, project management'}},

{key:'vercel',name:'Vercel Inspired',group:'Global Agency & Brand Inspired',family:'fam-minimal',
 colors:{bg:'#000000',surface:'#0a0a0a',text:'#ffffff',muted:'#8f8f8f',accent:'#ffffff',accent2:'#ffffff',onAccent:'#000',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'12px',radiusBtn:'6px',
 meta:{industry:'Developer platforms',bestFor:'Monochrome technical credibility',premium:'High',modern:93,conversion:78,complexity:'Medium',time:'3 weeks',budget:'$12K–20K',businesses:'Dev platforms, infra tools'}},

{key:'notion',name:'Notion Inspired',group:'Global Agency & Brand Inspired',family:'fam-minimal',
 colors:{bg:'#ffffff',surface:'#f7f6f3',text:'#37352f',muted:'#787774',accent:'#2383e2',accent2:'#2383e2',onAccent:'#fff',border:'rgba(0,0,0,.09)'},
 font:{display:FONT.fraunces,body:FONT.outfit},radiusCard:'10px',radiusBtn:'6px',
 meta:{industry:'Productivity tools',bestFor:'Friendly, approachable SaaS',premium:'Medium',modern:82,conversion:79,complexity:'Low–Medium',time:'2–3 weeks',budget:'$9K–15K',businesses:'Productivity apps, communities'}},

{key:'tesla',name:'Tesla Inspired',group:'Global Agency & Brand Inspired',family:'fam-luxury',
 colors:{bg:'#000000',surface:'#0d0d0d',text:'#ffffff',muted:'#8f8f8f',accent:'#e82127',accent2:'#e82127',onAccent:'#fff',border:'rgba(255,255,255,.12)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'0px',radiusBtn:'2px',
 meta:{industry:'Automotive, energy',bestFor:'Minimal high-tech prestige',premium:'Very High',modern:87,conversion:74,complexity:'Medium',time:'4 weeks',budget:'$16K–26K',businesses:'EV, clean energy, automotive'}},

{key:'bmw',name:'BMW Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f2f4f7',text:'#0a1428',muted:'#4b5568',accent:'#1c69d4',accent2:'#1c69d4',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Automotive engineering',bestFor:'Precision & performance brands',premium:'High',modern:80,conversion:76,complexity:'Medium',time:'3–4 weeks',budget:'$14K–22K',businesses:'Automotive, engineering firms'}},

{key:'mercedes',name:'Mercedes Inspired',group:'Global Agency & Brand Inspired',family:'fam-luxury',
 colors:{bg:'#0c0c0c',surface:'#161616',text:'#f5f5f5',muted:'#a3a3a3',accent:'#c0c0c0',accent2:'#c0c0c0',onAccent:'#0c0c0c',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'0px',radiusBtn:'2px',
 meta:{industry:'Luxury automotive',bestFor:'Silver-and-black understated luxury',premium:'Very High',modern:83,conversion:72,complexity:'Medium',time:'4 weeks',budget:'$16K–26K',businesses:'Luxury automotive, premium mobility'}},

{key:'porsche',name:'Porsche Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#000000',surface:'#0f0f0f',text:'#ffffff',muted:'#9a9a9a',accent:'#d5001c',accent2:'#d5001c',onAccent:'#fff',border:'rgba(255,255,255,.14)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Performance automotive',bestFor:'Racing-grade precision brands',premium:'Very High',modern:84,conversion:73,complexity:'Medium',time:'4 weeks',budget:'$16K–26K',businesses:'Performance vehicles, motorsport'}},

{key:'bain',name:'Bain & Company Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f7f2f0',text:'#1a1a1a',muted:'#5c5c5c',accent:'#cc0000',accent2:'#cc0000',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Management consulting',bestFor:'Executive strategy positioning',premium:'Very High',modern:74,conversion:81,complexity:'Medium',time:'3–4 weeks',budget:'$15K–25K',businesses:'Consulting firms, advisory boutiques'}},

{key:'mckinsey',name:'McKinsey Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f2f4f8',text:'#101828',muted:'#4b5568',accent:'#00285e',accent2:'#00285e',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Global strategy consulting',bestFor:'Institutional gravitas',premium:'Very High',modern:76,conversion:83,complexity:'Medium',time:'3–4 weeks',budget:'$15K–25K',businesses:'Strategy consultancies, think tanks'}},

{key:'bcg',name:'Boston Consulting Group Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f0f5f2',text:'#0f1f18',muted:'#4d5c54',accent:'#00a656',accent2:'#00a656',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.playfair,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Strategy & transformation',bestFor:'Growth-oriented consulting brands',premium:'Very High',modern:77,conversion:82,complexity:'Medium',time:'3–4 weeks',budget:'$15K–25K',businesses:'Strategy consultancies'}},

{key:'deloitte',name:'Deloitte Inspired',group:'Global Agency & Brand Inspired',family:'fam-corporate',
 colors:{bg:'#ffffff',surface:'#f0f4f2',text:'#0c1f1a',muted:'#4b5c56',accent:'#86bc25',accent2:'#86bc25',onAccent:'#0c1f1a',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'2px',radiusBtn:'2px',
 meta:{industry:'Professional services',bestFor:'Multi-service enterprise firms',premium:'High',modern:79,conversion:80,complexity:'Medium',time:'3–4 weeks',budget:'$14K–23K',businesses:'Big-4 style advisory, audit firms'}},

{key:'ibm-carbon',name:'IBM Carbon Inspired',group:'Global Agency & Brand Inspired',family:'fam-material',
 colors:{bg:'#ffffff',surface:'#f4f4f4',text:'#161616',muted:'#525252',accent:'#0f62fe',accent2:'#0f62fe',onAccent:'#fff',border:'#8d8d8d'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Enterprise technology',bestFor:'Systematic design-system brands',premium:'High',modern:85,conversion:79,complexity:'Medium',time:'3–4 weeks',budget:'$14K–22K',businesses:'Enterprise software, cloud platforms'}},

{key:'openai',name:'OpenAI Inspired',group:'Global Agency & Brand Inspired',family:'fam-techsaas',
 colors:{bg:'#ffffff',surface:'#f7f7f8',text:'#0d0d0d',muted:'#676767',accent:'#10a37f',accent2:'#10a37f',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'16px',radiusBtn:'10px',
 meta:{industry:'AI research & products',bestFor:'Clean, credible AI-native brands',premium:'High',modern:93,conversion:81,complexity:'Medium',time:'3 weeks',budget:'$12K–20K',businesses:'AI products, research labs'}},

{key:'anthropic',name:'Anthropic Inspired',group:'Global Agency & Brand Inspired',family:'fam-editorial',
 colors:{bg:'#f4f1ea',surface:'#eae5d9',text:'#1f1c17',muted:'#6b6355',accent:'#d97757',accent2:'#d97757',onAccent:'#fff',border:'rgba(0,0,0,.12)'},
 font:{display:FONT.fraunces,body:FONT.outfit},radiusCard:'8px',radiusBtn:'8px',
 meta:{industry:'AI safety & research',bestFor:'Warm, thoughtful AI brands',premium:'High',modern:88,conversion:77,complexity:'Medium',time:'3 weeks',budget:'$12K–20K',businesses:'AI labs, safety-focused orgs'}},

{key:'perplexity',name:'Perplexity Inspired',group:'Global Agency & Brand Inspired',family:'fam-techsaas',
 colors:{bg:'#ffffff',surface:'#f4f9f8',text:'#131313',muted:'#5c6663',accent:'#20808d',accent2:'#20808d',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'16px',radiusBtn:'10px',
 meta:{industry:'AI search & discovery',bestFor:'Clean answer-first products',premium:'High',modern:90,conversion:80,complexity:'Medium',time:'3 weeks',budget:'$12K–18K',businesses:'Search & discovery products'}},

{key:'framer',name:'Framer Inspired',group:'Global Agency & Brand Inspired',family:'fam-bold',
 colors:{bg:'#0b0b0e',surface:'#131317',text:'#ffffff',muted:'#a2a2ad',accent:'#8f5cff',accent2:'#ff5cae',onAccent:'#fff',border:'rgba(255,255,255,.13)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'16px',radiusBtn:'100px',
 meta:{industry:'Design & no-code tools',bestFor:'Motion-forward creative brands',premium:'High',modern:95,conversion:76,complexity:'Medium–High',time:'3–4 weeks',budget:'$13K–22K',businesses:'Design tools, creative platforms'}},

{key:'figma',name:'Figma Inspired',group:'Global Agency & Brand Inspired',family:'fam-bento',
 colors:{bg:'#ffffff',surface:'#f5f5f5',text:'#1e1e1e',muted:'#5c5c5c',accent:'#f24e1e',accent2:'#a259ff',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'18px',radiusBtn:'8px',
 meta:{industry:'Design collaboration',bestFor:'Colourful, community-led products',premium:'Medium–High',modern:91,conversion:78,complexity:'Medium',time:'3 weeks',budget:'$11K–18K',businesses:'Design tools, collaboration platforms'}},

// ---------- MOST PREMIUM (flagship, fully bespoke) ----------
{key:'animated-logistics',name:'Animated Flow — Logistics Grade',group:'Most Premium',family:'fam-animhero',premium:true,
 colors:{bg:'#0a0e14',surface:'#111722',text:'#eef2fb',muted:'#9aa5bd',accent:'#3fd7c0',accent2:'#5b7cff',onAccent:'#0a0e14',border:'rgba(255,255,255,.12)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'14px',radiusBtn:'100px',
 meta:{industry:'Logistics, supply chain, operations tech',bestFor:'Process- and network-driven businesses that want to *show* momentum',premium:'Ultra',modern:98,conversion:82,complexity:'High',time:'5–6 weeks',budget:'$22K–36K',businesses:'Logistics platforms, ops consultancies, supply-chain SaaS'}},

{key:'photoreal-hitech',name:'Hi-Tech Photoreal (Apple/Samsung Grade)',group:'Most Premium',family:'fam-photoreal',premium:true,
 colors:{bg:'#ffffff',surface:'#f5f5f7',text:'#0a0a0c',muted:'#5c5f66',accent:'#0a84ff',accent2:'#7c5cff',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'20px',radiusBtn:'980px',
 meta:{industry:'Consumer tech, flagship product launches',bestFor:'Brands with real product photography and a launch moment',premium:'Ultra',modern:96,conversion:87,complexity:'High',time:'5–7 weeks',budget:'$24K–40K',businesses:'Hardware brands, flagship product lines, premium retailers'}},

{key:'ultra-interactive',name:'Ultra-Interactive Realism',group:'Most Premium',family:'fam-interactive',premium:true,
 colors:{bg:'#0d0d10',surface:'#151519',text:'#f5f5f7',muted:'#a3a3ad',accent:'#ff6b57',accent2:'#ffb84d',onAccent:'#0d0d10',border:'rgba(255,255,255,.12)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'18px',radiusBtn:'12px',
 meta:{industry:'Flagship digital products',bestFor:'Brands that want the site itself to feel like a demo of capability',premium:'Ultra',modern:99,conversion:79,complexity:'Very High',time:'6–8 weeks',budget:'$28K–45K',businesses:'Design-led tech firms, agencies selling their own craft'}},

{key:'dynamic-motion',name:'Dynamic Motion — Ultra Premium',group:'Most Premium',family:'fam-dynamic',premium:true,
 colors:{bg:'#08090c',surface:'#101114',text:'#ffffff',muted:'#b7bcc8',accent:'#d97757',accent2:'#7c9eff',onAccent:'#08090c',border:'rgba(255,255,255,.16)'},
 font:{display:FONT.fraunces,body:FONT.outfit},radiusCard:'22px',radiusBtn:'100px',
 meta:{industry:'Flagship brand & product launches',bestFor:'A total sensory, full-motion showcase experience',premium:'Ultra',modern:99,conversion:81,complexity:'Very High',time:'7–9 weeks',budget:'$30K–50K',businesses:'Flagship brands, global agencies, high-stakes launches'}},

// ---------- E-COMMERCE PLATFORMS (8 layouts, international retail benchmarks) ----------
{key:'shop-minimal',name:'Minimal Boutique',group:'E-Commerce Platforms',family:'fam-shop-minimal',shop:true,
 colors:{bg:'#ffffff',surface:'#f7f6f4',text:'#151515',muted:'#68686a',accent:'#151515',accent2:'#151515',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Premium apparel & lifestyle',bestFor:'Boutique fashion & accessory brands (Everlane/Aesop tier)',premium:'High',modern:87,conversion:80,complexity:'Medium',time:'4–5 weeks',budget:'$16K–26K',businesses:'DTC fashion, premium lifestyle boutiques'}},

{key:'shop-bigphoto',name:'Big Photo Hero Marketplace',group:'E-Commerce Platforms',family:'fam-shop-bigphoto',shop:true,
 colors:{bg:'#ffffff',surface:'#f5f5f7',text:'#101114',muted:'#5c5f66',accent:'#c2402e',accent2:'#7c5cff',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'14px',radiusBtn:'6px',
 meta:{industry:'Flagship fashion & marketplace',bestFor:'Big seasonal campaigns needing hero-image impact (ASOS/Zalando tier)',premium:'Very High',modern:93,conversion:86,complexity:'High',time:'5–6 weeks',budget:'$20K–32K',businesses:'Fashion marketplaces, department stores'}},

{key:'shop-editorial',name:'Luxury Fashion Editorial',group:'E-Commerce Platforms',family:'fam-shop-editorial',shop:true,
 colors:{bg:'#faf8f4',surface:'#f1ede3',text:'#1c1c1c',muted:'#5a5a52',accent:'#8a1c2e',accent2:'#8a1c2e',onAccent:'#fff',border:'rgba(0,0,0,.18)'},
 font:{display:FONT.dmserif,body:FONT.outfit},radiusCard:'0px',radiusBtn:'0px',
 meta:{industry:'Luxury fashion & designer goods',bestFor:'High-end curated fashion (Net-a-Porter/Farfetch tier)',premium:'Ultra',modern:82,conversion:79,complexity:'Medium–High',time:'5–6 weeks',budget:'$22K–34K',businesses:'Luxury multi-brand retailers, designer labels'}},

{key:'shop-marketplace',name:'Global Marketplace Grid',group:'E-Commerce Platforms',family:'fam-shop-marketplace',shop:true,
 colors:{bg:'#ffffff',surface:'#f4f4f4',text:'#111111',muted:'#565656',accent:'#e47911',accent2:'#146eb4',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'8px',radiusBtn:'5px',
 meta:{industry:'High-volume general marketplace',bestFor:'Wide-catalogue platforms prioritising density & conversion (Amazon/Alibaba tier)',premium:'Medium',modern:78,conversion:90,complexity:'High',time:'6–8 weeks',budget:'$24K–40K',businesses:'Marketplaces, multi-vendor platforms, wholesalers'}},

{key:'shop-dtc',name:'Direct-to-Consumer Bold',group:'E-Commerce Platforms',family:'fam-shop-dtc',shop:true,
 colors:{bg:'#ffffff',surface:'#f7f7f8',text:'#12131a',muted:'#5b5f70',accent:'#ff5b3d',accent2:'#ffb84d',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.grotesk,body:FONT.outfit},radiusCard:'22px',radiusBtn:'100px',
 meta:{industry:'DTC consumer brands',bestFor:'Bold, energetic single-brand stores (Gymshark/Allbirds tier)',premium:'High',modern:92,conversion:85,complexity:'Medium',time:'4–5 weeks',budget:'$18K–28K',businesses:'DTC apparel, fitness & wellness brands'}},

{key:'shop-flashsale',name:'Flash Sale Super-App',group:'E-Commerce Platforms',family:'fam-shop-flashsale',shop:true,
 colors:{bg:'#ffffff',surface:'#fff5f2',text:'#1a1a1a',muted:'#6b6b6b',accent:'#ff4757',accent2:'#ff9f43',onAccent:'#fff',border:'rgba(0,0,0,.08)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'10px',radiusBtn:'6px',
 meta:{industry:'High-frequency deal-driven retail',bestFor:'Promotion-heavy, urgency-driven storefronts (Shopee/Taobao tier)',premium:'Medium',modern:88,conversion:89,complexity:'High',time:'5–6 weeks',budget:'$20K–30K',businesses:'Flash-sale platforms, regional super-apps'}},

{key:'shop-tech',name:'Electronics & Tech Store',group:'E-Commerce Platforms',family:'fam-shop-tech',shop:true,
 colors:{bg:'#ffffff',surface:'#f5f5f7',text:'#1d1d1f',muted:'#6e6e73',accent:'#0071e3',accent2:'#0071e3',onAccent:'#fff',border:'rgba(0,0,0,.07)'},
 font:{display:FONT.outfit,body:FONT.outfit},radiusCard:'14px',radiusBtn:'10px',
 meta:{industry:'Consumer electronics & gadgets',bestFor:'Spec-forward tech & hardware retail (Apple Store/Best Buy tier)',premium:'High',modern:91,conversion:83,complexity:'Medium–High',time:'5 weeks',budget:'$20K–30K',businesses:'Electronics retailers, gadget brands'}},

{key:'shop-artisan',name:'Artisan & Handmade Marketplace',group:'E-Commerce Platforms',family:'fam-shop-artisan',shop:true,
 colors:{bg:'#fbf6ee',surface:'#f2e9d8',text:'#2b2116',muted:'#7a6b55',accent:'#c1652f',accent2:'#8a9a5b',onAccent:'#fff',border:'rgba(0,0,0,.1)'},
 font:{display:FONT.fraunces,body:FONT.outfit},radiusCard:'22px',radiusBtn:'24px',
 meta:{industry:'Handmade & artisan goods',bestFor:'Warm, story-led seller marketplaces (Etsy tier)',premium:'Medium–High',modern:80,conversion:76,complexity:'Medium',time:'4–5 weeks',budget:'$16K–24K',businesses:'Artisan marketplaces, craft & maker platforms'}},
];
export const THEME_MAP: Record<string, Theme> = Object.fromEntries(THEMES.map((t) => [t.key, t]));

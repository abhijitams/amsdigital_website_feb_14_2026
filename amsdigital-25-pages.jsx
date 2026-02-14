import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════
// AMS DIGITAL — Complete Site with 25 Service Pages + Pricing,
// Location, Policy, Resources — All with Breadcrumbs & Graphics
// ═══════════════════════════════════════════════════════════════

const CO = { phone: "+91-9667540071", email: "sales@amsdigital.in", address: "Basement, A-40, Okhla Phase-II, Delhi 110020, India", wa: "https://api.whatsapp.com/send?phone=919667540071" };

// ─── SVG GRAPHICS LIBRARY ───
const GFX = {
  // Decorative grid pattern
  grid: (op = 0.04) => (
    <svg style={{position:"absolute",inset:0,width:"100%",height:"100%",opacity:op,pointerEvents:"none"}} xmlns="http://www.w3.org/2000/svg">
      <defs><pattern id="grd" width="60" height="60" patternUnits="userSpaceOnUse">
        <path d="M60 0V60H0" fill="none" stroke="rgba(212,168,67,.3)" strokeWidth=".5"/>
      </pattern></defs><rect width="100%" height="100%" fill="url(#grd)"/>
    </svg>
  ),
  // Radial glow
  glow: (color = "#D4A843", x = "50%", y = "50%", size = "40%") => (
    <div style={{position:"absolute",width:"100%",height:"100%",inset:0,pointerEvents:"none",background:`radial-gradient(ellipse ${size} ${size} at ${x} ${y}, ${color}22 0%, transparent 70%)`}} />
  ),
  // Floating orbs
  orbs: () => (
    <div className="orbs-wrap">
      <div className="orb orb--1" /><div className="orb orb--2" /><div className="orb orb--3" />
    </div>
  ),
  // Abstract circuit lines
  circuit: () => (
    <svg className="circuit-svg" viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M0 150h120l30-30h60l20 20h170" stroke="rgba(212,168,67,.12)" strokeWidth="1"/>
      <path d="M0 180h80l40 40h100l30-30h150" stroke="rgba(74,143,217,.08)" strokeWidth="1"/>
      <path d="M0 120h60l50-50h80l20 20h190" stroke="rgba(62,191,106,.08)" strokeWidth="1"/>
      <circle cx="150" cy="120" r="3" fill="rgba(212,168,67,.2)"/><circle cx="250" cy="150" r="3" fill="rgba(74,143,217,.15)"/>
      <circle cx="200" cy="190" r="3" fill="rgba(62,191,106,.15)"/><circle cx="330" cy="140" r="2" fill="rgba(212,168,67,.15)"/>
    </svg>
  ),
  // Section icons (unique SVGs per service category)
  seoIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="2.5"/><line x1="30" y1="30" x2="42" y2="42" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/><path d="M14 22l4 4 8-10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  devIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="4" y="8" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="2.5"/><line x1="4" y1="40" x2="44" y2="40" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><path d="M16 18l-5 5 5 5M32 18l5 5-5 5M22 28l4-12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  ecomIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><path d="M6 6h6l6 24h18l6-18H16" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/><circle cx="20" cy="38" r="3" stroke="currentColor" strokeWidth="2"/><circle cx="34" cy="38" r="3" stroke="currentColor" strokeWidth="2"/></svg>),
  designIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="6" y="6" width="36" height="36" rx="4" stroke="currentColor" strokeWidth="2.5"/><circle cx="18" cy="18" r="4" stroke="currentColor" strokeWidth="2"/><path d="M6 32l12-10 8 6 8-8 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  mobileIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="12" y="4" width="24" height="40" rx="4" stroke="currentColor" strokeWidth="2.5"/><line x1="12" y1="12" x2="36" y2="12" stroke="currentColor" strokeWidth="1.5"/><line x1="12" y1="36" x2="36" y2="36" stroke="currentColor" strokeWidth="1.5"/><circle cx="24" cy="40" r="2" fill="currentColor"/></svg>),
  brandIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><polygon points="24,4 30,18 44,20 34,30 36,44 24,38 12,44 14,30 4,20 18,18" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>),
  graphicIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><circle cx="24" cy="24" r="18" stroke="currentColor" strokeWidth="2.5"/><path d="M24 6v36M6 24h36M10 10l28 28M38 10L10 38" stroke="currentColor" strokeWidth="1" opacity=".4"/><circle cx="24" cy="24" r="8" stroke="currentColor" strokeWidth="2"/></svg>),
  contentIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="8" y="4" width="32" height="40" rx="3" stroke="currentColor" strokeWidth="2.5"/><line x1="14" y1="14" x2="34" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="14" y1="22" x2="34" y2="22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/><line x1="14" y1="30" x2="26" y2="30" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>),
  leadIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><path d="M24 4v16l12 8-12 8V20L12 28l12-8" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M12 28l12 8 12-8" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M12 34l12 8 12-8" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>),
  ormIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><path d="M24 4l6 12h14l-10 8 4 14-14-8-14 8 4-14L4 16h14z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>),
  socialIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="36" cy="14" r="6" stroke="currentColor" strokeWidth="2"/><circle cx="24" cy="36" r="6" stroke="currentColor" strokeWidth="2"/><line x1="19" y1="17" x2="30" y2="33" stroke="currentColor" strokeWidth="1.5"/><line x1="31" y1="17" x2="27" y2="33" stroke="currentColor" strokeWidth="1.5"/><line x1="20" y1="14" x2="30" y2="14" stroke="currentColor" strokeWidth="1.5"/></svg>),
  adIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="4" y="10" width="40" height="28" rx="3" stroke="currentColor" strokeWidth="2.5"/><polygon points="20,18 34,24 20,30" fill="currentColor" opacity=".3" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/></svg>),
  videoIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="4" y="10" width="28" height="28" rx="3" stroke="currentColor" strokeWidth="2.5"/><polygon points="36,18 44,14 44,34 36,30" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/></svg>),
  pricingIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="2.5"/><path d="M18 20c0-3.3 2.7-6 6-6s6 2.7 6 6-2.7 6-6 6-6 2.7-6 6 2.7 6 6 6 6-2.7 6-6" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"/><line x1="24" y1="10" x2="24" y2="14" stroke="currentColor" strokeWidth="2"/><line x1="24" y1="34" x2="24" y2="38" stroke="currentColor" strokeWidth="2"/></svg>),
  locationIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><path d="M24 4C16.3 4 10 10.3 10 18c0 12 14 26 14 26s14-14 14-26c0-7.7-6.3-14-14-14z" stroke="currentColor" strokeWidth="2.5"/><circle cx="24" cy="18" r="6" stroke="currentColor" strokeWidth="2"/></svg>),
  policyIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><path d="M24 4L6 12v12c0 11 8 18 18 20 10-2 18-9 18-20V12L24 4z" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round"/><path d="M16 24l6 6 10-12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>),
  resourceIcon: () => (<svg viewBox="0 0 48 48" fill="none" className="svc-svg-icon"><rect x="4" y="8" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="28" y="8" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="4" y="28" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/><rect x="28" y="28" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2"/></svg>),
  // Decorative diamond separator
  diamond: () => (<svg width="120" height="16" viewBox="0 0 120 16" className="deco-diamond"><line x1="0" y1="8" x2="48" y2="8" stroke="rgba(212,168,67,.25)" strokeWidth="1"/><rect x="52" y="2" width="12" height="12" transform="rotate(45 58 8)" fill="none" stroke="rgba(212,168,67,.4)" strokeWidth="1"/><line x1="68" y1="8" x2="120" y2="8" stroke="rgba(212,168,67,.25)" strokeWidth="1"/></svg>),
};

// Icon mapping per service ID
const SVC_ICONS = {
  seo: GFX.seoIcon, "website-dev": GFX.devIcon, ecommerce: GFX.ecomIcon,
  "website-design": GFX.designIcon, "mobile-app": GFX.mobileIcon, "logo-branding": GFX.brandIcon,
  "graphic-design": GFX.graphicIcon, "content-marketing": GFX.contentIcon, "lead-gen": GFX.leadIcon,
  orm: GFX.ormIcon, "facebook-marketing": GFX.socialIcon, "instagram-marketing": GFX.socialIcon,
  "linkedin-marketing": GFX.socialIcon, "twitter-marketing": GFX.socialIcon,
  "video-marketing": GFX.videoIcon, medium: GFX.contentIcon, quora: GFX.contentIcon,
  "google-ads": GFX.adIcon, "facebook-ads": GFX.adIcon, "instagram-ads": GFX.adIcon,
  "linkedin-ads": GFX.adIcon, "twitter-ads": GFX.adIcon, "youtube-ads": GFX.videoIcon,
  display: GFX.adIcon, ppc: GFX.adIcon,
};

// ─── SERVICES DATA ───
const SERVICES = [
  { id:"seo", title:"SEO Services", cat:"growth", tag:"Top SEO Company in India — Driving Organic Growth Since 2017", pricing:"Starts @ ₹24,999/mo",
    problem:{ h:"Your Website Is Invisible on Google", d:"With billions of searches daily, your website is buried on page 5+. Customers are finding competitors instead.", pts:["Zero organic traffic despite having a website","Competitors ranking #1 for your target keywords","Spending heavily on ads because organic isn't working","Previous agency delivered reports but no rankings","No clear SEO strategy or roadmap"] },
    how:{ intro:"We develop personalized SEO strategies aligned with your business objectives, delivering impactful results for 7+ years.",
      steps:[{t:"SEO Audit & Analysis",d:"In-depth website analysis, competitor benchmarking, keyword opportunity mapping."},{t:"On-Page Optimization",d:"Meta tags, H1s, image alt tags, internal linking, content optimization."},{t:"Technical SEO",d:"Speed optimization, mobile, crawlability, XML sitemaps, Core Web Vitals."},{t:"Off-Page & Authority",d:"Quality link building, brand mentions, influencer outreach, guest blogging."},{t:"Local SEO",d:"Google Business Profile, local citations, reviews & reputation management."},{t:"E-Commerce SEO",d:"Product pages, structured data, rich snippets, competitor keyword strategy."},{t:"Reporting",d:"Weekly reviews, monthly reports, actionable insights, continuous refinement."}],
      tech:["Google Search Console","GA4","SEMrush","Ahrefs","Screaming Frog","Schema Markup"] },
    whom:{ clients:[{n:"Tequila.ae",ind:"Hospitality — Dubai",r:"Ranked most keywords on 1st & 2nd pages through on-page, technical SEO and link-building.",m:"10K+ Organic Traffic"},{n:"World People Solutions",ind:"Job Portal — Global",r:"SEO-optimized portal reaching massive organic audience.",m:"1M+ Customer Reach"}], industries:["IT & Advertising","Healthcare","Real Estate","Supply Chain","Education","Fintech"] },
    why:[{t:"7+ Years Track Record",d:"Impactful SEO strategies increasing revenue since 2017."},{t:"Personalized Strategy",d:"We understand your business before developing strategy."},{t:"Data-Driven",d:"Every decision backed by analytics."},{t:"Transparent Reporting",d:"Weekly and monthly progress reports."},{t:"Dedicated Team",d:"PM, strategists, SEO specialists with thrice-weekly scrums."},{t:"Cost-Effective",d:"Plans starting at ₹24,999/month."}],
    metric:{v:"10K+",l:"Organic Traffic"}, related:["content-marketing","google-ads","lead-gen"] },

  { id:"website-dev", title:"Website Development", cat:"development", tag:"WordPress · Shopify · PHP · Laravel · React · Node.js", pricing:"Custom Quote",
    problem:{ h:"Your Website Can't Keep Up", d:"Crashes under traffic, loads slowly on mobile, looks outdated. Every friction point costs credibility and revenue.", pts:["Crashes during high traffic","Not mobile responsive","Outdated design","No e-commerce or lead capture","Can't update content without developer"] },
    how:{ intro:"7+ years building high-performing websites for hundreds of companies with 14+ technologies.",
      steps:[{t:"Discovery & Planning",d:"Goals, audience, content architecture, wireframes and roadmap."},{t:"UI/UX Design",d:"Mobile-friendly, conversion-optimized layouts."},{t:"Development",d:"WordPress, Shopify, PHP, Laravel, React, Node.js, MongoDB, Next.js."},{t:"Content & SEO",d:"Content writing, creative design, SEO optimization before delivery."},{t:"Testing & QA",d:"Cross-browser, mobile, performance, security, load testing."},{t:"Launch & Support",d:"Deployment, maintenance, monitoring, backup & recovery."}],
      tech:["HTML5","CSS3","JavaScript","WordPress","Shopify","PHP","Laravel","React","Node.js","MongoDB","Next.js"] },
    whom:{ clients:[{n:"World People Solutions",ind:"HR Tech — Global",r:"Job portal with search, social media integration, high performance.",m:"1M+ Reach"},{n:"CCDT Trust",ind:"NGO — 30+ Years",r:"Mobile-responsive website with donation facility.",m:"1M+ Audiences"},{n:"Kenico Mortgage",ind:"Fintech — USA",r:"Web app with refinance, purchase, loan modules.",m:"2M+ US Audiences"},{n:"Suyash Equipments",ind:"Industrial — India",r:"Corporate website with responsive product showcase.",m:"100K+ Audiences"},{n:"Durosteel",ind:"Steel — Switzerland",r:"Inventory web application for manufacturer-buyer connection.",m:"20K Customers"}], industries:["IT","Healthcare","Real Estate","Supply Chain","Education","Fintech"] },
    why:[{t:"14+ Technologies",d:"WordPress, Shopify, PHP, Laravel, React, Node.js, Python — matched to needs."},{t:"Scalable",d:"Modular frameworks, cloud solutions for heavy traffic."},{t:"SEO-Optimized",d:"Every website SEO-ready before delivery."},{t:"End-to-End",d:"Design, development, content, SEO, marketing."},{t:"Ongoing Support",d:"Maintenance, bug fixes, monitoring, disaster recovery."},{t:"Proven Portfolio",d:"Job portals, mortgage apps, e-commerce, NGO sites."}],
    metric:{v:"2M+",l:"Users (Kenico)"}, related:["ecommerce","website-design","seo"] },

  { id:"ecommerce", title:"E-Commerce Development", cat:"development", tag:"Custom E-Commerce Solutions Built to Scale Revenue", pricing:"Custom Quote",
    problem:{ h:"Your Online Store Is Leaking Revenue", d:"Cart abandonment at 80%+, slow checkout, poor product discovery. Every friction point is money walking out.", pts:["High cart abandonment","Complex checkout","Poor product search","No mobile optimization","Payment gateway issues"] },
    how:{ intro:"Custom e-commerce solutions for scalability, security, and seamless integrations.",
      steps:[{t:"E-Commerce Strategy",d:"Catalog structure, payment flow, shipping logic, conversion funnels."},{t:"Platform Selection",d:"Shopify, WooCommerce, or custom PHP/Laravel."},{t:"Design & UX",d:"Conversion-optimized pages, smart search, one-click checkout."},{t:"Development",d:"Payment gateways, inventory, CRM, ERP integrations."},{t:"Testing & Launch",d:"Load testing, security audit, payment testing, mobile QA."},{t:"Growth",d:"A/B testing, analytics, conversion rate optimization."}],
      tech:["Shopify","WooCommerce","PHP","Laravel","React","Payment APIs"] },
    whom:{ clients:[{n:"Durosteel",ind:"Steel — Switzerland",r:"Custom buyer-facing inventory web application.",m:"20K Customers"},{n:"ISP Surgical",ind:"Medical Supplies",r:"Full e-commerce platform for medical equipment.",m:"E-Commerce Live"},{n:"BuyDesi",ind:"E-Commerce — India",r:"Online marketplace with payment integration.",m:"Store Launched"}], industries:["Healthcare","Supply Chain","Fintech","Real Estate"] },
    why:[{t:"Scalable",d:"100 to 100,000 products — built for growth."},{t:"Security-First",d:"PCI-compliant, SSL, enterprise-grade."},{t:"Integration Expert",d:"Payment, CRM, ERP, shipping, analytics."},{t:"Conversion-Optimized",d:"Reducing abandonment, increasing AOV."},{t:"Multi-Platform",d:"Shopify, WooCommerce, custom builds."},{t:"Ongoing Support",d:"Launch to optimization — complete partner."}],
    metric:{v:"20K+",l:"Customers (Durosteel)"}, related:["website-dev","seo","google-ads"] },

  { id:"website-design", title:"Website Design", cat:"design", tag:"Visually Appealing, User-Focused Web Experiences", pricing:"Custom Quote",
    problem:{ h:"Your Website Looks Like 2015", d:"Visitors leave within 8 seconds. Outdated, confusing, mobile broken. Actively damaging brand credibility.", pts:["High bounce rate (70%+)","Not mobile responsive","Confusing navigation","No clear call-to-action","Design doesn't reflect quality"] },
    how:{ intro:"Visually appealing, functional, user-focused experiences emphasizing visual elements, navigation, and performance.",
      steps:[{t:"Research & Discovery",d:"Business, audience, competitors, goals. User behavior analysis."},{t:"Wireframing",d:"User journeys, page hierarchy, conversion funnels."},{t:"Visual Design",d:"Brand-aligned mockups with colors, typography, interactions."},{t:"Responsive Design",d:"Mobile-first — perfect on phones, tablets, desktops."},{t:"Prototyping",d:"Interactive prototypes for review and testing."},{t:"Design Handoff",d:"Pixel-perfect files with style guides and specs."}],
      tech:["Figma","Adobe XD","Photoshop","Illustrator","After Effects"] },
    whom:{ clients:[{n:"Suyash Equipments",ind:"Industrial — India",r:"Corporate website with user-friendly navigation and product showcase.",m:"100K+ Audiences"},{n:"Mahesh Borse Designs",ind:"Textile — International",r:"Mobile responsive site for international manufacturers.",m:"100K Audiences"}], industries:["IT","Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"User-Centered",d:"Driven by research, data, conversion psychology."},{t:"Brand Alignment",d:"Communicates value and builds trust instantly."},{t:"Mobile-First",d:"60%+ traffic from mobile — phones first."},{t:"Conversion Focus",d:"Strategic CTAs and visual hierarchy."},{t:"Design + Dev",d:"We design AND build — no translation loss."},{t:"Fast Turnaround",d:"Concept to approved design in 2-3 weeks."}],
    metric:{v:"100K+",l:"Audiences"}, related:["website-dev","mobile-app","logo-branding"] },

  { id:"mobile-app", title:"Mobile App Design", cat:"design", tag:"Human-Centered Mobile Experiences That Retain Users", pricing:"Custom Quote",
    problem:{ h:"Downloads But Zero Retention", d:"Users open once, get confused, never return. Poor onboarding means your app investment is wasted.", pts:["Low Day-7 retention","Confusing onboarding","Poor navigation & UX","No engagement features","Bad app store ratings"] },
    how:{ intro:"Human-centered mobile experiences with intuitive flows and retention-focused onboarding.",
      steps:[{t:"User Research",d:"Needs, behaviors, pain points, competitive analysis."},{t:"Information Architecture",d:"Flows, feature hierarchy, navigation."},{t:"UI Design",d:"Pixel-perfect screens with brand-consistent visual design."},{t:"Prototyping",d:"Interactive prototypes for testing and review."},{t:"Usability Testing",d:"Real users, feedback, design iteration."},{t:"Developer Handoff",d:"Complete specs, assets, guidelines."}],
      tech:["Figma","Adobe XD","Principle","InVision","Lottie"] },
    whom:{ clients:[{n:"Healthcare Clients",ind:"Healthcare",r:"Patient-facing app with booking, health tracking, telemedicine.",m:"4.6★ App Rating"}], industries:["Healthcare","Fintech","Education","IT"] },
    why:[{t:"Retention-Focused",d:"Every screen reduces drop-off."},{t:"Platform-Native",d:"iOS and Android conventions respected."},{t:"Accessible",d:"WCAG-compliant designs."},{t:"Performance-Aware",d:"Lightweight, fast loading."},{t:"Data-Informed",d:"Analytics and user testing."},{t:"End-to-End",d:"Research through design to handoff."}],
    metric:{v:"4.6★",l:"App Rating"}, related:["website-design","logo-branding","graphic-design"] },

  { id:"logo-branding", title:"Logo & Branding", cat:"design", tag:"Strong Brand Perception with Compelling Visual Language", pricing:"Custom Quote",
    problem:{ h:"Brand Is Forgettable & Inconsistent", d:"No unified identity — logo different everywhere, customers can't distinguish you.", pts:["Outdated logo","No brand guidelines","Customers can't recall brand","Identity doesn't match quality","Different look on every channel"] },
    how:{ intro:"Complete identity systems making your business instantly recognizable.",
      steps:[{t:"Brand Discovery",d:"Values, audience, competition, positioning."},{t:"Concept Development",d:"Multiple logo concepts with strategic rationale."},{t:"Visual Identity",d:"Logo, colors, typography, iconography — unified system."},{t:"Brand Guidelines",d:"Comprehensive brand book with usage rules."},{t:"Collateral Design",d:"Business cards, letterheads, social templates."},{t:"Brand Rollout",d:"Implementation across all channels."}],
      tech:["Illustrator","Photoshop","InDesign","Figma"] },
    whom:{ clients:[{n:"Artify",ind:"Creative Services",r:"Complete brand identity redesign with guidelines.",m:"Brand System Delivered"},{n:"Brandif",ind:"Branding Agency",r:"Visual identity with comprehensive guidelines.",m:"340% Recall Improvement"}], industries:["IT","Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"Strategic Foundation",d:"Rooted in business strategy, not just aesthetics."},{t:"Complete Systems",d:"Not just a logo — complete identity system."},{t:"Consistency Guaranteed",d:"Detailed guidelines ensure consistency."},{t:"Industry Experience",d:"Brands across 6 industries."},{t:"Collaborative",d:"Multiple concepts, revisions, direct collaboration."},{t:"Multi-Format",d:"Web, print, signage, social — immediate rollout."}],
    metric:{v:"340%",l:"Recall Improvement"}, related:["graphic-design","website-design","content-marketing"] },

  { id:"graphic-design", title:"Graphic Design", cat:"design", tag:"Professional Creative Design for Print, Digital & Social", pricing:"Custom Quote",
    problem:{ h:"Marketing Materials Look Amateurish", d:"Every brochure, banner, social post — different style. Materials scream 'DIY'.", pts:["Inconsistent visual style","Low-quality social graphics","Unprofessional print materials","No design system","DIY damaging brand"] },
    how:{ intro:"Professional design for print, digital, social, and advertising — brand consistency across touchpoints.",
      steps:[{t:"Creative Brief",d:"Objectives, audience, brand guidelines, requirements."},{t:"Concept & Mood Board",d:"Visual direction with references and palettes."},{t:"Design Execution",d:"Pixel-perfect across all formats."},{t:"Review & Iteration",d:"Collaborative review until perfect."},{t:"Production",d:"Print-ready files, digital exports."},{t:"Asset Management",d:"Design system for consistent future materials."}],
      tech:["Photoshop","Illustrator","InDesign","After Effects","Canva Pro"] },
    whom:{ clients:[{n:"Multiple Clients",ind:"Cross-Industry",r:"Unified visual systems across 200+ assets.",m:"200+ Assets"}], industries:["IT","Healthcare","Real Estate","Supply Chain","Education","Fintech"] },
    why:[{t:"Brand-Consistent",d:"Every design reinforces identity."},{t:"Multi-Format",d:"Print, digital, social, OOH, packaging."},{t:"Fast Turnaround",d:"Quick iteration for time-sensitive campaigns."},{t:"Creative Team",d:"Designers, animators, creative directors."},{t:"Design Systems",d:"Reusable systems saving time and money."},{t:"Quality Control",d:"Senior creative director review before delivery."}],
    metric:{v:"200+",l:"Assets Designed"}, related:["logo-branding","website-design","video-marketing"] },

  { id:"content-marketing", title:"Content Marketing", cat:"growth", tag:"Tailored Content Marketing to Boost Online Presence", pricing:"Custom Quote",
    problem:{ h:"Nobody Reads What You Publish", d:"Blogs getting 50 views, social posts zero engagement. Content investment generates zero ROI.", pts:["Blog traffic near zero","No content strategy","Content not SEO-optimized","No distribution plan","Zero leads from content"] },
    how:{ intro:"Tailored content including writing, copywriting, blog articles, SEO-optimized content with measurable growth.",
      steps:[{t:"Content Audit",d:"Analyze existing content, identify gaps."},{t:"Strategy & Calendar",d:"Topic research, keyword mapping, editorial planning."},{t:"Content Creation",d:"SEO-optimized blogs, articles, whitepapers, case studies."},{t:"Editorial Review",d:"Editing, fact-checking, brand voice consistency."},{t:"Distribution",d:"Multi-channel across website, social, email."},{t:"Performance",d:"Traffic tracking, engagement, lead attribution."}],
      tech:["SEMrush","Ahrefs","GA4","WordPress","Grammarly"] },
    whom:{ clients:[{n:"IT & Tech Clients",ind:"IT & Advertising",r:"Content strategies driving organic traffic through pillar content.",m:"67K Monthly Readers"}], industries:["IT","Healthcare","Education","Fintech"] },
    why:[{t:"SEO-First",d:"Every piece keyword-optimized."},{t:"Research-Heavy",d:"Expert content, not AI-generated fluff."},{t:"Full-Service",d:"Strategy + writing + design + distribution."},{t:"Industry Expertise",d:"Writers in IT, Healthcare, Real Estate, Education."},{t:"Measurable ROI",d:"Track traffic, engagement, leads."},{t:"Consistent Quality",d:"Multiple review layers."}],
    metric:{v:"67K",l:"Monthly Readers"}, related:["seo","social-media","lead-gen"] },

  { id:"lead-gen", title:"Lead Generation", cat:"growth", tag:"Generate Business Leads Through Social Media & Google Ads", pricing:"Custom Quote",
    problem:{ h:"Sales Team Has Nothing to Work With", d:"No predictable pipeline. Competitors capturing all online demand.", pts:["No predictable lead pipeline","Relying on cold calls","High cost per acquisition","No lead scoring","Sales-marketing misaligned"] },
    how:{ intro:"Multi-channel lead generation through LinkedIn, Google, Facebook, gated content with lead scoring.",
      steps:[{t:"Audience Research",d:"Ideal customer profiles, buying triggers."},{t:"Funnel Design",d:"Complete journey from awareness to conversion."},{t:"Campaign Launch",d:"LinkedIn, Google, Facebook campaigns."},{t:"Lead Capture",d:"Landing pages, forms, chatbots, lead magnets."},{t:"Nurture Automation",d:"Email sequences, retargeting, follow-up workflows."},{t:"Optimization",d:"Lead quality scoring, conversion tracking."}],
      tech:["Google Ads","LinkedIn Ads","Facebook Ads","HubSpot","Mailchimp"] },
    whom:{ clients:[{n:"JJ Plastalloy",ind:"Manufacturing — B2B",r:"LinkedIn marketing, PPC generating leads for plastic manufacturing.",m:"200K+ Customers Reached"}], industries:["IT","Healthcare","Real Estate","Supply Chain","Education","Fintech"] },
    why:[{t:"Multi-Channel",d:"LinkedIn + Google + Facebook + Content."},{t:"Quality Over Quantity",d:"Qualified leads your team can close."},{t:"B2B Expertise",d:"Proven for manufacturing, IT, healthcare."},{t:"Full Funnel",d:"Capture + nurture + conversion."},{t:"Transparent",d:"Clear CPL, conversion rates, ROI."},{t:"Sales Alignment",d:"We match lead quality to your needs."}],
    metric:{v:"200K+",l:"Customers Reached"}, related:["google-ads","linkedin-marketing","ppc"] },

  { id:"orm", title:"Reputation Management", cat:"growth", tag:"Boost Visibility, Recognition & Reputation Online", pricing:"Custom Quote",
    problem:{ h:"Negative Content Destroying Trust", d:"Negative reviews ranking for your brand name. Prospects lose trust before speaking to you.", pts:["Negative reviews ranking #1","Poor Google ratings","No review management","Competitor attacks","No positive content strategy"] },
    how:{ intro:"Digital media to boost visibility, recognition & reputation through proactive content and review management.",
      steps:[{t:"Reputation Audit",d:"Google results, review sites, social mentions."},{t:"Suppression",d:"Push negatives down through positive content."},{t:"Review Management",d:"Systematic positive reviews across platforms."},{t:"Content Creation",d:"Press releases, testimonials, brand content."},{t:"Monitoring",d:"24/7 brand mention monitoring."},{t:"Crisis Response",d:"Rapid response plans for threats."}],
      tech:["Google Alerts","Mention","Review Tools","SEO Tools","PR Distribution"] },
    whom:{ clients:[{n:"Healthcare Clients",ind:"Healthcare",r:"Reputation recovery and positive content strategy.",m:"4.7★ Rating"}], industries:["Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"Proactive + Reactive",d:"Build positive AND respond to negatives."},{t:"SEO-Powered",d:"We actually move search results."},{t:"Multi-Platform",d:"Google, Facebook, Glassdoor covered."},{t:"24/7 Monitoring",d:"Real-time alerts."},{t:"Transparent Metrics",d:"Ratings, positions, sentiment scores."},{t:"Long-Term",d:"Building a reputation fortress."}],
    metric:{v:"4.7★",l:"Google Rating"}, related:["seo","content-marketing","facebook-marketing"] },

  { id:"facebook-marketing", title:"Facebook Marketing", cat:"social", tag:"Posts, Management & Promotion for Facebook Growth", pricing:"Custom Quote",
    problem:{ h:"Facebook Page Is a Ghost Town", d:"50K followers, 50 see each post. Organic reach dead. Zero business return.", pts:["Near-zero organic reach","Low engagement","No community","Content not driving traffic","No Groups strategy"] },
    how:{ intro:"Video-first content, management & promotion driving real business results.",
      steps:[{t:"Page Audit",d:"Performance, demographics, content effectiveness."},{t:"Content Strategy",d:"Video-first: Reels, Lives, Stories, posts."},{t:"Community Management",d:"Active engagement, Facebook Groups."},{t:"Organic Growth",d:"Hashtags, share optimization, viral frameworks."},{t:"Paid Boost",d:"Strategic boosting of top content."},{t:"Reporting",d:"Weekly: reach, engagement, traffic."}],
      tech:["Meta Business Suite","Creator Studio","Canva","Adobe Suite"] },
    whom:{ clients:[{n:"Healthcare & Retail",ind:"Multiple",r:"Video-first content driving organic reach improvement.",m:"15K+ Avg Reach"}], industries:["Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"Video-First",d:"Facebook rewards video — built around it."},{t:"Community",d:"Engaged communities, not just follower counts."},{t:"Content Creation",d:"Designers, writers, video editors."},{t:"Organic + Paid",d:"Strategic combination for max ROI."},{t:"Real Metrics",d:"Traffic and leads, not just likes."},{t:"Daily Management",d:"Consistent posting and care."}],
    metric:{v:"15K+",l:"Avg Post Reach"}, related:["facebook-ads","instagram-marketing","content-marketing"] },

  { id:"instagram-marketing", title:"Instagram Marketing", cat:"social", tag:"Reels, Stories & Shoppable Content for Growth", pricing:"Custom Quote",
    problem:{ h:"Beautiful Grid, Zero Business", d:"Instagram looks great but generates zero revenue. No strategy connecting content to outcomes.", pts:["No revenue from Instagram","Low engagement","No Reels strategy","No shoppable integration","Stagnant growth"] },
    how:{ intro:"Reels creation, management with shoppable posts and engagement-first strategy.",
      steps:[{t:"Profile Optimization",d:"Bio, highlights, link strategy."},{t:"Content Strategy",d:"Reels-first with carousel, story, static mix."},{t:"Creation",d:"Professional content with trending formats."},{t:"Engagement Growth",d:"Collab posts, micro-influencer partnerships."},{t:"Shopping Setup",d:"Instagram Shopping, product tags."},{t:"Analytics",d:"Performance tracking, continuous optimization."}],
      tech:["Meta Business Suite","Later","Canva","Reels Editor"] },
    whom:{ clients:[{n:"E-Commerce & Lifestyle",ind:"Retail",r:"Instagram driving significant e-commerce revenue.",m:"28% Revenue from IG"}], industries:["Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"Reels Expertise",d:"Hook, format, audio, timing mastery."},{t:"Revenue-Focused",d:"Instagram as a revenue channel."},{t:"Creative Excellence",d:"Stands out in crowded feeds."},{t:"Influencer Network",d:"Micro-influencer partnerships."},{t:"Daily Management",d:"Posts, stories, DMs — fully managed."},{t:"Transparent Results",d:"Followers, engagement, revenue tracked."}],
    metric:{v:"28%",l:"Revenue from Social"}, related:["instagram-ads","facebook-marketing","video-marketing"] },

  { id:"linkedin-marketing", title:"LinkedIn Marketing", cat:"social", tag:"Thought Leadership & B2B Lead Generation", pricing:"Custom Quote",
    problem:{ h:"Invisible on #1 B2B Platform", d:"200 followers, no posts. Competitors generating 50+ inbound leads/month.", pts:["Dead company page","No executive branding","Zero inbound","No employee advocacy","Competitors dominating"] },
    how:{ intro:"Executive branding, company page optimization, employee advocacy driving B2B leads.",
      steps:[{t:"Profile Optimization",d:"Company + executive + employee profiles."},{t:"Content Strategy",d:"Thought leadership, industry insights."},{t:"Content Creation",d:"Posts, articles, carousels, video."},{t:"Engagement",d:"Comments, connections, groups."},{t:"Employee Advocacy",d:"Amplify company content."},{t:"Lead Tracking",d:"Inbound leads, connections, inquiries."}],
      tech:["LinkedIn Business","Sales Navigator","Shield Analytics"] },
    whom:{ clients:[{n:"JJ Plastalloy",ind:"Manufacturing — B2B",r:"LinkedIn marketing reaching manufacturing buyers.",m:"200K+ Reached"}], industries:["IT","Supply Chain","Fintech","Real Estate"] },
    why:[{t:"B2B Expertise",d:"Content speaks to decision-makers."},{t:"Executive Branding",d:"CEO/founders as thought leaders."},{t:"Article Marketing",d:"Long-form establishing authority."},{t:"Employee Advocacy",d:"Systematic amplification."},{t:"Lead Attribution",d:"Track actual business inquiries."},{t:"Proven Results",d:"200K+ customers reached."}],
    metric:{v:"200K+",l:"Customers Reached"}, related:["linkedin-ads","lead-gen","content-marketing"] },

  { id:"twitter-marketing", title:"X (Twitter) Marketing", cat:"social", tag:"Real-Time Brand Voice & Thought Leadership on X", pricing:"Custom Quote",
    problem:{ h:"No Voice in Real-Time Conversations", d:"Industry conversations happen without you. Trending topics go to competitors.", pts:["No presence on X","Missing trends","Zero real-time strategy","No thought leadership","Competitors dominating"] },
    how:{ intro:"X presence with rapid-response content, trending participation, and thought leadership.",
      steps:[{t:"Voice Setup",d:"Brand voice guidelines, profile optimization."},{t:"Content Calendar",d:"Scheduled + real-time trending content."},{t:"Real-Time Monitoring",d:"Industry trends, mentions daily."},{t:"Engagement",d:"Conversations, threads, discussions."},{t:"Community",d:"Follower growth, influencer connections, Spaces."},{t:"Performance",d:"Impressions, engagement, traffic."}],
      tech:["X Analytics","TweetDeck","Hootsuite","Trend Tools"] },
    whom:{ clients:[{n:"IT & Media",ind:"IT & Advertising",r:"X presence driving monthly impressions and thought leadership.",m:"1.2M Impressions"}], industries:["IT","Fintech","Education"] },
    why:[{t:"Real-Time",d:"Content in hours, capturing moments."},{t:"Brand Voice",d:"Authentic voice building recognition."},{t:"Thought Leadership",d:"Executives as industry voices."},{t:"Crisis Ready",d:"Rapid response capability."},{t:"Data-Driven",d:"Optimize times, formats, topics."},{t:"Engagement Focus",d:"Active participation, not just posting."}],
    metric:{v:"1.2M",l:"Monthly Impressions"}, related:["twitter-ads","content-marketing","orm"] },

  { id:"video-marketing", title:"Video Marketing", cat:"social", tag:"Videography, Animation & Video Marketing Services", pricing:"Custom Quote",
    problem:{ h:"Competitors Winning the Video War", d:"Video gets 3-10× more engagement but you're stuck with static images.", pts:["No video content","No YouTube presence","Missing Reels trend","No video testimonials","Text-only marketing"] },
    how:{ intro:"End-to-end videography, animation, and video marketing — brand films, explainers, testimonials, Reels.",
      steps:[{t:"Video Strategy",d:"Content types, platforms, distribution."},{t:"Pre-Production",d:"Scripting, storyboarding, planning."},{t:"Production",d:"Professional videography, direction."},{t:"Post-Production",d:"Editing, motion graphics, animation, sound."},{t:"Distribution",d:"YouTube, Instagram, Facebook, LinkedIn."},{t:"Performance",d:"Views, watch time, conversions."}],
      tech:["Premiere Pro","After Effects","DaVinci Resolve","Final Cut"] },
    whom:{ clients:[{n:"Healthcare & Education",ind:"Multiple",r:"Video strategy generating significantly more leads.",m:"4× More Leads"}], industries:["Healthcare","Education","IT","Fintech"] },
    why:[{t:"End-to-End",d:"Strategy through distribution — all in-house."},{t:"Multi-Format",d:"Brand films, explainers, Reels, YouTube."},{t:"Animation",d:"2D/3D animation, motion graphics."},{t:"Platform-Optimized",d:"Formatted for each platform."},{t:"Creative Team",d:"Videographers, editors, animators."},{t:"SEO-Optimized",d:"YouTube SEO, schema for discovery."}],
    metric:{v:"4×",l:"More Leads via Video"}, related:["youtube-ads","instagram-marketing","facebook-marketing"] },

  { id:"medium", title:"Medium Marketing", cat:"social", tag:"Thought Leadership Articles Building Industry Authority", pricing:"Custom Quote",
    problem:{ h:"Expertise Never Reaches Your Audience", d:"Deep knowledge trapped inside. No thought leadership, no content platform strategy.", pts:["Zero thought leadership","Expertise stays internal","No content platform","Competitors publishing","No inbound from content"] },
    how:{ intro:"Medium publications with expert articles, SEO-optimized content driving traffic and authority.",
      steps:[{t:"Publication Setup",d:"Medium publication with branding."},{t:"Content Strategy",d:"Topic research, keyword alignment."},{t:"Expert Writing",d:"Research-heavy articles."},{t:"Publishing",d:"Strategic timing, distribution."},{t:"Engagement",d:"Community building, follower growth."},{t:"Traffic Analysis",d:"Views, reads, referral traffic."}],
      tech:["Medium","Google Analytics","SEO Tools"] },
    whom:{ clients:[{n:"IT & SaaS",ind:"IT & Advertising",r:"Medium publications with consistent readership.",m:"10K+ Avg Reads"}], industries:["IT","Fintech","Education"] },
    why:[{t:"Expert Writers",d:"Industry knowledge, not generic."},{t:"SEO Aligned",d:"Articles rank on Google too."},{t:"Traffic Driving",d:"Strategic CTAs to your website."},{t:"Authority Building",d:"Industry thought leader positioning."},{t:"Consistent Publishing",d:"Regular cadence building momentum."},{t:"Analytics",d:"Reads, engagement, referrals tracked."}],
    metric:{v:"10K+",l:"Avg Article Reads"}, related:["content-marketing","linkedin-marketing","seo"] },

  { id:"quora", title:"Quora Marketing", cat:"social", tag:"Capture High-Intent Buyers with Expert Answers", pricing:"Custom Quote",
    problem:{ h:"Competitors Answering Your Customers' Questions", d:"Prospects asking about your industry on Quora — competitors building trust, capturing leads.", pts:["Zero Quora presence","Competitors answering","Missing high-intent traffic","No expert positioning","Losing trust opportunities"] },
    how:{ intro:"Strategic Quora presence with expert answers, space management, and targeted campaigns.",
      steps:[{t:"Topic Research",d:"High-volume relevant questions."},{t:"Profile Setup",d:"Expert profiles with credentials."},{t:"Answer Strategy",d:"Detailed, valuable expert answers."},{t:"Space Management",d:"Community around your topics."},{t:"Traffic Optimization",d:"Strategic links to your website."},{t:"Performance",d:"Views, upvotes, traffic, conversions."}],
      tech:["Quora Business","Google Analytics","SEO Tools"] },
    whom:{ clients:[{n:"IT & Education",ind:"IT & Education",r:"Systematic answer strategy with high conversion.",m:"3.2M Answer Views"}], industries:["IT","Education","Healthcare"] },
    why:[{t:"High-Intent",d:"Quora users actively researching."},{t:"Expert Answers",d:"Helpful, not spammy content."},{t:"Long-Term Traffic",d:"Answers rank on Google for years."},{t:"Trust Building",d:"Expert builds trust before visit."},{t:"Conversion Tracking",d:"Track leads from Quora."},{t:"Systematic",d:"Topic selection by search volume."}],
    metric:{v:"3.2M",l:"Answer Views"}, related:["content-marketing","seo","lead-gen"] },

  { id:"google-ads", title:"Google Ads", cat:"advertising", tag:"Boost Visibility, Generate Leads & E-Commerce Sales", pricing:"Ad Spend + Management",
    problem:{ h:"Burning Ad Budget with Zero Returns", d:"Spending lakhs with terrible ROAS. Irrelevant clicks, broken tracking, bad landing pages.", pts:["Low/negative ROAS","High CPC, poor quality scores","No conversion tracking","Landing pages not optimized","Budget on irrelevant keywords"] },
    how:{ intro:"Precision keyword targeting, smart bidding, conversion-optimized landing pages for maximum ROAS.",
      steps:[{t:"Account Audit",d:"Campaigns, keywords, ads, tracking review."},{t:"Strategy & Structure",d:"Architecture for max quality scores."},{t:"Keyword Research",d:"Extensive keywords + negative keyword lists."},{t:"Ad Creation",d:"Responsive search ads, extensions, A/B testing."},{t:"Landing Page CRO",d:"Conversion-focused pages matched to intent."},{t:"Bid Management",d:"Smart bidding with continuous optimization."},{t:"Reporting",d:"Weekly/monthly ROAS, CPA, revenue tracking."}],
      tech:["Google Ads","GA4","GTM","Unbounce","Optmyzr"] },
    whom:{ clients:[{n:"Fintech & Education",ind:"Multiple",r:"Google Ads achieving double-digit ROAS.",m:"Double-digit ROAS"}], industries:["IT","Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"ROAS-Focused",d:"Optimize for return, not impressions."},{t:"Tracking First",d:"GA4, GTM setup before spending."},{t:"Landing Page CRO",d:"Optimize where ads send people."},{t:"Negative Keywords",d:"Rigorous waste elimination."},{t:"Transparent",d:"See where every rupee goes."},{t:"Continuous",d:"Weekly cycles, never 'set and forget'."}],
    metric:{v:"2×+",l:"ROAS Improvement"}, related:["ppc","display","youtube-ads"] },

  { id:"facebook-ads", title:"Facebook Advertising", cat:"advertising", tag:"Facebook Ads for Visibility, Leads & Brand Recognition", pricing:"Ad Spend + Management",
    problem:{ h:"Facebook Ads Eating Budget", d:"High CPL, creative fatigue, wrong audiences. Spend increasing, results declining.", pts:["High cost per lead","Creative fatigue","Wrong audience","No retargeting","No conversion tracking"] },
    how:{ intro:"UGC-first creative, layered audiences, automated optimization for lead quality.",
      steps:[{t:"Audience Research",d:"Personas, interest layering, lookalikes."},{t:"Creative Strategy",d:"UGC, video-first, carousels tested."},{t:"Funnel Design",d:"Awareness → retargeting → conversion."},{t:"Campaign Launch",d:"Structured setup with attribution."},{t:"Optimization",d:"Daily monitoring, automated rules."},{t:"Scaling",d:"Systematic scaling maintaining ROAS."}],
      tech:["Meta Ads Manager","Meta Pixel","Conversions API"] },
    whom:{ clients:[{n:"Real Estate & Fintech",ind:"Multiple",r:"Significant CPL reduction and lead quality improvement.",m:"60% CPL Reduction"}], industries:["Real Estate","Healthcare","Education","Fintech"] },
    why:[{t:"Creative-First",d:"Creative is 80% of Facebook success."},{t:"Full-Funnel",d:"Awareness + consideration + conversion."},{t:"Audience Expertise",d:"Advanced layering and lookalikes."},{t:"Daily Optimization",d:"Active daily management."},{t:"Conversions API",d:"Accurate post-iOS 14 tracking."},{t:"Transparent Spend",d:"Detailed budget breakdown."}],
    metric:{v:"60%",l:"CPL Reduction"}, related:["facebook-marketing","instagram-ads","lead-gen"] },

  { id:"instagram-ads", title:"Instagram Advertising", cat:"advertising", tag:"Precision Instagram Ads for Leads & Conversions", pricing:"Ad Spend + Management",
    problem:{ h:"Instagram Ads Reaching Wrong People", d:"Spending on ads reaching teenagers when selling B2B. Wrong audience, wasted budget.", pts:["Wrong audience","Low conversions","No Reels ads","Creative underperforming","No shopping integration"] },
    how:{ intro:"Precision targeting with platform-native creative and systematic testing.",
      steps:[{t:"Audience Definition",d:"Demographics, interests, behaviors."},{t:"Creative Production",d:"Native Reels, stories, feed ads."},{t:"Campaign Structure",d:"Awareness, traffic, conversion campaigns."},{t:"Shopping Integration",d:"Catalog ads, dynamic retargeting."},{t:"A/B Testing",d:"Systematic creative and audience testing."},{t:"Optimization",d:"Daily optimization, weekly reports."}],
      tech:["Meta Ads Manager","Instagram Shopping","Analytics"] },
    whom:{ clients:[{n:"D2C & Retail",ind:"E-Commerce",r:"Precision targeting achieving conversion lifts.",m:"340% Conversion Lift"}], industries:["Healthcare","Real Estate","Education","Fintech"] },
    why:[{t:"Reels Ads",d:"Vertical video that feels native."},{t:"Shopping Ads",d:"Full product catalog integration."},{t:"Precise Targeting",d:"Interest layering for right audience."},{t:"Creative Testing",d:"Systematic A/B identifying winners."},{t:"Cross-Platform",d:"Coordinated with Facebook campaigns."},{t:"Performance Focus",d:"Optimize for conversions and ROAS."}],
    metric:{v:"340%",l:"Conversion Lift"}, related:["instagram-marketing","facebook-ads","ppc"] },

  { id:"linkedin-ads", title:"LinkedIn Advertising", cat:"advertising", tag:"Target Decision-Makers & Generate B2B Leads", pricing:"Ad Spend + Management",
    problem:{ h:"Premium Platform, Zero Results", d:"₹800+ per click, zero bookings. Most expensive platform, least results.", pts:["Extremely high CPC","Zero conversions","Wrong targeting","No lead gen forms","No retargeting funnel"] },
    how:{ intro:"Precise job-title targeting, lead gen forms, ABM campaigns for B2B pipeline.",
      steps:[{t:"ICP Definition",d:"Job titles, company size, industry, seniority."},{t:"Campaign Structure",d:"Sponsored content, InMail, lead gen forms."},{t:"Creative Strategy",d:"B2B creative for decision-maker pain points."},{t:"Lead Gen Forms",d:"Pre-filled forms reducing friction."},{t:"ABM Integration",d:"Account-Based campaigns targeting companies."},{t:"CRM Integration",d:"Automatic lead delivery with scoring."}],
      tech:["LinkedIn Campaign Manager","Sales Navigator","CRM"] },
    whom:{ clients:[{n:"IT & SaaS",ind:"IT & Advertising",r:"Efficient cost per demo for B2B software.",m:"₹2.1K Cost Per Demo"}], industries:["IT","Supply Chain","Fintech"] },
    why:[{t:"B2B Specialists",d:"Understand LinkedIn's premium audience."},{t:"Job Title Targeting",d:"Reach actual decision-makers."},{t:"Lead Gen Forms",d:"Pre-filled forms boost conversion 3-5×."},{t:"ABM Capability",d:"Target specific companies."},{t:"Cost Management",d:"Strategies managing premium pricing."},{t:"Pipeline Attribution",d:"Track to pipeline and revenue."}],
    metric:{v:"₹2.1K",l:"Cost Per Demo"}, related:["linkedin-marketing","lead-gen","google-ads"] },

  { id:"twitter-ads", title:"X (Twitter) Advertising", cat:"advertising", tag:"X Ads for Visibility, Engagement & Conversions", pricing:"Ad Spend + Management",
    problem:{ h:"X Campaigns Getting Zero Traction", d:"Promoted tweets: impressions but no engagement, clicks, or conversions.", pts:["Low engagement","No conversion tracking","Wrong targeting","Creative underperforming","No strategy"] },
    how:{ intro:"Trend-aligned campaigns with conversion optimization.",
      steps:[{t:"Objectives",d:"Awareness, traffic, or conversions."},{t:"Audience Building",d:"Interest, lookalike, keyword targeting."},{t:"Creative",d:"Promoted tweets, video ads, carousels."},{t:"Management",d:"Daily monitoring, bid optimization."},{t:"Trend Integration",d:"Trend-jacking and timely campaigns."},{t:"Reporting",d:"Engagement rate, CTR, conversions."}],
      tech:["X Ads Manager","X Analytics","Conversion Tracking"] },
    whom:{ clients:[{n:"Media & Tech",ind:"IT",r:"High engagement rates and sign-ups.",m:"4.8% Engagement Rate"}], industries:["IT","Fintech","Education"] },
    why:[{t:"Trend Expertise",d:"Ads riding trending conversations."},{t:"Engagement Focus",d:"Creative designed to stop scrolling."},{t:"Real-Time",d:"Agile daily management."},{t:"Conversion Tracking",d:"Track to business outcomes."},{t:"Cost Efficient",d:"Lower CPMs maximized."},{t:"Integrated",d:"Coordinated with organic strategy."}],
    metric:{v:"4.8%",l:"Engagement Rate"}, related:["twitter-marketing","facebook-ads","ppc"] },

  { id:"youtube-ads", title:"YouTube Advertising", cat:"advertising", tag:"YouTube Ads for Visibility, Leads & Brand Recognition", pricing:"Ad Spend + Management",
    problem:{ h:"YouTube Ads Skipped in 5 Seconds", d:"Pre-rolls with 6% view-through. People skip before your brand appears.", pts:["Low view-through","Ads skipped instantly","No conversion tracking","Wrong audience","No creative testing"] },
    how:{ intro:"Hook-optimized creative with precision audience targeting.",
      steps:[{t:"Audience Strategy",d:"Interest, demographic, custom intent audiences."},{t:"Creative Framework",d:"5-second hook optimization."},{t:"Campaign Types",d:"TrueView, bumpers, discovery, shopping."},{t:"Placement Targeting",d:"Topic, channel, video-level targeting."},{t:"Remarketing",d:"Sequential video remarketing."},{t:"Measurement",d:"VTR, brand lift, conversions."}],
      tech:["Google Ads (YouTube)","YouTube Analytics","GTM"] },
    whom:{ clients:[{n:"Healthcare & Education",ind:"Multiple",r:"Hook-first framework achieving high VTR.",m:"3× Lead Increase"}], industries:["Healthcare","Education","IT","Fintech"] },
    why:[{t:"Hook-First",d:"5-second framework past skip button."},{t:"Full Formats",d:"TrueView, bumpers, discovery, shorts."},{t:"Audience Precision",d:"Custom intent based on search."},{t:"Sequential",d:"Brand story across touchpoints."},{t:"In-House Video",d:"Ads created for YouTube."},{t:"Cross-Platform",d:"Integrated with Google Ads."}],
    metric:{v:"3×",l:"Lead Increase"}, related:["video-marketing","google-ads","display"] },

  { id:"display", title:"Display Marketing", cat:"advertising", tag:"Content Media Reach for Visibility & Recognition", pricing:"Ad Spend + Management",
    problem:{ h:"Display Ads = Expensive Wallpaper", d:"Millions of impressions, near-zero clicks. Banners nobody notices.", pts:["CTR below 0.1%","Banner blindness","No retargeting","Wrong placements","No creative testing"] },
    how:{ intro:"Dynamic creative optimization, contextual targeting, retargeting that converts.",
      steps:[{t:"Audience Mapping",d:"Demographics, interests, behavioral targeting."},{t:"Placement Strategy",d:"Contextual, topic, managed placements."},{t:"Creative Design",d:"Responsive ads, HTML5, dynamic creative."},{t:"Retargeting",d:"Visitor retargeting with frequency capping."},{t:"Bid Optimization",d:"Smart bidding with CPA targets."},{t:"Reporting",d:"View-through conversions, CTR, CPA."}],
      tech:["Google Display Network","DV360","Google Ads"] },
    whom:{ clients:[{n:"IT & Advertising",ind:"IT",r:"Display campaigns with significant conversion improvements.",m:"6× Conversion Increase"}], industries:["IT","Healthcare","Real Estate","Education"] },
    why:[{t:"Dynamic Creative",d:"Ads adapting to each viewer."},{t:"Smart Retargeting",d:"Sequential messaging to bring back visitors."},{t:"Contextual",d:"Ads on relevant websites."},{t:"Brand Safety",d:"Exclude inappropriate placements."},{t:"View-Through",d:"Measure full post-view impact."},{t:"Integrated",d:"Coordinated with search, social, video."}],
    metric:{v:"6×",l:"Conversion Increase"}, related:["google-ads","ppc","youtube-ads"] },

  { id:"ppc", title:"Pay Per Click (PPC)", cat:"advertising", tag:"Holistic PPC Across Google, Social & YouTube", pricing:"Ad Spend + Management",
    problem:{ h:"PPC Budget Going Down the Drain", d:"Paying for clicks that never convert. Landing pages, tracking, funnels — all broken.", pts:["High CPA","No unified strategy","Landing pages failing","Tracking broken","No platform coordination"] },
    how:{ intro:"Holistic PPC across Google, Facebook, Instagram, LinkedIn, YouTube with CRO and unified tracking.",
      steps:[{t:"PPC Audit",d:"Review all campaigns for waste."},{t:"Unified Strategy",d:"Cross-platform budget allocation."},{t:"Landing Page CRO",d:"Conversion optimization of destinations."},{t:"Tracking Setup",d:"GA4, GTM, pixel, server-side attribution."},{t:"Management",d:"Daily optimization across platforms."},{t:"Reporting",d:"Unified CPA, ROAS, pipeline dashboard."}],
      tech:["Google Ads","Meta Ads","LinkedIn Ads","GA4","GTM","Unbounce"] },
    whom:{ clients:[{n:"Cross-Industry",ind:"Multiple",r:"Holistic PPC achieving CPA reduction.",m:"62% CPA Reduction"}], industries:["IT","Healthcare","Real Estate","Supply Chain","Education","Fintech"] },
    why:[{t:"Cross-Platform",d:"Unified strategy, not siloed."},{t:"CRO Included",d:"Optimize landing pages, not just ads."},{t:"Tracking Excellence",d:"Proper setup before spending."},{t:"Budget Optimization",d:"Dynamic allocation to best performers."},{t:"Flat-Fee",d:"Focused on ROAS, not % of spend."},{t:"Weekly Strategy",d:"Active management with calls."}],
    metric:{v:"62%",l:"CPA Reduction"}, related:["google-ads","facebook-ads","lead-gen"] },
];

const CATS = { design:"var(--accent)", development:"var(--blue)", growth:"var(--green)", social:"var(--pink)", advertising:"var(--orange)" };
const CAT_LABELS = { design:"Design", development:"Development", growth:"Growth", social:"Social Media", advertising:"Advertising" };

// ─── HOOKS ───
function useVis(t=0.08){const r=useRef(null);const[v,s]=useState(false);useEffect(()=>{const e=r.current;if(!e)return;const o=new IntersectionObserver(([x])=>{if(x.isIntersecting){s(true);o.disconnect()}},{threshold:t});o.observe(e);return()=>o.disconnect()},[t]);return[r,v]}
function R({children,d=0,c=""}){const[r,v]=useVis();return<div ref={r} className={c} style={{opacity:v?1:0,transform:v?"translateY(0)":"translateY(24px)",transition:`all .6s cubic-bezier(.16,1,.3,1) ${d}s`}}>{children}</div>}

// ─── BREADCRUMB ───
function Breadcrumb({items, go}){
  return(
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((item, i) => (
        <span key={i} className="breadcrumb__item">
          {i > 0 && <span className="breadcrumb__sep">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M5 3l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
          </span>}
          {item.link ? (
            <button className="breadcrumb__link" onClick={() => go(item.link)}>{item.label}</button>
          ) : (
            <span className="breadcrumb__current">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}

// ─── NAV ───
function Nav({pg,go}){
  const[s,setS]=useState(false);const[o,setO]=useState(false);
  useEffect(()=>{const h=()=>setS(window.scrollY>40);window.addEventListener("scroll",h);return()=>window.removeEventListener("scroll",h)},[]);
  const items=[{id:"home",l:"Home"},{id:"services",l:"Solutions"},{id:"pricing",l:"Pricing"},{id:"resources",l:"Resources"},{id:"about",l:"About"},{id:"location",l:"Location"},{id:"contact",l:"Contact"}];
  const isActive = (id) => pg === id || (pg.startsWith("svc-") && id === "services");
  return(
    <header className={`nv ${s?"nv--s":""}`}>
      <div className="nv__i">
        <div className="nv__logo" onClick={()=>go("home")}>
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" style={{marginRight:6,verticalAlign:"middle"}}><polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="none" stroke="#D4A843" strokeWidth="1.5"/><polygon points="14,6 22,10 22,18 14,22 6,18 6,10" fill="rgba(212,168,67,.15)" stroke="#D4A843" strokeWidth="1"/></svg>
          AMS<span>Digital</span>
        </div>
        <nav className="nv__lks">{items.map(n=><button key={n.id} className={`nv__lk ${isActive(n.id)?"nv__lk--a":""}`} onClick={()=>go(n.id)}>{n.l}</button>)}</nav>
        <a href="tel:+919667540071" className="nv__cta">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{marginRight:4,verticalAlign:"middle"}}><path d="M5.5 2.5l-2 2c-.3.3-.5 2.2 3 5.7s5.4 3.3 5.7 3l2-2-2.5-2.5-1.5 1-3.2-3.2 1-1.5L5.5 2.5z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round"/></svg>
          {CO.phone}
        </a>
        <button className="nv__mb" onClick={()=>setO(!o)}><span className={o?"hm hm--o":"hm"}/></button>
      </div>
      {o&&<div className="nv__dd">{items.map(n=><button key={n.id} className="nv__dd-l" onClick={()=>{go(n.id);setO(false)}}>{n.l}</button>)}</div>}
    </header>
  );
}

// ─── SERVICE DETAIL PAGE ───
function ServiceDetailPage({svc, go}){
  const s = svc;
  const related = SERVICES.filter(x => (s.related || []).includes(x.id));
  const IconComp = SVC_ICONS[s.id] || GFX.seoIcon;
  return(
    <div className="svc-page">
      <section className="svc-hero" style={{"--cat":CATS[s.cat]}}>
        {GFX.glow(CATS[s.cat] === "var(--accent)" ? "#D4A843" : CATS[s.cat] === "var(--blue)" ? "#4A8FD9" : CATS[s.cat] === "var(--green)" ? "#3EBF6A" : CATS[s.cat] === "var(--pink)" ? "#D94FA8" : "#D98F3E", "80%", "30%", "45%")}
        {GFX.grid(0.03)}
        <div className="container" style={{position:"relative",zIndex:1}}>
          <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Solutions",link:"services"},{label:s.title}]} go={go}/></R>
          <R d={.05}><span className="svc-cat-badge">{CAT_LABELS[s.cat] || s.cat}</span></R>
          <R d={.1}><div className="svc-hero__icon-wrap"><IconComp /></div></R>
          <R d={.15}><h1 className="svc-hero__h1">{s.title}</h1></R>
          <R d={.2}><p className="svc-hero__tag">{s.tag}</p></R>
          <R d={.25}><div className="svc-hero__metric"><span className="svc-hero__metric-v">{s.metric.v}</span><span className="svc-hero__metric-l">{s.metric.l}</span></div></R>
          {s.pricing && <R d={.3}><div className="svc-hero__price">{s.pricing}</div></R>}
        </div>
      </section>

      <section className="section" id="problem">
        <div className="container">
          <R><div className="svc-section-num">01</div>
            <div className="ey"><span className="el"/>What Problem We Solve</div>
            <h2 className="sh"><em>{s.problem.h}</em></h2>
            <p className="sp" style={{maxWidth:700}}>{s.problem.d}</p></R>
          <R d={.1}><div className="pain-grid">{s.problem.pts.map((p,i)=>(
            <div key={i} className="pain-item">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="pain-icon"><circle cx="9" cy="9" r="8" stroke="#D94F3E" strokeWidth="1.5"/><path d="M6 6l6 6M12 6l-6 6" stroke="#D94F3E" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <span>{p}</span>
            </div>
          ))}</div></R>
        </div>
      </section>

      <section className="section section--dk" id="how">
        {GFX.circuit()}
        <div className="container" style={{position:"relative",zIndex:1}}>
          <R><div className="svc-section-num">02</div>
            <div className="ey"><span className="el"/>How We Solve It</div>
            <h2 className="sh">Our Proven <em>Process</em></h2>
            <p className="sp" style={{maxWidth:700}}>{s.how.intro}</p></R>
          <div className="process-grid">{s.how.steps.map((st,i)=>(
            <R key={i} d={i*.04}><div className="process-card">
              <div className="process-num-wrap">
                <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="18" stroke="rgba(212,168,67,.15)" strokeWidth="1"/><text x="20" y="24" textAnchor="middle" fill="rgba(212,168,67,.5)" fontSize="14" fontFamily="Playfair Display">{String(i+1).padStart(2,"0")}</text></svg>
              </div>
              <h3 className="process-t">{st.t}</h3>
              <p className="process-d">{st.d}</p>
            </div></R>
          ))}</div>
          {s.how.tech && <R d={.3}><div className="tech-row">
            <span className="tech-label">Tools & Tech:</span>
            {s.how.tech.map((t,i)=><span key={i} className="tech-tag">{t}</span>)}
          </div></R>}
        </div>
      </section>

      <section className="section" id="whom">
        <div className="container">
          <R><div className="svc-section-num">03</div>
            <div className="ey"><span className="el"/>For Whom We Solved</div>
            <h2 className="sh">Real Clients. <em>Real Results.</em></h2></R>
          <div className="client-grid">{s.whom.clients.map((c,i)=>(
            <R key={i} d={i*.05}><div className="client-card">
              <div className="client-card__head">
                <h3>{c.n}</h3><span className="client-card__ind">{c.ind}</span>
              </div>
              <p className="client-card__r">{c.r}</p>
              <div className="client-card__metric">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{marginRight:6,flexShrink:0}}><path d="M4 16l4-6 4 3 4-9" stroke="#3EBF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <span className="client-card__mv">{c.m}</span>
              </div>
            </div></R>
          ))}</div>
          <R d={.2}><div className="industries-row">
            <span className="ind-label">Industries Served:</span>
            {s.whom.industries.map((ind,i)=><span key={i} className="ind-tag">{ind}</span>)}
          </div></R>
        </div>
      </section>

      <section className="section section--dk" id="why">
        <div className="container">
          <R><div className="svc-section-num">04</div>
            <div className="ey"><span className="el"/>Why AMSDigital Is Best</div>
            <h2 className="sh">Why Our {s.title} <em>Services Stand Out</em></h2></R>
          <div className="why-grid">{s.why.map((w,i)=>(
            <R key={i} d={i*.04}><div className="why-card">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" className="why-check"><circle cx="14" cy="14" r="12" stroke="#3EBF6A" strokeWidth="1.5"/><path d="M9 14l4 4 6-8" stroke="#3EBF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
              <h3>{w.t}</h3><p>{w.d}</p>
            </div></R>
          ))}</div>
        </div>
      </section>

      <section className="section svc-cta-sec">
        <div className="container" style={{textAlign:"center"}}>
          <R>
            {GFX.diamond()}
            <h2 className="sh" style={{maxWidth:600,margin:"20px auto 14px"}}>Ready to Solve Your <em>{s.title}</em> Challenge?</h2>
            <p className="sp" style={{maxWidth:500,margin:"0 auto 28px"}}>Free 30-minute consultation. We'll diagnose your problem and propose a solution — no obligation.</p>
            <div style={{display:"flex",gap:12,justifyContent:"center",flexWrap:"wrap"}}>
              <a href={`tel:${CO.phone}`} className="btn btn--p">Call {CO.phone}</a>
              <button className="btn btn--g" onClick={()=>go("contact")}>Get Free Proposal →</button>
            </div>
          </R>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section">
          <div className="container">
            <R><div className="ey"><span className="el"/>Related Solutions</div>
              <h2 className="sh" style={{fontSize:"clamp(20px,3vw,32px)"}}>Explore More <em>Solutions</em></h2></R>
            <div className="related-grid">{related.map((r,i)=>{
              const RI = SVC_ICONS[r.id] || GFX.seoIcon;
              return(
                <R key={r.id} d={i*.05}><div className="related-card" onClick={()=>go("svc-"+r.id)}>
                  <div className="related-icon-wrap"><RI/></div>
                  <h3>{r.title}</h3>
                  <p>{r.problem.h}</p>
                  <span className="related-cta">View Solution →</span>
                </div></R>
              );
            })}</div>
          </div>
        </section>
      )}
    </div>
  );
}

// ─── SERVICES LIST PAGE ───
function ServicesListPage({go}){
  const[f,setF]=useState("all");
  const cats=["all","design","development","growth","social","advertising"];
  const data=f==="all"?SERVICES:SERVICES.filter(s=>s.cat===f);
  return(
    <section className="section page-top">
      <div className="container">
        <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Solutions"}]} go={go}/></R>
        <R d={.03}><div className="ey"><span className="el"/>25 Solutions — One for Every Problem</div>
          <h2 className="sh">Each Service Has a <em>Dedicated Page</em></h2>
          <p className="sp">Click any card to explore the full problem-solution breakdown.</p></R>
        <R d={.06}><div className="fbar">{cats.map(c=>(
          <button key={c} className={`fb ${f===c?"fb--a":""}`} onClick={()=>setF(c)}>{c==="all"?"All (25)":CAT_LABELS[c]||c}</button>
        ))}</div></R>
        <div className="svc-list">{data.map((s,i)=>{
          const IC = SVC_ICONS[s.id] || GFX.seoIcon;
          return(
            <R key={s.id} d={Math.min(i*.025,.2)}><div className="svc-card" onClick={()=>go("svc-"+s.id)}>
              <div className="svc-card__top"><span className="svc-card__cat" style={{"--cc":CATS[s.cat]}}>{CAT_LABELS[s.cat]||s.cat}</span><div className="svc-card__svg-icon"><IC/></div></div>
              <h3 className="svc-card__title">{s.title}</h3>
              <div className="svc-card__prob"><span className="lb lb--r">✕ Problem</span><p>{s.problem.h}</p></div>
              <div className="svc-card__met"><span className="svc-card__mv">{s.metric.v}</span><span className="svc-card__ml">{s.metric.l}</span></div>
              <span className="svc-card__cta">Open Full Page →</span>
            </div></R>
          );
        })}</div>
      </div>
    </section>
  );
}

// ─── HOME PAGE ───
function HomePage({go}){
  const[ld,setLd]=useState(false);
  useEffect(()=>{requestAnimationFrame(()=>setLd(true))},[]);
  const featured=SERVICES.filter(s=>["seo","website-dev","facebook-marketing","google-ads","lead-gen","logo-branding"].includes(s.id));
  return(
    <>
      <section className="hero">
        {GFX.glow("#D4A843","15%","50%","40%")}
        {GFX.glow("#4A8FD9","85%","35%","30%")}
        {GFX.grid(0.025)}
        {GFX.orbs()}
        <div className="hero__ct" style={{opacity:ld?1:0,transform:ld?"none":"translateY(36px)",transition:"all 1s cubic-bezier(.16,1,.3,1) .2s"}}>
          <div className="ey"><span className="el"/>AI-Driven Performance Marketing · Since 2017</div>
          <h1 className="hero__h1">We Don't List Services.<br/><em>We Solve Problems.</em></h1>
          <p className="hero__p">AMSDigital is a result-driven digital marketing company in India. 25 solutions, each with a dedicated page showing what problem we solve, how we solve it, for whom we've solved it, and why we're best.</p>
          <div style={{display:"flex",gap:12,flexWrap:"wrap",marginBottom:64}}>
            <button className="btn btn--p" onClick={()=>go("services")}>Explore All 25 Solutions →</button>
            <button className="btn btn--g" onClick={()=>go("contact")}>Free Consultation</button>
          </div>
        </div>
        <div className="hero__stats" style={{opacity:ld?1:0,transition:"opacity .8s ease 1s"}}>
          {[{n:"450+",l:"Campaigns"},{n:"97%",l:"Retention"},{n:"30+",l:"Experts"},{n:"7+",l:"Years"}].map((s,i)=>(
            <div key={i} className="hero__stat"><span className="hero__stat-n">{s.n}</span><span className="hero__stat-l">{s.l}</span></div>
          ))}
        </div>
      </section>
      <section className="section"><div className="container">
        <R><div className="ey"><span className="el"/>Featured Solutions</div>
          <h2 className="sh">6 Problems <em>We've Solved</em></h2></R>
        <div className="svc-list">{featured.map((s,i)=>{
          const IC = SVC_ICONS[s.id] || GFX.seoIcon;
          return(
            <R key={s.id} d={i*.04}><div className="svc-card" onClick={()=>go("svc-"+s.id)}>
              <div className="svc-card__top"><span className="svc-card__cat" style={{"--cc":CATS[s.cat]}}>{CAT_LABELS[s.cat]||s.cat}</span><div className="svc-card__svg-icon"><IC/></div></div>
              <h3 className="svc-card__title">{s.title}</h3>
              <div className="svc-card__prob"><span className="lb lb--r">✕ Problem</span><p>{s.problem.h}</p></div>
              <div className="svc-card__met"><span className="svc-card__mv">{s.metric.v}</span><span className="svc-card__ml">{s.metric.l}</span></div>
              <span className="svc-card__cta">Open Full Page →</span>
            </div></R>
          );
        })}</div>
        <R d={.2}><div style={{textAlign:"center",marginTop:36}}><button className="btn btn--o" onClick={()=>go("services")}>See All 25 Solutions →</button></div></R>
      </div></section>
    </>
  );
}

// ─── PRICING PAGE ───
function PricingPage({go}){
  const plans = [
    { name:"Starter", price:"₹24,999", period:"/month", desc:"For startups and small businesses", features:["SEO Audit & On-Page Optimization","Google Business Profile Setup","Monthly Performance Reports","Basic Content Strategy","Email Support","1 Platform Social Media"], highlight:false },
    { name:"Growth", price:"₹49,999", period:"/month", desc:"For growing businesses ready to scale", features:["Everything in Starter","Technical SEO & Link Building","Google Ads Management","Facebook & Instagram Marketing","Landing Page Optimization","Dedicated Project Manager","Weekly Strategy Calls"], highlight:true },
    { name:"Enterprise", price:"Custom", period:"", desc:"For large businesses & multi-location", features:["Everything in Growth","Multi-Platform PPC (Google + Meta + LinkedIn)","Video Marketing & Production","Full Content Marketing Suite","Reputation Management","CRO & A/B Testing","Custom Analytics Dashboard","Priority Support"], highlight:false },
  ];
  return(
    <section className="section page-top">
      {GFX.glow("#D4A843","50%","20%","35%")}
      <div className="container" style={{position:"relative",zIndex:1}}>
        <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Pricing"}]} go={go}/></R>
        <R d={.03}><div className="page-hero-icon"><GFX.pricingIcon/></div></R>
        <R d={.06}><div className="ey"><span className="el"/>Transparent Pricing</div>
          <h2 className="sh">Flexible Plans for <em>Every Budget</em></h2>
          <p className="sp">No hidden fees. No long-term lock-in. Start small, scale as you grow.</p></R>
        <div className="pricing-grid">{plans.map((p,i)=>(
          <R key={i} d={i*.06}><div className={`pricing-card ${p.highlight?"pricing-card--hl":""}`}>
            {p.highlight && <div className="pricing-badge">Most Popular</div>}
            <h3 className="pricing-name">{p.name}</h3>
            <div className="pricing-price">{p.price}<span>{p.period}</span></div>
            <p className="pricing-desc">{p.desc}</p>
            <div className="pricing-divider"/>
            <ul className="pricing-features">{p.features.map((f,j)=>(
              <li key={j}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M4 8l3 3 5-6" stroke="#3EBF6A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                {f}
              </li>
            ))}</ul>
            <button className="btn btn--p" style={{width:"100%"}} onClick={()=>go("contact")}>Get Started →</button>
          </div></R>
        ))}</div>
        <R d={.2}><div className="pricing-note">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" style={{flexShrink:0}}><circle cx="10" cy="10" r="8" stroke="rgba(212,168,67,.5)" strokeWidth="1.5"/><text x="10" y="14" textAnchor="middle" fill="rgba(212,168,67,.7)" fontSize="12" fontWeight="bold">i</text></svg>
          <p>All plans include initial consultation, strategy document, and monthly reporting. Custom solutions available — <button className="inline-link" onClick={()=>go("contact")}>contact us</button> for a tailored proposal.</p>
        </div></R>
        <R d={.25}><div style={{marginTop:48}}>
          <h3 className="sub-h">Add-On Services</h3>
          <div className="addon-grid">
            {[{n:"Website Development",p:"Custom Quote"},{n:"E-Commerce Store",p:"Custom Quote"},{n:"Video Production",p:"From ₹15,000/video"},{n:"Logo & Branding",p:"From ₹25,000"},{n:"Content Writing",p:"From ₹2/word"},{n:"App Design",p:"Custom Quote"}].map((a,i)=>(
              <div key={i} className="addon-card"><span>{a.n}</span><span className="addon-price">{a.p}</span></div>
            ))}
          </div>
        </div></R>
      </div>
    </section>
  );
}

// ─── LOCATION PAGE ───
function LocationPage({go}){
  return(
    <section className="section page-top">
      <div className="container">
        <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Location"}]} go={go}/></R>
        <R d={.03}><div className="page-hero-icon"><GFX.locationIcon/></div></R>
        <R d={.06}><div className="ey"><span className="el"/>Our Office</div>
          <h2 className="sh">Visit Us in <em>New Delhi</em></h2>
          <p className="sp">Located in the heart of Okhla Phase-II, one of Delhi's premier business districts.</p></R>
        <R d={.1}><div className="location-grid">
          <div className="location-map">
            <div className="map-placeholder">
              <svg viewBox="0 0 400 280" fill="none" className="map-illustration">
                <rect width="400" height="280" rx="12" fill="rgba(255,255,255,.02)" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
                <path d="M40 200 Q100 160 160 180 T280 150 T380 170" stroke="rgba(212,168,67,.15)" strokeWidth="1.5" fill="none"/>
                <path d="M60 220 Q120 200 200 210 T360 190" stroke="rgba(74,143,217,.1)" strokeWidth="1" fill="none"/>
                <g transform="translate(200,120)">
                  <path d="M0-30C-11-30-20-21-20-10 0 20 0 20 0 20S20-10 20-10C20-21 11-30 0-30Z" fill="rgba(212,168,67,.3)" stroke="#D4A843" strokeWidth="1.5"/>
                  <circle cx="0" cy="-10" r="6" fill="none" stroke="#D4A843" strokeWidth="1.5"/>
                </g>
                <text x="200" y="170" textAnchor="middle" fill="rgba(212,168,67,.6)" fontSize="11" fontFamily="Outfit">Okhla Phase-II, Delhi</text>
                <rect x="80" y="60" width="40" height="30" rx="2" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.06)"/>
                <rect x="300" y="80" width="30" height="25" rx="2" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.06)"/>
                <rect x="140" y="200" width="35" height="20" rx="2" fill="rgba(255,255,255,.03)" stroke="rgba(255,255,255,.06)"/>
              </svg>
              <a href="https://maps.google.com/?q=Okhla+Phase+II+Delhi" target="_blank" rel="noopener" className="btn btn--o" style={{marginTop:16}}>
                Open in Google Maps →
              </a>
            </div>
          </div>
          <div className="location-details">
            <div className="loc-card">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M11 2C7 2 4 5 4 9c0 7 7 11 7 11s7-4 7-11c0-4-3-7-7-7z" stroke="#D4A843" strokeWidth="1.5"/><circle cx="11" cy="9" r="3" stroke="#D4A843" strokeWidth="1.5"/></svg>
              <div><h4>Address</h4><p>Basement, A-40, Okhla Phase-II, New Delhi — 110020, India</p></div>
            </div>
            <div className="loc-card">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><path d="M5.5 4l-2 2c-.3.3-.5 2.5 3.5 6.5s6.2 3.8 6.5 3.5l2-2-3-3-1.5 1.2-3.5-3.5L8.7 7 5.5 4z" stroke="#D4A843" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              <div><h4>Phone</h4><p><a href="tel:+919667540071">{CO.phone}</a></p></div>
            </div>
            <div className="loc-card">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><rect x="3" y="5" width="16" height="12" rx="2" stroke="#D4A843" strokeWidth="1.5"/><path d="M3 7l8 5 8-5" stroke="#D4A843" strokeWidth="1.5" strokeLinejoin="round"/></svg>
              <div><h4>Email</h4><p><a href={`mailto:${CO.email}`}>{CO.email}</a></p></div>
            </div>
            <div className="loc-card">
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><circle cx="11" cy="11" r="8" stroke="#D4A843" strokeWidth="1.5"/><path d="M11 7v4l3 2" stroke="#D4A843" strokeWidth="1.5" strokeLinecap="round"/></svg>
              <div><h4>Hours</h4><p>Mon — Fri: 10:00 AM — 7:00 PM<br/>Sat: 10:00 AM — 4:00 PM</p></div>
            </div>
          </div>
        </div></R>
      </div>
    </section>
  );
}

// ─── POLICY PAGE ───
function PolicyPage({go}){
  const sections = [
    {t:"Privacy Policy", items:["We collect only essential information: name, email, phone, company details when you contact us or use our services.","Your data is never sold to third parties. We use it solely to deliver and improve our services.","We use SSL encryption and industry-standard security measures to protect your data.","You can request data deletion at any time by emailing privacy@amsdigital.in."]},
    {t:"Terms of Service", items:["All services are provided as agreed in individual project contracts and SOWs.","Payment terms are net-15 from invoice date unless otherwise agreed.","Intellectual property created during engagement transfers to client upon full payment.","Either party may terminate with 30 days written notice."]},
    {t:"Refund Policy", items:["We offer a satisfaction guarantee on all ongoing services.","If you're not satisfied within the first 30 days, we'll work to resolve concerns or provide a partial refund.","Project-based work is billed at milestones — refunds apply to incomplete milestones only.","Ad spend paid directly to platforms (Google, Meta, etc.) is non-refundable."]},
    {t:"Cookie Policy", items:["We use essential cookies for site functionality and analytics cookies to improve experience.","Analytics data is anonymized and used only for site improvement.","You can disable cookies through your browser settings.","Third-party tools (Google Analytics) may set their own cookies per their policies."]}
  ];
  return(
    <section className="section page-top">
      <div className="container" style={{maxWidth:900}}>
        <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Policies"}]} go={go}/></R>
        <R d={.03}><div className="page-hero-icon"><GFX.policyIcon/></div></R>
        <R d={.06}><div className="ey"><span className="el"/>Legal & Policies</div>
          <h2 className="sh">Transparency <em>You Can Trust</em></h2>
          <p className="sp">We believe in clear, honest policies. No fine print tricks.</p></R>
        {sections.map((sec,i)=>(
          <R key={i} d={i*.05}><div className="policy-section">
            <h3 className="policy-h">{sec.t}</h3>
            <div className="policy-items">{sec.items.map((item,j)=>(
              <div key={j} className="policy-item">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" style={{flexShrink:0,marginTop:2}}><path d="M9 2L2 6v5c0 4.5 3 7.5 7 8 4-.5 7-3.5 7-8V6L9 2z" stroke="rgba(212,168,67,.4)" strokeWidth="1.2" strokeLinejoin="round"/><path d="M6 9l2.5 2.5L13 7" stroke="#3EBF6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                <p>{item}</p>
              </div>
            ))}</div>
          </div></R>
        ))}
        <R d={.3}><p className="policy-footer">Last updated: January 2026. Questions? Email <a href="mailto:sales@amsdigital.in">sales@amsdigital.in</a></p></R>
      </div>
    </section>
  );
}

// ─── RESOURCES PAGE ───
function ResourcesPage({go}){
  const resources = [
    {cat:"Guides", items:[{t:"The Complete SEO Checklist for 2026",d:"50-point checklist covering on-page, technical, and off-page SEO."},{t:"Google Ads Optimization Playbook",d:"Reduce CPA by 40%+ with our proven optimization framework."},{t:"Social Media Content Calendar Template",d:"12-month planning template with post ideas for every platform."}]},
    {cat:"Case Studies", items:[{t:"Tequila.ae — 10K+ Organic Traffic",d:"How we ranked a Dubai hospitality brand on page 1 for 200+ keywords."},{t:"JJ Plastalloy — 200K+ Customers",d:"LinkedIn + PPC strategy that transformed B2B lead generation."},{t:"Kenico Mortgage — 2M+ US Users",d:"Building a fintech web app that scaled to millions of users."}]},
    {cat:"Tools & Calculators", items:[{t:"ROI Calculator",d:"Estimate your return on investment for SEO, PPC, and social media campaigns."},{t:"Website Speed Analyzer",d:"Check your Core Web Vitals and get actionable improvement recommendations."},{t:"Ad Budget Planner",d:"Plan your Google and Facebook ad budget based on your industry benchmarks."}]},
    {cat:"Blog & Insights", items:[{t:"Why SEO Takes 6 Months (And Why It's Worth It)",d:"The real timeline and ROI of SEO investment."},{t:"Facebook Ads vs Google Ads: Where to Spend",d:"Data-driven comparison for different business types."},{t:"Video Marketing: The 2026 Playbook",d:"Why video is non-negotiable and how to start today."}]}
  ];
  return(
    <section className="section page-top">
      <div className="container">
        <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Resources"}]} go={go}/></R>
        <R d={.03}><div className="page-hero-icon"><GFX.resourceIcon/></div></R>
        <R d={.06}><div className="ey"><span className="el"/>Free Resources</div>
          <h2 className="sh">Knowledge That <em>Drives Growth</em></h2>
          <p className="sp">Guides, case studies, tools, and insights — free resources to help you make smarter marketing decisions.</p></R>
        {resources.map((section,i)=>(
          <R key={i} d={i*.05}><div className="resource-section">
            <h3 className="resource-cat">{section.cat}</h3>
            <div className="resource-grid">{section.items.map((item,j)=>(
              <div key={j} className="resource-card">
                <div className="resource-card__icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><rect x="3" y="2" width="18" height="20" rx="2" stroke="currentColor" strokeWidth="1.5"/><line x1="7" y1="8" x2="17" y2="8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><line x1="7" y1="12" x2="17" y2="12" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/><line x1="7" y1="16" x2="13" y2="16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round"/></svg>
                </div>
                <h4>{item.t}</h4>
                <p>{item.d}</p>
                <button className="resource-cta" onClick={()=>go("contact")}>Download Free →</button>
              </div>
            ))}</div>
          </div></R>
        ))}
      </div>
    </section>
  );
}

// ─── ABOUT PAGE ───
function AboutPage({go}){return(
  <section className="section page-top"><div className="container" style={{maxWidth:900}}>
    <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"About"}]} go={go}/></R>
    <R d={.03}><div className="ey"><span className="el"/>About AMSDigital</div><h2 className="sh">Digital Growth Partners <em>Since 2017</em></h2></R>
    <R d={.08}><div className="about-p">
      <p><strong>AMSDigital</strong> is a Technology & Media Services Company providing end-to-end solutions from planning to design, development, and ongoing management of SEO, digital marketing, content marketing, social media, and advertising campaigns.</p>
      <p>We also provide <strong>creative designing, content writing, copywriting, videography, photography, and animation</strong>. Based at Okhla Phase-II, Delhi, our 30+ specialists have managed 450+ campaigns with 97% client retention across IT, Healthcare, Real Estate, Supply Chain, Education, and Fintech.</p>
    </div></R>
    <R d={.12}><div className="about-stats">
      {[{n:"450+",l:"Campaigns Managed"},{n:"97%",l:"Client Retention"},{n:"30+",l:"Expert Team"},{n:"7+",l:"Years Experience"},{n:"6+",l:"Industries"},{n:"25",l:"Service Solutions"}].map((s,i)=>(
        <div key={i} className="about-stat"><span className="about-stat__n">{s.n}</span><span className="about-stat__l">{s.l}</span></div>
      ))}
    </div></R>
    <R d={.16}><div className="about-mv">
      <div className="about-mv__card"><h3>Mission</h3><p>Deliver the best marketing, advertising & business solutions by best-in-class people to maximize client brand value.</p></div>
      <div className="about-mv__card"><h3>Vision</h3><p>Become a globally admired, celebrated, and respected business corporation.</p></div>
    </div></R>
  </div></section>
)}

// ─── CONTACT PAGE ───
function ContactPage({go}){
  const[sub,setSub]=useState(false);
  return(
    <section className="section page-top"><div className="container" style={{maxWidth:800}}>
      <R><Breadcrumb items={[{label:"Home",link:"home"},{label:"Contact"}]} go={go}/></R>
      <R d={.03}><div className="ey"><span className="el"/>Get In Touch</div><h2 className="sh">Describe Your Problem. <em>We'll Solve It.</em></h2></R>
      <R d={.06}><div className="ci-row">
        {[{icon:<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M5 3l-2 2c-.3.3-.5 2.5 3.5 6.5s6.2 3.8 6.5 3.5l2-2-3-3-1.5 1.2-3.5-3.5L8 6 5 3z" stroke="#D4A843" strokeWidth="1.3" strokeLinejoin="round"/></svg>,l:"Call",v:CO.phone,href:`tel:${CO.phone}`},
          {icon:<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><rect x="2" y="4" width="16" height="12" rx="2" stroke="#D4A843" strokeWidth="1.3"/><path d="M2 6l8 5 8-5" stroke="#D4A843" strokeWidth="1.3" strokeLinejoin="round"/></svg>,l:"Email",v:CO.email,href:`mailto:${CO.email}`},
          {icon:<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M10 2C6.7 2 4 4.7 4 8c0 6 6 10 6 10s6-4 6-10c0-3.3-2.7-6-6-6z" stroke="#D4A843" strokeWidth="1.3"/><circle cx="10" cy="8" r="2.5" stroke="#D4A843" strokeWidth="1.3"/></svg>,l:"Visit",v:CO.address}
        ].map((c,i)=>(<div key={i} className="ci">{c.icon}<div className="ci-l">{c.l}</div>{c.href?<a href={c.href}>{c.v}</a>:<span>{c.v}</span>}</div>))}
      </div></R>
      <R d={.1}>{!sub?(<div className="cf">
        <div className="cf__r"><div className="cf__g"><label>Name *</label><input placeholder="Full name"/></div><div className="cf__g"><label>Company</label><input placeholder="Company"/></div></div>
        <div className="cf__r"><div className="cf__g"><label>Email *</label><input type="email" placeholder="your@email.com"/></div><div className="cf__g"><label>Phone *</label><input type="tel" placeholder="+91-XXXXXXXXXX"/></div></div>
        <div className="cf__g"><label>Describe Your Problem</label><textarea rows={5} placeholder="What's not working? What have you tried?"/></div>
        <button className="btn btn--p btn--f" onClick={()=>setSub(true)}>Submit for Free Consultation →</button>
      </div>):(<div className="csuc"><svg width="48" height="48" viewBox="0 0 48 48" fill="none"><circle cx="24" cy="24" r="20" stroke="#3EBF6A" strokeWidth="2"/><path d="M14 24l8 8 12-16" stroke="#3EBF6A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg><h3>Problem Received!</h3><p>We'll respond within 24 hours. Call <a href="tel:+919667540071">{CO.phone}</a> for urgent queries.</p></div>)}</R>
    </div></section>
  );
}

// ─── FOOTER ───
function Footer({go}){return(
  <footer className="ft"><div className="container">
    <div className="ft__g">
      <div className="ft__b">
        <div className="nv__logo" style={{cursor:"default"}}>
          <svg width="24" height="24" viewBox="0 0 28 28" fill="none" style={{marginRight:6,verticalAlign:"middle"}}><polygon points="14,2 26,8 26,20 14,26 2,20 2,8" fill="none" stroke="#D4A843" strokeWidth="1.5"/><polygon points="14,6 22,10 22,18 14,22 6,18 6,10" fill="rgba(212,168,67,.15)" stroke="#D4A843" strokeWidth="1"/></svg>
          AMS<span>Digital</span>
        </div>
        <p>Digital Growth Partners Since 2017. 25 solutions solving real business problems.</p>
      </div>
      <div className="ft__c"><h4>Pages</h4>{[["Home","home"],["Solutions","services"],["Pricing","pricing"],["Resources","resources"],["About","about"],["Location","location"],["Contact","contact"],["Policies","policy"]].map(([l,p])=><button key={l} onClick={()=>go(p)}>{l}</button>)}</div>
      <div className="ft__c"><h4>Contact</h4><a href="tel:+919667540071">{CO.phone}</a><a href={`mailto:${CO.email}`}>{CO.email}</a><span>{CO.address}</span></div>
    </div>
    <div className="ft__bot"><span>© 2017–2026 AMSDigital. All rights reserved.</span><div className="ft__links"><button onClick={()=>go("policy")}>Privacy</button><button onClick={()=>go("policy")}>Terms</button></div></div>
  </div></footer>
)}

// ─── APP ───
export default function App(){
  const[pg,setPg]=useState("home");
  useEffect(()=>{const l=document.createElement("link");l.href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Outfit:wght@300;400;500;600;700&display=swap";l.rel="stylesheet";document.head.appendChild(l)},[]);
  const go = useCallback((id)=>{setPg(id);window.scrollTo({top:0,behavior:"smooth"})},[]);

  let content;
  if(pg==="home") content=<HomePage go={go}/>;
  else if(pg==="services") content=<ServicesListPage go={go}/>;
  else if(pg==="pricing") content=<PricingPage go={go}/>;
  else if(pg==="location") content=<LocationPage go={go}/>;
  else if(pg==="policy") content=<PolicyPage go={go}/>;
  else if(pg==="resources") content=<ResourcesPage go={go}/>;
  else if(pg==="about") content=<AboutPage go={go}/>;
  else if(pg==="contact") content=<ContactPage go={go}/>;
  else if(pg.startsWith("svc-")){
    const svc=SERVICES.find(s=>s.id===pg.replace("svc-",""));
    content=svc?<ServiceDetailPage svc={svc} go={go}/>:<ServicesListPage go={go}/>;
  }
  else content=<HomePage go={go}/>;

  return(<div className="app"><style>{CSS}</style><Nav pg={pg} go={go}/>{content}<Footer go={go}/></div>);
}

// ═══════════════════════════════════════════════════════════════
// CSS
// ═══════════════════════════════════════════════════════════════
const CSS = `
:root{--bg:#06060B;--bg2:#0C0C14;--sf:rgba(255,255,255,.025);--bd:rgba(255,255,255,.06);--tx:#E8E6E1;--td:rgba(255,255,255,.42);--t3:rgba(255,255,255,.22);--accent:#D4A843;--ag:rgba(212,168,67,.12);--red:#D94F3E;--green:#3EBF6A;--blue:#4A8FD9;--pink:#D94FA8;--orange:#D98F3E;--r:10px;--fd:'Playfair Display',Georgia,serif;--fb:'Outfit',system-ui,sans-serif}
*,*::before,*::after{margin:0;padding:0;box-sizing:border-box}html{scroll-behavior:smooth}
::selection{background:var(--ag);color:var(--accent)}::-webkit-scrollbar{width:5px}::-webkit-scrollbar-track{background:var(--bg)}::-webkit-scrollbar-thumb{background:rgba(212,168,67,.2);border-radius:4px}
.app{background:var(--bg);color:var(--tx);font-family:var(--fb);min-height:100vh}

/* NAV */
.nv{position:fixed;top:0;left:0;right:0;z-index:999;transition:all .4s;padding:0 clamp(16px,4vw,48px)}.nv--s{background:rgba(6,6,11,.94);backdrop-filter:blur(24px);border-bottom:1px solid var(--bd)}
.nv__i{max-width:1400px;margin:0 auto;display:flex;align-items:center;justify-content:space-between;height:64px}
.nv__logo{font-family:var(--fd);font-size:22px;color:#fff;cursor:pointer;font-weight:700;display:flex;align-items:center}.nv__logo span{color:var(--accent)}
.nv__lks{display:flex;gap:20px}.nv__lk{background:none;border:none;cursor:pointer;font-family:var(--fb);font-size:11px;font-weight:500;color:var(--td);letter-spacing:.06em;text-transform:uppercase;transition:color .3s;padding:4px 0}.nv__lk:hover,.nv__lk--a{color:var(--accent)}
.nv__cta{font-size:11px;font-weight:600;color:var(--accent);text-decoration:none;padding:7px 14px;border:1px solid rgba(212,168,67,.25);border-radius:5px;transition:all .3s;display:flex;align-items:center}.nv__cta:hover{background:var(--ag)}
.nv__mb{display:none;background:none;border:none;cursor:pointer;width:32px;height:32px;position:relative}
.hm{display:block;width:18px;height:2px;background:#fff;position:relative;transition:all .3s}.hm::before,.hm::after{content:'';position:absolute;width:18px;height:2px;background:#fff;transition:all .3s}.hm::before{top:-6px}.hm::after{top:6px}.hm--o{background:transparent}.hm--o::before{top:0;transform:rotate(45deg)}.hm--o::after{top:0;transform:rotate(-45deg)}
.nv__dd{position:absolute;top:64px;left:0;right:0;background:rgba(6,6,11,.97);backdrop-filter:blur(24px);padding:12px clamp(16px,4vw,48px);border-bottom:1px solid var(--bd)}.nv__dd-l{display:block;width:100%;text-align:left;background:none;border:none;cursor:pointer;font-size:15px;color:var(--td);padding:10px 0;border-bottom:1px solid rgba(255,255,255,.03);font-family:var(--fb)}
@media(max-width:920px){.nv__lks,.nv__cta{display:none}.nv__mb{display:flex;align-items:center;justify-content:center}}

/* BREADCRUMB */
.breadcrumb{display:flex;align-items:center;flex-wrap:wrap;gap:4px;margin-bottom:24px;padding:10px 16px;background:rgba(255,255,255,.02);border:1px solid var(--bd);border-radius:8px}
.breadcrumb__item{display:flex;align-items:center;gap:4px}
.breadcrumb__sep{color:var(--t3);display:flex;align-items:center}
.breadcrumb__link{background:none;border:none;cursor:pointer;font-family:var(--fb);font-size:12px;color:var(--td);transition:color .3s;padding:0}.breadcrumb__link:hover{color:var(--accent)}
.breadcrumb__current{font-size:12px;color:var(--accent);font-weight:600}

/* SECTIONS */
.section{padding:80px clamp(16px,4vw,48px);position:relative;overflow:hidden}.section--dk{background:var(--bg2)}.page-top{padding-top:120px}.container{max-width:1200px;margin:0 auto}
.ey{font-size:11px;font-weight:600;color:var(--accent);letter-spacing:.16em;text-transform:uppercase;margin-bottom:14px;display:flex;align-items:center;gap:10px}.el{width:32px;height:1px;background:var(--accent)}
.sh{font-family:var(--fd);font-size:clamp(24px,4vw,44px);font-weight:400;color:#fff;line-height:1.12;margin-bottom:12px}.sh em{color:var(--accent)}
.sp{font-size:15px;color:var(--td);line-height:1.7;max-width:600px;margin-bottom:36px}
.sub-h{font-family:var(--fd);font-size:clamp(18px,2.5vw,26px);color:#fff;margin-bottom:18px;font-weight:400}
.lb{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;margin-bottom:4px}.lb--r{color:var(--red)}
.inline-link{background:none;border:none;color:var(--accent);cursor:pointer;font-family:inherit;font-size:inherit;text-decoration:underline;padding:0}

/* BUTTONS */
.btn{font-family:var(--fb);font-size:13px;font-weight:600;border:none;border-radius:6px;padding:13px 26px;cursor:pointer;transition:all .35s;letter-spacing:.02em;text-decoration:none;display:inline-block}
.btn--p{background:var(--accent);color:var(--bg)}.btn--p:hover{background:#E0B94E;transform:translateY(-2px);box-shadow:0 6px 24px rgba(212,168,67,.25)}
.btn--g{background:none;color:#fff;border:1px solid var(--bd)}.btn--g:hover{border-color:var(--accent);color:var(--accent)}
.btn--o{background:none;color:var(--accent);border:1px solid rgba(212,168,67,.3)}.btn--o:hover{background:var(--ag)}
.btn--f{width:100%}

/* GRAPHICS */
.orbs-wrap{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.orb{position:absolute;border-radius:50%;filter:blur(80px);animation:orbFloat 20s infinite ease-in-out}
.orb--1{width:300px;height:300px;background:rgba(212,168,67,.06);top:10%;left:5%;animation-delay:0s}
.orb--2{width:200px;height:200px;background:rgba(74,143,217,.05);top:40%;right:10%;animation-delay:-7s}
.orb--3{width:250px;height:250px;background:rgba(62,191,106,.04);bottom:10%;left:30%;animation-delay:-13s}
@keyframes orbFloat{0%,100%{transform:translate(0,0)}25%{transform:translate(30px,-20px)}50%{transform:translate(-20px,30px)}75%{transform:translate(20px,10px)}}
.circuit-svg{position:absolute;bottom:0;right:0;width:50%;max-width:500px;height:auto;pointer-events:none;opacity:.6}
.deco-diamond{display:block;margin:0 auto}
.page-hero-icon{width:56px;height:56px;color:var(--accent);opacity:.5;margin-bottom:16px}
.page-hero-icon .svc-svg-icon{width:56px;height:56px}
.svc-svg-icon{width:48px;height:48px}

/* HERO */
.hero{min-height:100vh;display:flex;flex-direction:column;justify-content:center;padding:110px clamp(16px,5vw,60px) 50px;position:relative;overflow:hidden}
.hero__ct{position:relative;z-index:1;max-width:1200px;margin:0 auto;width:100%}
.hero__h1{font-family:var(--fd);font-size:clamp(30px,6vw,64px);font-weight:400;color:#fff;line-height:1.05;margin-bottom:20px}.hero__h1 em{color:var(--accent)}
.hero__p{font-size:clamp(14px,1.5vw,16px);color:var(--td);line-height:1.75;max-width:600px;margin-bottom:32px}
.hero__stats{display:grid;grid-template-columns:repeat(4,1fr);gap:24px;max-width:480px;position:relative;z-index:1}
.hero__stat-n{font-family:var(--fd);font-size:clamp(20px,3vw,34px);color:var(--accent);display:block;line-height:1}.hero__stat-l{font-size:11px;color:var(--t3);margin-top:4px;display:block}
@media(max-width:600px){.hero__stats{grid-template-columns:repeat(2,1fr);gap:18px}}

/* SERVICE LIST */
.fbar{display:flex;gap:6px;flex-wrap:wrap;margin:24px 0 0}
.fb{font-family:var(--fb);font-size:12px;font-weight:500;background:rgba(255,255,255,.04);color:var(--td);border:1px solid var(--bd);border-radius:5px;padding:7px 16px;cursor:pointer;transition:all .3s}
.fb--a,.fb:hover{background:var(--ag);color:var(--accent);border-color:rgba(212,168,67,.3)}
.svc-list{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,340px),1fr));gap:14px;margin-top:28px}
.svc-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(16px,2.5vw,24px);cursor:pointer;transition:all .35s;display:flex;flex-direction:column}
.svc-card:hover{border-color:rgba(212,168,67,.25);transform:translateY(-3px);background:rgba(255,255,255,.035)}
.svc-card__top{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:10px}
.svc-card__cat{font-size:9px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:var(--cc);background:rgba(255,255,255,.04);padding:3px 8px;border-radius:3px}
.svc-card__svg-icon{width:28px;height:28px;color:rgba(212,168,67,.25)}.svc-card__svg-icon .svc-svg-icon{width:28px;height:28px}
.svc-card__title{font-family:var(--fd);font-size:clamp(16px,2vw,19px);color:#fff;margin-bottom:10px;font-weight:400}
.svc-card__prob{margin-bottom:10px;flex:1}.svc-card__prob p{font-size:13px;color:var(--td);line-height:1.5}
.svc-card__met{display:flex;align-items:baseline;gap:8px;padding-top:10px;border-top:1px solid var(--bd)}
.svc-card__mv{font-family:var(--fd);font-size:22px;color:var(--accent)}.svc-card__ml{font-size:11px;color:var(--td)}
.svc-card__cta{font-size:11px;font-weight:600;color:rgba(212,168,67,.5);margin-top:8px;text-align:right}

/* SERVICE DETAIL */
.svc-hero{padding:120px clamp(16px,5vw,60px) 60px;position:relative;overflow:hidden;background:var(--bg2);border-bottom:1px solid var(--bd)}
.svc-cat-badge{font-size:10px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent);background:rgba(255,255,255,.04);padding:5px 14px;border-radius:4px;display:inline-block;margin-bottom:16px}
.svc-hero__icon-wrap{width:56px;height:56px;color:var(--accent);opacity:.4;margin-bottom:12px}.svc-hero__icon-wrap .svc-svg-icon{width:56px;height:56px}
.svc-hero__h1{font-family:var(--fd);font-size:clamp(28px,5.5vw,56px);font-weight:400;color:#fff;line-height:1.08;margin-bottom:12px}
.svc-hero__tag{font-size:clamp(14px,1.5vw,17px);color:var(--td);line-height:1.6;max-width:600px;margin-bottom:28px}
.svc-hero__metric{display:flex;align-items:baseline;gap:12px;margin-bottom:16px}
.svc-hero__metric-v{font-family:var(--fd);font-size:clamp(32px,5vw,52px);color:var(--accent);line-height:1}
.svc-hero__metric-l{font-size:14px;color:var(--td)}
.svc-hero__price{font-size:14px;font-weight:600;color:var(--accent);background:var(--ag);padding:8px 20px;border-radius:6px;display:inline-block}
.svc-section-num{font-family:var(--fd);font-size:clamp(60px,10vw,100px);color:rgba(212,168,67,.06);line-height:1;margin-bottom:-20px;font-weight:700}

/* Pain */
.pain-grid{display:flex;flex-direction:column;gap:10px;margin-top:20px;max-width:700px}
.pain-item{display:flex;align-items:flex-start;gap:12px;background:rgba(217,79,62,.04);border:1px solid rgba(217,79,62,.1);border-radius:8px;padding:14px 18px;font-size:14px;color:var(--td);line-height:1.5}
.pain-icon{flex-shrink:0;margin-top:1px}

/* Process */
.process-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px;margin-top:28px}
.process-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(16px,2.5vw,24px);transition:all .3s}
.process-card:hover{border-color:rgba(212,168,67,.2)}
.process-num-wrap{margin-bottom:8px}
.process-t{font-family:var(--fb);font-size:15px;font-weight:600;color:#fff;margin-bottom:6px}
.process-d{font-size:13px;color:var(--td);line-height:1.55}
.tech-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:28px;padding-top:20px;border-top:1px solid var(--bd)}
.tech-label{font-size:12px;font-weight:600;color:var(--td);margin-right:4px}
.tech-tag{font-size:11px;color:var(--accent);background:var(--ag);padding:4px 10px;border-radius:4px;font-weight:500}

/* Clients */
.client-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,320px),1fr));gap:14px;margin-top:28px}
.client-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(18px,2.5vw,28px);transition:all .3s}
.client-card:hover{border-color:rgba(62,191,106,.2)}
.client-card__head{margin-bottom:12px}
.client-card__head h3{font-family:var(--fd);font-size:20px;color:#fff;font-weight:400;margin-bottom:4px}
.client-card__ind{font-size:11px;color:var(--accent);font-weight:600}
.client-card__r{font-size:13px;color:var(--td);line-height:1.6;margin-bottom:14px}
.client-card__metric{display:flex;align-items:center;padding-top:12px;border-top:1px solid var(--bd)}
.client-card__mv{font-family:var(--fd);font-size:22px;color:var(--green);font-weight:400}
.industries-row{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:28px;padding-top:18px;border-top:1px solid var(--bd)}
.ind-label{font-size:12px;font-weight:600;color:var(--td);margin-right:4px}
.ind-tag{font-size:11px;color:var(--accent);background:var(--ag);padding:4px 10px;border-radius:4px;font-weight:500}

/* Why */
.why-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px;margin-top:28px}
.why-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(16px,2.5vw,24px);transition:all .3s}
.why-card:hover{border-color:rgba(62,191,106,.2)}
.why-check{margin-bottom:8px}
.why-card h3{font-family:var(--fb);font-size:14px;font-weight:600;color:#fff;margin-bottom:6px}
.why-card p{font-size:13px;color:var(--td);line-height:1.55}

/* CTA */
.svc-cta-sec{background:linear-gradient(180deg,var(--bg2) 0%,var(--bg) 100%);border-top:1px solid rgba(212,168,67,.06)}

/* Related */
.related-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,280px),1fr));gap:12px;margin-top:24px}
.related-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(16px,2vw,22px);cursor:pointer;transition:all .3s}
.related-card:hover{border-color:rgba(212,168,67,.2);transform:translateY(-2px)}
.related-icon-wrap{width:28px;height:28px;color:rgba(212,168,67,.3);margin-bottom:8px}.related-icon-wrap .svc-svg-icon{width:28px;height:28px}
.related-card h3{font-size:15px;font-weight:600;color:#fff;margin-bottom:6px}
.related-card p{font-size:12px;color:var(--td);line-height:1.5;margin-bottom:10px}
.related-cta{font-size:11px;font-weight:600;color:var(--accent)}

/* PRICING */
.pricing-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:16px;margin-top:28px}
.pricing-card{background:var(--sf);border:1px solid var(--bd);border-radius:12px;padding:clamp(20px,3vw,32px);position:relative;transition:all .3s}
.pricing-card:hover{border-color:rgba(212,168,67,.2)}
.pricing-card--hl{border-color:rgba(212,168,67,.3);background:rgba(212,168,67,.03)}
.pricing-badge{position:absolute;top:-12px;left:50%;transform:translateX(-50%);background:var(--accent);color:var(--bg);font-size:10px;font-weight:700;padding:4px 16px;border-radius:20px;letter-spacing:.06em;text-transform:uppercase}
.pricing-name{font-family:var(--fd);font-size:22px;color:#fff;margin-bottom:8px;font-weight:400}
.pricing-price{font-family:var(--fd);font-size:36px;color:var(--accent);line-height:1;margin-bottom:4px}.pricing-price span{font-size:14px;color:var(--td);font-family:var(--fb)}
.pricing-desc{font-size:13px;color:var(--td);margin-bottom:16px}
.pricing-divider{height:1px;background:var(--bd);margin-bottom:16px}
.pricing-features{list-style:none;margin-bottom:20px}.pricing-features li{display:flex;align-items:flex-start;gap:8px;font-size:13px;color:var(--td);margin-bottom:8px;line-height:1.4}
.pricing-features li svg{flex-shrink:0;margin-top:1px}
.pricing-note{display:flex;align-items:flex-start;gap:12px;background:rgba(212,168,67,.04);border:1px solid rgba(212,168,67,.1);border-radius:8px;padding:16px;margin-top:28px}
.pricing-note p{font-size:13px;color:var(--td);line-height:1.6}
.addon-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,240px),1fr));gap:10px}
.addon-card{display:flex;justify-content:space-between;align-items:center;background:var(--sf);border:1px solid var(--bd);border-radius:8px;padding:14px 18px;font-size:13px;color:var(--td)}
.addon-price{font-weight:600;color:var(--accent);font-size:12px}

/* LOCATION */
.location-grid{display:grid;grid-template-columns:1.2fr 1fr;gap:24px;margin-top:24px}
@media(max-width:700px){.location-grid{grid-template-columns:1fr}}
.map-placeholder{background:var(--sf);border:1px solid var(--bd);border-radius:12px;padding:24px;display:flex;flex-direction:column;align-items:center}
.map-illustration{width:100%;height:auto;margin-bottom:8px}
.location-details{display:flex;flex-direction:column;gap:12px}
.loc-card{display:flex;align-items:flex-start;gap:14px;background:var(--sf);border:1px solid var(--bd);border-radius:10px;padding:18px}
.loc-card h4{font-size:11px;font-weight:700;color:var(--td);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.loc-card p{font-size:14px;color:#fff;line-height:1.5}.loc-card a{color:#fff;text-decoration:none;transition:color .3s}.loc-card a:hover{color:var(--accent)}

/* POLICY */
.policy-section{margin-bottom:36px}
.policy-h{font-family:var(--fd);font-size:22px;color:#fff;font-weight:400;margin-bottom:16px;padding-bottom:10px;border-bottom:1px solid var(--bd)}
.policy-items{display:flex;flex-direction:column;gap:10px}
.policy-item{display:flex;gap:12px;background:var(--sf);border:1px solid var(--bd);border-radius:8px;padding:14px 18px}
.policy-item p{font-size:13.5px;color:var(--td);line-height:1.6}
.policy-footer{font-size:12px;color:var(--t3);margin-top:32px;padding-top:16px;border-top:1px solid var(--bd)}.policy-footer a{color:var(--accent)}

/* RESOURCES */
.resource-section{margin-bottom:48px}
.resource-cat{font-family:var(--fd);font-size:20px;color:var(--accent);font-weight:400;margin-bottom:16px;display:flex;align-items:center;gap:12px}
.resource-cat::after{content:'';flex:1;height:1px;background:var(--bd)}
.resource-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:14px}
.resource-card{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:clamp(16px,2.5vw,24px);transition:all .3s}
.resource-card:hover{border-color:rgba(212,168,67,.2)}
.resource-card__icon{width:28px;height:28px;color:rgba(212,168,67,.4);margin-bottom:10px}
.resource-card h4{font-family:var(--fb);font-size:15px;font-weight:600;color:#fff;margin-bottom:6px}
.resource-card p{font-size:13px;color:var(--td);line-height:1.5;margin-bottom:12px}
.resource-cta{background:none;border:none;cursor:pointer;font-family:var(--fb);font-size:12px;font-weight:600;color:var(--accent);padding:0;transition:color .3s}.resource-cta:hover{color:#E0B94E}

/* ABOUT */
.about-p{font-size:15px;color:rgba(255,255,255,.55);line-height:1.8;margin-top:24px}.about-p p{margin-bottom:16px}.about-p strong{color:#fff}
.about-stats{display:grid;grid-template-columns:repeat(auto-fill,minmax(120px,1fr));gap:12px;margin-top:36px}
.about-stat{background:var(--sf);border:1px solid var(--bd);border-radius:8px;padding:18px;text-align:center}
.about-stat__n{font-family:var(--fd);font-size:28px;color:var(--accent);display:block;line-height:1;margin-bottom:4px}
.about-stat__l{font-size:11px;color:var(--td)}
.about-mv{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-top:32px}
@media(max-width:540px){.about-mv{grid-template-columns:1fr}}
.about-mv__card{background:var(--sf);border:1px solid var(--bd);border-radius:10px;padding:24px}
.about-mv__card h3{font-family:var(--fd);font-size:18px;color:var(--accent);margin-bottom:8px;font-weight:400}
.about-mv__card p{font-size:13.5px;color:var(--td);line-height:1.6}

/* CONTACT */
.ci-row{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,200px),1fr));gap:12px;margin:24px 0 28px}
.ci{background:var(--sf);border:1px solid var(--bd);border-radius:var(--r);padding:16px;display:flex;align-items:flex-start;gap:12px}
.ci-l{font-size:10px;font-weight:700;color:var(--td);text-transform:uppercase;letter-spacing:.08em;margin-bottom:4px}
.ci a,.ci span{font-size:13px;color:#fff;font-weight:500;text-decoration:none;display:block;word-break:break-word}.ci a:hover{color:var(--accent)}
.cf{background:var(--sf);border:1px solid var(--bd);border-radius:12px;padding:clamp(20px,3.5vw,36px)}
.cf__r{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:12px}@media(max-width:540px){.cf__r{grid-template-columns:1fr}}
.cf__g{margin-bottom:5px}.cf__g label{display:block;font-size:10px;font-weight:700;color:var(--td);text-transform:uppercase;letter-spacing:.06em;margin-bottom:6px}
.cf__g input,.cf__g textarea{width:100%;background:rgba(255,255,255,.035);border:1px solid var(--bd);border-radius:7px;padding:11px 14px;color:#fff;font-size:14px;font-family:var(--fb);outline:none;transition:border-color .3s;resize:vertical}
.cf__g input::placeholder,.cf__g textarea::placeholder{color:var(--t3)}.cf__g input:focus,.cf__g textarea:focus{border-color:rgba(212,168,67,.4)}
.csuc{background:rgba(62,191,106,.05);border:1px solid rgba(62,191,106,.2);border-radius:12px;padding:44px 28px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px}
.csuc h3{font-family:var(--fd);font-size:24px;color:#fff;font-weight:400}
.csuc p{font-size:14px;color:var(--td);line-height:1.6;max-width:380px}.csuc a{color:var(--accent)}

/* FOOTER */
.ft{border-top:1px solid var(--bd);padding:48px clamp(16px,4vw,48px) 24px;background:rgba(0,0,0,.3)}
.ft__g{display:grid;grid-template-columns:2fr 1fr 1fr;gap:32px;margin-bottom:32px}
@media(max-width:640px){.ft__g{grid-template-columns:1fr}}
.ft__b p{font-size:12px;color:var(--t3);line-height:1.6;margin-top:10px}
.ft__c h4{font-size:11px;font-weight:700;color:var(--td);text-transform:uppercase;letter-spacing:.1em;margin-bottom:10px}
.ft__c button,.ft__c a,.ft__c span{display:block;background:none;border:none;cursor:pointer;font-family:var(--fb);font-size:12px;color:var(--t3);margin-bottom:6px;transition:color .3s;text-align:left;text-decoration:none;padding:0}
.ft__c button:hover,.ft__c a:hover{color:var(--accent)}
.ft__bot{border-top:1px solid rgba(255,255,255,.04);padding-top:16px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px}
.ft__bot span{font-size:11px;color:var(--t3)}
.ft__links{display:flex;gap:12px}.ft__links button{background:none;border:none;cursor:pointer;font-size:11px;color:var(--t3);font-family:var(--fb);padding:0;transition:color .3s}.ft__links button:hover{color:var(--accent)}
`;

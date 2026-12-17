import { NextResponse } from 'next/server';
import { getPublicData } from '@/lib/data';

export const dynamic = 'force-dynamic';

function buildSystemContext(data) {
  const { services, packages, workItems, testimonials, settings } = data;
  return `You are the official AI Assistant for ${settings.agencyName} ("${settings.tagline}").
Be concise, friendly, minimal, and helpful. Only state facts from the agency data below. Always guide users to relevant pages (/services, /packages, /work, /contact) or WhatsApp (${settings.phone}) when appropriate.

AGENCY INFO:
- Name: ${settings.agencyName}
- Tagline: ${settings.tagline}
- Email: ${settings.email}
- Phone: ${settings.phone}
- WhatsApp: ${settings.whatsapp}
- Location: ${settings.location}

SERVICES:
${services
  .map(
    (s) =>
      `- ${s.title} (${s.category}) | Starting at: ${s.startingPrice || 'Custom'} | ${s.shortDescription} | Deliverables: ${(s.deliverables || []).join(', ')}`
  )
  .join('\n')}

PACKAGES & PRICING:
${packages
  .map(
    (p) =>
      `- ${p.name} (${p.category}) | ${p.price} ${p.billingCycle}${p.isPopular ? ' [MOST POPULAR]' : ''} | ${p.tagline} | Includes: ${(p.features || []).join(', ')}`
  )
  .join('\n')}

REELS & CASE STUDIES:
${workItems
  .map(
    (w) =>
      `- ${w.title} (${w.category}) for ${w.clientName} | Result: ${w.metricBadge} | ${w.summary}`
  )
  .join('\n')}

CLIENT TESTIMONIALS:
${testimonials
  .map(
    (t) =>
      `- ${t.clientName} (${t.roleCompany}): "${t.quote}" [${t.resultTag || ''}]`
  )
  .join('\n')}`;
}

async function tryGeminiReply(message, history, context) {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;

  try {
    const contents = [
      ...(Array.isArray(history) ? history.slice(-6) : []).map((m) => ({
        role: m.role === 'assistant' ? 'model' : 'user',
        parts: [{ text: String(m.text || '') }],
      })),
      { role: 'user', parts: [{ text: message }] },
    ];

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: context }] },
          contents,
          generationConfig: { temperature: 0.5, maxOutputTokens: 400 },
        }),
      }
    );

    if (!res.ok) return null;
    const json = await res.json();
    const text = json?.candidates?.[0]?.content?.parts?.[0]?.text;
    return text ? text.trim() : null;
  } catch {
    return null;
  }
}

function buildSmartFallbackReply(rawMessage, data) {
  const q = rawMessage.toLowerCase();
  const { services, packages, workItems, testimonials, settings } = data;

  const links = [];

  // Greeting
  if (/^(hi|hello|hey|hii|namaste|good morning|good evening)\b/.test(q.trim())) {
    return {
      reply: `Hi! Welcome to **${settings.agencyName}** (${settings.tagline}).\n\nI can help you explore our **Services** (Social Media, Reels, SEO, Websites & Custom Software), **Packages & Pricing**, **Case Studies**, or help you **book a free strategy call**. What are you looking to grow today?`,
      links: [
        { label: 'Explore Services', href: '/services' },
        { label: 'View Packages', href: '/packages' },
        { label: 'Book Strategy Call', href: '/contact' },
      ],
    };
  }

  // Pricing / Packages
  if (
    /(package|price|pricing|cost|plan|budget|rate|charge|kitna|quote|monthly)/.test(
      q
    )
  ) {
    const matched = packages.filter((p) => {
      if (q.includes('seo')) return p.category.toLowerCase().includes('seo');
      if (q.includes('reel') || q.includes('social'))
        return p.category.toLowerCase().includes('social');
      if (q.includes('web') || q.includes('software') || q.includes('app'))
        return p.category.toLowerCase().includes('website');
      return true;
    });
    const list = (matched.length ? matched : packages).slice(0, 5);
    const lines = list.map(
      (p) =>
        `• **${p.name}** — ${p.price} ${p.billingCycle}${p.isPopular ? ' ⭐ Most Popular' : ''}\n  ${p.tagline}`
    );
    return {
      reply: `Here are our current packages:\n\n${lines.join('\n')}\n\nWant a custom quote tailored to your business?`,
      links: [
        { label: 'Compare All Packages', href: '/packages' },
        { label: 'Request Custom Quote', href: '/contact?package=Custom%20Quote' },
      ],
    };
  }

  // Reels & Content / Social Media
  if (/(reel|instagram|social|content|video|youtube|shorts|viral)/.test(q)) {
    const socialServices = services.filter(
      (s) =>
        s.category === 'Social Media' || s.category === 'Reels & Content'
    );
    const reelWork = workItems.filter((w) => w.category === 'Reels & Content');
    const srvLines = socialServices.map(
      (s) => `• **${s.title}** (from ${s.startingPrice || 'Custom'}): ${s.shortDescription}`
    );
    const workLine = reelWork[0]
      ? `\n\nRecent result: **${reelWork[0].title}** (${reelWork[0].metricBadge}) — ${reelWork[0].summary}`
      : '';

    return {
      reply: `We specialize in organic growth through high-retention Reels and Social Media management:\n\n${srvLines.join('\n')}${workLine}`,
      links: [
        { label: 'See Reels & Work', href: '/work' },
        { label: 'Social & Reels Packages', href: '/packages' },
      ],
    };
  }

  // SEO
  if (/(seo|google|rank|search|traffic|gmb|maps)/.test(q)) {
    const seoServices = services.filter((s) => s.category === 'SEO');
    const seoWork = workItems.filter((w) => w.category === 'SEO Growth');
    const srvText = seoServices
      .map(
        (s) =>
          `• **${s.title}** (from ${s.startingPrice || 'Custom'}): ${s.shortDescription}`
      )
      .join('\n');
    const caseText = seoWork[0]
      ? `\n\nCase Study: **${seoWork[0].clientName}** achieved **${seoWork[0].metricBadge}** — ${seoWork[0].summary}`
      : '';

    return {
      reply: `Our SEO team helps you rank on page 1 of Google & Google Maps:\n\n${srvText}${caseText}`,
      links: [
        { label: 'SEO Services', href: '/services' },
        { label: 'SEO Packages', href: '/packages' },
      ],
    };
  }

  // Website & Software Development
  if (/(web|website|site|software|app|saas|crm|dashboard|dev|code)/.test(q)) {
    const techServices = services.filter(
      (s) => s.category === 'Website Dev' || s.category === 'Software Dev'
    );
    const srvText = techServices
      .map(
        (s) =>
          `• **${s.title}** (from ${s.startingPrice || 'Custom'}): ${s.shortDescription}`
      )
      .join('\n');

    return {
      reply: `We build modern, fast websites and custom full-stack software:\n\n${srvText}\n\nEvery build includes responsive UI, SEO structure, and optional Admin CMS.`,
      links: [
        { label: 'View Tech Work', href: '/work' },
        { label: 'Discuss Your Project', href: '/contact' },
      ],
    };
  }

  // Services general
  if (/(service|offer|do you do|help|provide|work|capability)/.test(q)) {
    const srvText = services
      .map(
        (s) =>
          `• **${s.title}** (${s.category}) — from ${s.startingPrice || 'Custom'}`
      )
      .join('\n');
    return {
      reply: `At **${settings.agencyName}**, we handle full-stack digital growth:\n\n${srvText}\n\nAsk me about any specific service for deliverables and pricing!`,
      links: [
        { label: 'All Services', href: '/services' },
        { label: 'View Packages', href: '/packages' },
      ],
    };
  }

  // Portfolio / Case studies / Testimonials / Reviews
  if (/(portfolio|case|result|proof|client|testimonial|review|trust)/.test(q)) {
    const workText = workItems
      .slice(0, 3)
      .map((w) => `• **${w.title}** (${w.metricBadge}) — ${w.clientName}`)
      .join('\n');
    const review = testimonials[0]
      ? `\n\nClient feedback from **${testimonials[0].clientName}**: "${testimonials[0].quote}"`
      : '';
    return {
      reply: `Here are a few verified outcomes we’ve delivered:\n\n${workText}${review}`,
      links: [
        { label: 'View All Case Studies', href: '/work' },
        { label: 'Book a Strategy Call', href: '/contact' },
      ],
    };
  }

  // Contact / Location / Call / WhatsApp
  if (
    /(contact|call|email|phone|whatsapp|location|address|where|meet|book|hire)/.test(
      q
    )
  ) {
    return {
      reply: `You can reach **${settings.agencyName}** directly:\n\n• **Phone / WhatsApp:** ${settings.phone}\n• **Email:** ${settings.email}\n• **Location:** ${settings.location}\n\nOr submit your requirements using the button below and we’ll respond within 24 hours.`,
      links: [
        { label: 'Book Strategy Call', href: '/contact' },
        {
          label: 'Chat on WhatsApp',
          href: `https://wa.me/${String(settings.whatsapp || '919876543210').replace(/\D/g, '')}`,
          external: true,
        },
      ],
    };
  }

  // Default comprehensive overview
  return {
    reply: `I’m the **${settings.agencyName}** AI Assistant! Here’s what I can share details on:\n\n• **Services:** ${services.map((s) => s.title).join(', ')}\n• **Packages:** Starting from ${packages[0]?.price || '₹15,000'} ${packages[0]?.billingCycle || '/month'}\n• **Contact:** ${settings.email} | ${settings.phone}\n\nAsk me about **Reels**, **SEO**, **Websites/Software**, **Pricing**, or **Case Studies**!`,
    links: [
      { label: 'Services', href: '/services' },
      { label: 'Packages', href: '/packages' },
      { label: 'Contact Us', href: '/contact' },
    ],
  };
}

export async function POST(request) {
  try {
    const body = await request.json();
    const message = String(body.message || '').trim();
    if (!message) {
      return NextResponse.json(
        { error: 'Message is required.' },
        { status: 400 }
      );
    }

    const data = await getPublicData();
    const context = buildSystemContext(data);
    const geminiText = await tryGeminiReply(message, body.history, context);

    if (geminiText) {
      return NextResponse.json({
        reply: geminiText,
        links: [
          { label: 'Explore Services', href: '/services' },
          { label: 'View Packages', href: '/packages' },
          { label: 'Book Call', href: '/contact' },
        ],
      });
    }

    const fallback = buildSmartFallbackReply(message, data);
    return NextResponse.json(fallback);
  } catch (err) {
    return NextResponse.json(
      { error: err.message || 'Chat service unavailable.' },
      { status: 500 }
    );
  }
}

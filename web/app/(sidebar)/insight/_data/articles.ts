// Article data copied from the inline script of the old insight.html (ARTICLES), unchanged.
export type Category = "workforce" | "ops" | "growth" | "framework" | "community";

export type Article = {
  id: number;
  cat: Category;
  title: string;
  desc: string;
  img: string;
  author: string;
  avatar: string;
  date: string;
  read: string;
  views: number;
  likes: number;
  featured?: boolean;
  body: string;
};

export const ARTICLES: Article[] = [
  {
    "id": 0,
    "cat": "framework",
    "title": "Execution is not effort. <em>It is a system.</em>",
    "desc": "Every failed MSME has stories of effort. Long hours. Hard decisions. The effort was real — and the business still failed. Not because people stopped trying, but because the system was never built.",
    "img": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "12 min",
    "likes": 184,
    "views": 2841,
    "date": "Nov 2025",
    "featured": true,
    "body": "<p>Every failed MSME has stories of effort. Long hours. Hard decisions. Motivated teams who showed up early and stayed late. The effort was real. And yet, the business still failed. Not because the people stopped trying — but because the system they were trying within was never built.</p>\n<p>Execution is not a synonym for hard work. It is the architecture within which hard work produces predictable results.</p>\n<h3>The three arguments that matter</h3>\n<p>First: <strong>effort without system is activity, not execution.</strong> When there is no measurable system beneath the effort, you cannot identify what is working, what is failing, or why. You can only observe outcomes — and hope they improve.</p>\n<p>Second: <strong>every execution failure has a structural cause.</strong> Missed revenue targets, hiring failures, operational chaos — none of these are random. Each traces back to a specific structural gap in workforce, operations, or growth execution.</p>\n<blockquote>\"When one layer of the execution system fails, the entire business feels broken — even if everything else is working.\"</blockquote>\n<p>Third: <strong>systems convert effort into consistent results.</strong> A business with good systems and average talent outperforms a business with great talent and no systems — consistently, predictably, and at scale.</p>\n<h3>What this means in practice</h3>\n<p>The question every business owner should be asking is not \"are we working hard enough?\" The question is: \"do we have a system beneath the work that makes the outcome predictable?\"</p>\n<div class=\"highlight-box\"><p><strong>One diagnostic answers the question with data, not intuition.</strong> ORIGENNT's Execution Diagnostic analyses all three layers of your business and tells you, specifically, where the system is broken — and what to fix first.</p></div>\n<p>This insight is the foundational idea behind everything ORIGENNT publishes. Every other insight on this platform is an elaboration of this single observation, examined from a different angle, through a different execution layer.</p>"
  },
  {
    "id": 1,
    "cat": "workforce",
    "title": "Why MSMEs fail at <em>hiring consistency</em>",
    "desc": "Inconsistent hiring is not a skill problem. It is a system problem. When criteria change with each hire, you cannot build a team — you can only collect individuals.",
    "img": "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "8 min",
    "likes": 92,
    "views": 1240,
    "date": "Dec 2025",
    "body": "<p>Inconsistent hiring is not a skill problem. It is a system problem. When your criteria change with each hire — when the definition of \"a good candidate\" shifts depending on who is interviewing, what week it is, or how urgently you need to fill the role — you cannot build a team. You can only collect individuals.</p>\n<p>The result is a workforce with no common performance baseline, unpredictable output, and constant management overhead that prevents the business from scaling.</p>\n<h3>The structural cause</h3>\n<p>Most MSMEs hire reactively. A role becomes open — through resignation, growth, or an emergency — and the response is immediate: post the job, take calls, interview whoever applies, hire the least-bad option within the deadline. This is not a hiring process. It is a hiring event.</p>\n<blockquote>\"Reactive hiring optimises for speed. Systematic hiring optimises for fit. You cannot have both without the architecture.\"</blockquote>\n<h3>What the system fix looks like</h3>\n<p>A hiring system has four components: a defined role architecture (what does success look like in this role, specifically?), a consistent evaluation rubric (the same criteria applied by every interviewer), a structured assessment process (not just conversations — structured questions with scored responses), and a post-hire measurement mechanism (is this person performing against the standard we hired them to?).</p>\n<div class=\"highlight-box\"><p><strong>Without all four, hiring is a gamble dressed as a process.</strong> The businesses that scale are not the ones with the best interviewers — they are the ones with the most consistent hiring system.</p></div>"
  },
  {
    "id": 2,
    "cat": "ops",
    "title": "Operations don't scale without <em>structure</em>",
    "desc": "Every SME has operational chaos at some scale. The businesses that survive it are not the ones that hired better people — they built documented systems before the chaos became permanent.",
    "img": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "6 min",
    "likes": 74,
    "views": 986,
    "date": "Jan 2026",
    "body": "<p>Every SME has operational chaos at some scale. The businesses that survive it are not the ones that hired better people — they are the ones that built documented systems before the chaos became permanent. Operational structure is not bureaucracy. It is the infrastructure that makes scale possible.</p>\n<h3>The compounding cost of undocumented processes</h3>\n<p>When a process is not documented, it lives in someone's head. When that person leaves — and they will — the process leaves with them. The business then spends weeks rediscovering what already existed, teaching it informally to a replacement, and watching quality decline while the gap is bridged.</p>\n<blockquote>\"The most expensive cost in your business is probably invisible on your P&L. Unstructured execution drains resources in ways that never appear as a line item.\"</blockquote>\n<h3>Where delegation always breaks</h3>\n<p>MSME delegation fails at the same point across sectors: the moment the delegator assumes the delegatee knows what \"good\" looks like. Without a documented standard for what the output should be, delegation is not delegation — it is abdication with optimism attached.</p>\n<div class=\"highlight-box\"><p><strong>Operational structure is not built overnight.</strong> It is built one documented process at a time, starting with the highest-frequency, highest-variance tasks in your business. Start with three. Build the habit. The system follows.</p></div>"
  },
  {
    "id": 3,
    "cat": "growth",
    "title": "Why growth feels <em>random in SMEs</em>",
    "desc": "Revenue peaks and valleys in SMEs are not market-driven. They are system-driven. When you cannot trace a revenue result to a specific execution behaviour, growth will always feel unpredictable — because it is.",
    "img": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "7 min",
    "likes": 63,
    "views": 854,
    "date": "Jan 2026",
    "body": "<p>Revenue peaks and valleys in SMEs are not market-driven. They are system-driven. When you cannot trace a revenue result to a specific execution behaviour — when you don't know why last month was strong and this month is not — growth will always feel unpredictable. Because it is.</p>\n<h3>The structural cause of random growth</h3>\n<p>Random growth is almost always the result of missing measurement. Not missing data — most SMEs have plenty of data. Missing <em>measurement</em>: the connection between a specific execution behaviour and a specific revenue outcome.</p>\n<blockquote>\"Growth that feels random is a systems failure. If you cannot explain why revenue changed, you cannot repeat the success or prevent the failure.\"</blockquote>\n<h3>The revenue band ceiling</h3>\n<p>Most MSMEs stall at the same revenue figure, year after year. This stall is not a market limitation. It is the point at which the current execution system hits its structural ceiling and refuses to move without redesign. The founder who ran the business from ₹0–1Cr cannot run the same business from ₹1–5Cr with the same systems. The architecture has to change.</p>\n<div class=\"highlight-box\"><p><strong>The first step to predictable growth is tracing your last three revenue movements</strong> — good and bad — to specific execution behaviours. If you cannot trace them, you don't yet have a growth system. You have a growth hope.</p></div>"
  },
  {
    "id": 4,
    "cat": "ops",
    "title": "The hidden cost of <em>unstructured execution</em>",
    "desc": "The most expensive cost in your business is probably invisible on your P&L. Unstructured execution — repeated mistakes, unclear delegation, informal processes — compounds into existential risk.",
    "img": "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "5 min",
    "likes": 51,
    "views": 710,
    "date": "Feb 2026",
    "body": "<p>The most expensive cost in your business is probably invisible on your P&L. Unstructured execution — repeated mistakes, unclear delegation, informal processes — drains resources in ways that never appear as a line item but compound into existential risk over time.</p>\n<h3>What invisible costs look like</h3>\n<p>Consider a simple example: a process that should take one hour takes three, because it is not documented and must be re-figured each time. For a 20-person business with 10 such processes running weekly, that is 400 hours of wasted time per month. At even a modest effective hourly cost, the annual drain exceeds ₹12 lakh — invisible, unmeasured, and growing.</p>\n<div class=\"highlight-box\"><p><strong>Operational debt is real debt.</strong> It accrues interest in the form of management time, quality variance, and employee frustration. Unlike financial debt, it doesn't appear on a balance sheet — until the business breaks.</p></div>"
  },
  {
    "id": 5,
    "cat": "workforce",
    "title": "When attrition is a <em>system problem</em>",
    "desc": "High attrition is almost never about compensation. It is about the experience of working in a system that doesn't function. People leave when the system around them prevents them from doing good work.",
    "img": "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "6 min",
    "likes": 88,
    "views": 1102,
    "date": "Feb 2026",
    "body": "<p>High attrition is almost never about compensation. Exit interviews say it is — but exit interviews are designed to be polite. The real reason people leave is this: the system around them prevents them from doing good work. And people who want to do good work will not tolerate that environment indefinitely.</p>\n<h3>The system signals attrition sends</h3>\n<p>Attrition is not a people problem. It is a diagnostic. When attrition clusters in a specific team, tenure band, or role type, it is telling you something about the system in that part of the business. The question is not \"how do we retain people?\" The question is \"what is the system failure that is making retention impossible?\"</p>\n<blockquote>\"Every attrition pattern has a structural cause. Finding it requires looking at the system, not the person who left.\"</blockquote>\n<div class=\"highlight-box\"><p><strong>The structural fix for attrition is not a salary review.</strong> It is a workflow audit, a management system review, and an honest assessment of whether the role itself is designed to allow someone to succeed. Fix the system — the retention follows.</p></div>"
  },
  {
    "id": 6,
    "cat": "growth",
    "title": "The revenue band problem in <em>MSMEs</em>",
    "desc": "Most MSMEs stall at the same revenue figure, year after year. This stall is not a market limitation — it is the point at which the execution system hits its structural ceiling.",
    "img": "https://images.unsplash.com/photo-1556761175-4b46a572b786?w=600&q=80&fit=crop",
    "author": "ORIGENNT Intelligence",
    "avatar": "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&q=80&fit=crop&crop=face",
    "read": "9 min",
    "likes": 107,
    "views": 1388,
    "date": "Mar 2026",
    "body": "<p>Most MSMEs stall at the same revenue figure, year after year. ₹80 lakh. ₹2 crore. ₹8 crore. The number is different for every business, but the pattern is identical: growth feels impossible above a certain threshold, no matter what tactics are tried. This stall is not a market limitation. It is the point at which the current execution system hits its structural ceiling — and refuses to move without redesign.</p>\n<h3>Why the ceiling exists</h3>\n<p>The founder who built a business from zero to ₹1Cr did so by being present everywhere. Every decision. Every client. Every problem. At ₹1Cr, that model starts to crack. The founder becomes the bottleneck. The team cannot operate without constant direction. Delegation fails because the systems to support it don't exist.</p>\n<blockquote>\"The ceiling is not the market. The ceiling is the current execution architecture, applied to a business it was never designed to run at scale.\"</blockquote>\n<div class=\"highlight-box\"><p><strong>Breaking through a revenue band ceiling requires rebuilding the execution architecture</strong> — not adding more people, not increasing marketing spend, not working harder. The structure has to change. That is the work.</p></div>"
  },
  {
    "id": 7,
    "cat": "community",
    "title": "What I learned running a 12-person <em>logistics operation</em>",
    "desc": "A community contribution from a first-time founder in Odisha — on what broke first, why it broke, and what a structural fix actually looked like in practice.",
    "img": "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=600&q=80&fit=crop",
    "author": "Community Contributor",
    "avatar": "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&q=80&fit=crop&crop=face",
    "read": "5 min",
    "likes": 38,
    "views": 442,
    "date": "Mar 2026",
    "body": "<p>I started a last-mile logistics operation in Bhubaneswar in 2023. By month six, we had 12 people on the team and were processing around 300 deliveries a day. By month nine, I was personally resolving customer complaints at 10pm. Something had broken — I just couldn't see what.</p>\n<h3>What broke first</h3>\n<p>After an ORIGENNT diagnostic, the answer was clear: the workforce layer. We had hired 12 people using 12 different criteria. Some roles had clear performance standards. Most didn't. When something went wrong — a missed delivery, a damaged parcel — we had no consistent accountability mechanism. The operational layer was straining under the pressure of an incoherent team.</p>\n<blockquote>\"The operational chaos was visible. The workforce system failure was invisible. We kept fixing symptoms — route inefficiencies, tracking errors — without ever touching the cause.\"</blockquote>\n<h3>What the fix looked like</h3>\n<p>We spent three weeks building a consistent role standard for every position. We defined what \"good\" looked like for a delivery associate, a dispatch coordinator, and a customer service person. We tied those standards to a simple daily accountability check. Within 60 days, escalations to me had dropped by 70%. The operations didn't change. The workforce system did.</p>\n<div class=\"highlight-box\"><p><strong>This is a community contribution.</strong> I'm not a consultant — I'm a founder who learned the hard way. If it helps one other operator see their own system more clearly, it was worth writing.</p></div>"
  }
];

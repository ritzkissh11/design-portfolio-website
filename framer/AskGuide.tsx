import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Scripted portfolio guide: an "Ask about me" button that opens a panel of answers
// drawn only from Kishore's portfolio, CV and LinkedIn. No AI service is called.

const EMAILS = ["kishore_khaware@yahoo.com", "ritzkissh11@gmail.com"]
const EMAIL = EMAILS[0]
const CV_URL = "https://github.com/ritzkissh11/design-portfolio-website/blob/main/Kishore_Khaware_Resume.pdf"
const LI = "https://www.linkedin.com/in/kishore-khaware-433aa17/"
const deck = (k: string) => "https://www.figma.com/deck/" + k
const gh = (p: string) => "https://ritzkissh11.github.io/" + p
const cases = [
    { id: "mesh", deck: deck("LjraLEz9eTE3qxeiZqNkYs/Mesh-Goal-Portfolio-mgmt-presentation"), proto: gh("mesh-goal-checkin-experience/goal-checkin-prototype.html") },
    { id: "snow", deck: deck("gYMtZniMFTYaAJNwK0h9ot/Servicenow---Agent-Workspace--Security-Incident-Response_presentation"), proto: gh("servicenow-secops-agent-workspace/index.html#home") },
    { id: "sw", deck: deck("slU2mDTSlfb33t9f28Jpub/SolarWinds-ITSM-Requester-Bot-presentation"), proto: gh("solarwinds-requester-bot/index.html") },
    { id: "fresh", deck: deck("mQ39jKXZOzZNQvPKk5jYxe/Freshbots--Bot-Builder-AI-workflow-Presentation"), proto: gh("freshbots-bot-builder/index.html#/bots") },
    { id: "times", deck: deck("6QzHQEkqk9xUy2NuOjT3tf/Times-Card-Portfolio---Presentation"), proto: gh("times-card/index.html") },
    { id: "klaar", deck: deck("uB0WAlubZQDHtsx4s4Ag8x/Klaar-Goal-Agentic-Experience-presentation"), proto: gh("-portfolio-klaar/klaar-agentic-goals.html") },
]
const deckOf = (id: string) => (cases.find((c) => c.id === id) || ({} as any)).deck
const protoOf = (id: string) => (cases.find((c) => c.id === id) || ({} as any)).proto
const goCase = (id: string, label?: string) => '<button type="button" data-case="' + id + '">' + (label || "Show the card") + "</button>"
const goLink = (href: string, label: string) => (href ? '<a href="' + href + '" target="_blank" rel="noopener">' + label + " ↗</a>" : "")
const esc = (s: string) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" } as any)[m])

const kb = [
 {k:['who','about','introduce','summary','yourself','kishore','overview','tell me'], a:'<p>Kishore is a hands-on design leader with 16+ years building AI-first enterprise products across security, HR-tech, ITSM, fintech and telecom.</p><p>He led design at Mesh.ai, managed Service Desk UX at SolarWinds, and worked at ServiceNow, Freshworks, Times Internet and Airtel.</p>', go:()=>'<a href="#work">See the work</a><a href="#path">See the path</a>'},
 {k:['project','projects','work','portfolio','case','cases','studies','study','examples'], a:'<p>Six case files on this site:</p><ul><li>Mesh.ai: goal portfolio management (−42% support tickets)</li><li>ServiceNow: security incident response (56% less time to finish tasks within SLA)</li><li>SolarWinds: Service Desk requester bot (64% less time to raise a request)</li><li>Freshworks: Freshbots bot builder (+25% agent efficiency)</li><li>Klaar: agentic goal creation</li><li>Times Card: payments app (1.5× engagement)</li></ul><p>Ask about any of them by name.</p>', go:()=>'<a href="#work">Go to the projects</a>'},
 {k:['experience','career','history','background','years','jobs','roles','worked','companies','resume','cv'], a:'<p>16+ years, from visual designer to head of design:</p><ul><li>SolarWinds, Design Manager (2026)</li><li>Mesh.ai, Head of Design (2022 – 2026)</li><li>Times Internet, Chief Design Manager (2021 – 2022)</li><li>ServiceNow, Staff UX Designer (2019 – 2021)</li><li>Freshworks, Lead Product Designer (2018 – 2019)</li><li>Bharti Airtel, Lead UI/UX Designer (2015 – 2018)</li><li>Earlier: Snapdeal and Directi (2011 – 2015)</li></ul>', go:()=>'<a href="#path">See the full path</a>'+(CV_URL?'<a href="'+CV_URL+'">Download CV</a>':'')},
 {k:['mesh','goal portfolio','check-in','checkin','okr'], a:'<p><b>Mesh.ai, Head of Design (2022 – 2026).</b> As part of the founding team he built design from one person to five and led the app redesign hands-on.</p><p>Results: −42% customer support tickets with retention held at 100%, NPS up 120%, customer satisfaction up 35%, and load time down 33% with a WCAG-aligned design system.</p>', go:()=>goCase('mesh')+goLink(deckOf('mesh'),'Case study')+goLink(protoOf('mesh'),'Prototype')},
 {k:['servicenow','service now','secops','security','incident','sir','mitre','analyst','soc'], a:'<p><b>ServiceNow, Staff UX Designer (2019 – 2021).</b> He designed the Agent Workspace for Security Incident Response, so analysts can triage critical incidents within SLA. Tasks got 18% faster.</p><p>His MITRE ATT&amp;CK threat-intelligence work won the SecOps Q4 Innovation Award and supported multi-million-dollar product adoption.</p>', go:()=>goCase('snow')+goLink(deckOf('snow'),'Case study')+goLink(protoOf('snow'),'Prototype')},
 {k:['solarwinds','solar winds','itsm','service desk','requester','it support','ticketing','helpdesk'], a:'<p><b>SolarWinds, Design Manager, hands-on (2026).</b> He led UX for the Service Desk product, including a conversational requester bot. Employees describe an IT problem in plain words and get a fix or a ticket, without learning the ticketing system.</p>', go:()=>goCase('sw')+goLink(deckOf('sw'),'Case study')+goLink(protoOf('sw'),'Prototype')},
 {k:['freshworks','freshbots','freshdesk','bot builder','no-code','nocode','api configuration','chatbot'], a:'<p><b>Freshworks, Lead Product Designer (2018 – 2019).</b> He designed the Freshbots bot builder and its API configuration, an agent-assist bot, and the handoff between customer, bot and human agent, so non-technical teams could build their own bots.</p><p>Support agent efficiency rose 25%, and ticket resolution time across Freshdesk and Freshcaller fell 15%. He also curated SAASD, a design event with 8 speakers and 500+ attendees.</p>', go:()=>goCase('fresh')+goLink(deckOf('fresh'),'Case study')},
 {k:['klaar','klaarhq','ask klaar','agentic goal','goal creation','hr-tech','hrtech','performance'], a:'<p><b>Klaar, Head of Design (2026).</b> He led design for an AI-driven performance platform. The headline work is agentic goal creation: the Ask Klaar agent helps employees turn priorities into measurable goals, and the person stays in control at each step.</p><p>He also built the design system the platform scales on.</p>', go:()=>goCase('klaar')+goLink(deckOf('klaar'),'Case study')+goLink(protoOf('klaar'),'Prototype')},
 {k:['times','times card','times internet','payment','payments','fintech','card','rewards'], a:'<p><b>Times Internet, Chief Design Manager (2021 – 2022).</b> He redesigned the Times Card payments app across web and mobile, bringing card payments, controls and rewards into one app.</p><p>Results: 1.5× engagement, daily actives up 40% through A/B testing, retention up 30%, and 60% more new users after the release. He also worked on Ad Campaign Manager and the Times of India app.</p>', go:()=>goCase('times')+goLink(deckOf('times'),'Case study')},
 {k:['airtel','my airtel','telecom','upi','payments bank','consumer','scale','million'], a:'<p><b>Bharti Airtel, Lead UI/UX Designer (2015 – 2018).</b> He led design for the My Airtel app, including the home-screen refresh: 100M+ downloads at a 4.3★ rating. He also launched Airtel Payments Bank and UPI for 100M+ active users, and built and managed the design team.</p>'},
 {k:['earlier','snapdeal','directi','talk to','flock','poof','tring','start','beginning'], a:'<p>Before 2015: Senior UX Designer at Snapdeal (rebrand, mobile apps and seller storefront), and Visual and Interaction Designer at Directi (2011 – 2014) on Talk.to, Flock, Poof and Tring.</p>'},
 {k:['ai','agent','agentic','conversational','llm','genai','generative','bot','bots','machine','automation','copilot'], a:'<p>AI runs through eight years of his work:</p><ul><li>2018: Freshbots bot builder and agent assist at Freshworks</li><li>2019: analyst workspace and threat intelligence at ServiceNow</li><li>2026: Service Desk requester bot at SolarWinds</li><li>2026: agentic goal creation with Ask Klaar</li></ul><p>His principle: agents propose, people decide. He designs the preview, the approval step and the undo path, so automation earns trust.</p>', go:()=>goCase('klaar','Klaar card')+goCase('sw','SolarWinds card')+goCase('fresh','Freshworks card')},
 {k:['3e','3 e','three e','3es','efficiency','effectiveness','enablement','framework','leadership style','how he leads','how does he lead'], a:'<p>He leads with his <b>3E framework</b>:</p><ul><li><b>Efficiency</b>: remove friction from making things (shared systems, rituals, fast onboarding). At Mesh.ai a design system and responsive framework cut load time 33%.</li><li><b>Effectiveness</b>: ship what moves the outcome, measured with analytics and A/B tests. The Mesh.ai redesign cut support tickets 42%.</li><li><b>Enablement</b>: grow people who outgrow the role. He built the Mesh.ai team from one to five with 100% OKR completion and mentors designers in 15 countries.</li></ul>', go:()=>'<a href="#lead">See How I lead</a>'},
 {k:['lead','leader','leadership','manage','manager','team','teams','hire','hiring','mentor','mentoring','grow','culture','people'], a:'<p>He leads with his <b>3E framework</b>:</p><ul><li><b>Efficiency</b>: remove friction from making things. A design system and responsive framework at Mesh.ai cut load time 33%; structured onboarding at ServiceNow cut new designers\' time to productivity 20%.</li><li><b>Effectiveness</b>: ship what moves the outcome. The Mesh.ai redesign cut support tickets 42%.</li><li><b>Enablement</b>: grow people who outgrow the role. He built the Mesh.ai team from one to five with 100% OKR completion, and is a top-rated ADPList mentor with mentees in 15 countries.</li></ul>', go:()=>'<a href="#lead">See How I lead</a><a href="#voices">What his team says</a>'},
 {k:['design system','design systems','systems','wcag','accessibility','accessible','component','tokens'], a:'<p>He builds systems behind screens: a WCAG-aligned design system and responsive framework at Mesh.ai (load time down 33%, better accessibility scores), and a design system at Klaar that set the foundation for scalable UI patterns and accessibility standards.</p>'},
 {k:['impact','result','results','metric','metrics','numbers','outcome','outcomes','achievement','achievements'], a:'<p>Headline results:</p><ul><li>100M+ My Airtel downloads, 4.3★</li><li>−42% support tickets and NPS +120% at Mesh.ai</li><li>+25% agent efficiency at Freshworks</li><li>18% faster analyst tasks at ServiceNow</li><li>1.5× engagement at Times Card</li></ul>', go:()=>'<a href="#impact">See them all</a>'},
 {k:['award','awards','recognition','prize','honour','honor'], a:'<p>Recognition:</p><ul><li>Top-rated mentor on ADPList (2023)</li><li>ServiceNow SecOps Q4 Innovation Award for MITRE ATT&amp;CK (2020)</li><li>ServiceNow GRC Q4 Best Product Solution, team (2020)</li><li>Gold Award for the Airtel Apps campaign (2016)</li></ul>'},
 {k:['talk','talks','podcast','podcasts','speak','speaker','video','event','conference'], a:'<p>He speaks about design: Hello Meets (reviving traction by redesigning products), UX Now (designing for mass-market and niche audiences), the UMO DXS 22 lightning talks, Engine Boggie and Digital Influx (UX for kids, an Indian perspective).</p>', go:()=>'<a href="#voices">See the talks</a>'},
 {k:['recommend','recommendation','recommendations','reference','references','testimonial','feedback','say about'], a:'<p>From LinkedIn recommendations: Rohan Zala (reported to him at Mesh.ai) says he "combines strong design judgment with practical product thinking". Rupesh Kumar (his manager at Airtel) says if you ask him for two approaches "he will come up with at least 4 or 5".</p>', go:()=>'<a href="#voices">Read them</a>'},
 {k:['process','approach','how does he work','method','philosophy','belief','beliefs','principle','principles','craft','values'], a:'<p>His beliefs sit inside his 3E framework: <b>Efficiency</b> (craft matters, always), <b>Effectiveness</b> (measure what changed) and <b>Enablement</b> (lift others, don\'t stand above them). For AI work, one more: agents propose, people decide. He stays hands-on at leadership level, down to the empty and error states.</p>', go:()=>'<a href="#lead">See How I lead</a>'},
 {k:['skill','skills','tools','figma','prototype','prototyping','research','strategy','expertise','strengths'], a:'<p>Strengths: UX strategy, research, interaction and visual design, prototyping (his case studies come with working HTML prototypes), design systems, and AI and conversational UX. Domains: security, HR-tech, ITSM, fintech, telecom and SaaS.</p>'},
 {k:['education','study','studied','degree','course','certification','certified','university','college','iit','ciid'], a:'<p>Bachelor in Information Technology from IGNOU. Summer schools in interaction design and HCI at the Copenhagen Institute of Interaction Design, an HCI programme at IIT Bombay, and HFI certifications as a Usability Analyst and User Experience Analyst. He also took a UX design course at General Assembly in 2024.</p>'},
 {k:['open to','new role','new roles','hiring him','available','availability','open','looking','job','role','opportunity','opportunities','relocate','location','where','based','bengaluru','bangalore','hyderabad','pune','delhi','ncr','gurugram','gurgaon','noida','remote','notice'], a:'<p>He is open to design leadership roles (Head of Design, Design Director) and Staff or Principal Product Designer roles in India: Bengaluru, Hyderabad, Pune or Delhi NCR.</p>', go:()=>'<a href="#contact">Get in touch</a>'},
 {k:['contact','reach','email','mail','connect','linkedin','call','talk to','message','phone'], a:'<p>Email him at kishore_khaware@yahoo.com or ritzkissh11@gmail.com, or message him on LinkedIn. Some work is shared in person rather than published, so ask him for a walkthrough.</p>', go:()=>EMAILS.map(m=>'<a href="mailto:'+m+'">'+m+'</a>').join('')+goLink(LI,'LinkedIn')},
 {k:['salary','compensation','pay','ctc','expected','package'], a:'<p>That\'s best discussed with Kishore directly. Reach him on LinkedIn.</p>', go:()=>goLink(LI,'LinkedIn')},
 {k:['best','favourite','favorite','proud','strongest','flagship','start with','recommend a'], a:'<p>For AI and agentic work, start with Klaar. For measurable business impact, Mesh.ai. For complex enterprise workflows, ServiceNow security incident response.</p>', go:()=>goCase('klaar','Klaar')+goCase('mesh','Mesh.ai')+goCase('snow','ServiceNow')},
 {k:['hi','hello','hey','hola','namaste','good morning','good evening'], a:'<p>Hello! What would you like to know: his projects, experience, AI work or availability?</p>'},
 {k:['thanks','thank you','thx','great','cool','awesome','nice'], a:'<p>Glad to help. If you\'d like to talk to Kishore himself, LinkedIn is quickest.</p>', go:()=>goLink(LI,'LinkedIn')}
,
 {k:['side project','side projects','personal project','hobby','experiments'], a:'<p>Side projects are coming soon to this site. Meanwhile, his working prototypes are linked from each case study card.</p>', go:()=>'<a href="#side">Go to side projects</a>'}
];

const norm = t => ' ' + t.toLowerCase().replace(/[^a-z0-9+\- ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
const answer = q => {
 const t = norm(q); let best = null, score = 0;
 kb.forEach((it, idx) => {
  let s = 0;
  it.k.forEach(w => { if (t.includes(' ' + w + ' ') || (w.length > 4 && t.includes(w))) s += w.includes(' ') ? 3 : 2; });
  if (idx >= 3 && idx <= 10) s *= 3;   // a named company or product beats a generic topic
  if (s > score) { score = s; best = it; }
 });
 if (!best) return {a:'<p>I only know what\'s on this site, and I don\'t have that one. Try asking about a company (Mesh.ai, ServiceNow, SolarWinds, Freshworks, Klaar, Times Card, Airtel), his AI work, leadership, results, or availability.</p>', go:()=>goLink(LI,'Ask Kishore on LinkedIn')};
 return best;
};

const STARTERS = ["What AI products has he designed?", "Tell me about Mesh.ai", "How does he lead teams?", "Is he open to new roles?", "Show his biggest results", "How do I contact him?"]
const BLUE = "#1f45d6"
const TEXTURE = "https://cdn.jsdelivr.net/gh/ritzkissh11/design-portfolio-website@8d6007f3fa4ee1bd0f383e45e0afe263034a819c/images/guide-texture.jpg"
const FONT = '"Google Sans", "Google Sans Flex", system-ui, sans-serif'

type Msg = { who: "me" | "ag"; html: string }

interface Props {
    label: string
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth auto
 * @framerSupportedLayoutHeight auto
 */
export default function AskGuide({ label = "Ask about me", style }: Props) {
    const [open, setOpen] = React.useState(false)
    const [busy, setBusy] = React.useState(false)
    const [q, setQ] = React.useState("")
    const [msgs, setMsgs] = React.useState<Msg[]>([{ who: "ag", html: "Hi, I’m Kishore’s portfolio guide. Ask me about his projects, experience, AI work, leadership, or how to reach him." }])
    const [left, setLeft] = React.useState(0)
    const [panelH, setPanelH] = React.useState(480)
    const wrap = React.useRef<HTMLDivElement>(null)
    const btn = React.useRef<HTMLButtonElement>(null)
    const input = React.useRef<HTMLInputElement>(null)
    const log = React.useRef<HTMLDivElement>(null)
    const timer = React.useRef<any>(null)

    const W = 560
    const place = React.useCallback(() => {
        if (!wrap.current || !btn.current || typeof window === "undefined") return
        const w = Math.min(W, window.innerWidth - 32)
        const r = wrap.current.getBoundingClientRect()
        const b = btn.current.getBoundingClientRect()
        let x = b.left + b.width / 2 - w / 2
        x = Math.max(16, Math.min(x, window.innerWidth - 16 - w))
        setLeft(x - r.left)
        // open panel runs to 16px above the bottom of the screen
        setPanelH(Math.max(320, window.innerHeight - (r.bottom + 12) - 16))
    }, [])

    React.useEffect(() => {
        if (!open) return
        place()
        const onResize = () => place()
        const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus() } }
        const onDown = (e: MouseEvent) => { if (wrap.current && !wrap.current.contains(e.target as Node)) setOpen(false) }
        window.addEventListener("resize", onResize)
        window.addEventListener("keydown", onKey)
        document.addEventListener("mousedown", onDown)
        const f = setTimeout(() => input.current?.focus({ preventScroll: true } as any), 30)
        return () => { window.removeEventListener("resize", onResize); window.removeEventListener("keydown", onKey); document.removeEventListener("mousedown", onDown); clearTimeout(f) }
    }, [open, place])

    // Pinned header: show its shadow only once the page has scrolled
    React.useEffect(() => {
        let bar: HTMLElement | null = wrap.current
        while (bar && getComputedStyle(bar).position !== "sticky") bar = bar.parentElement
        if (!bar) return
        const el = bar
        el.style.transition = "box-shadow .2s ease"
        const on = () => { el.style.boxShadow = window.scrollY > 8 ? "0 8px 24px -16px rgba(10,15,40,.35)" : "none" }
        on(); window.addEventListener("scroll", on, { passive: true })
        return () => window.removeEventListener("scroll", on)
    }, [])
    React.useEffect(() => { if (log.current) log.current.scrollTop = log.current.scrollHeight }, [msgs, open])
    React.useEffect(() => () => clearTimeout(timer.current), [])

    const ask = (text: string) => {
        const t = text.trim()
        if (!t || busy) return
        setBusy(true)
        setQ("")
        setMsgs((m) => [...m, { who: "me", html: esc(t) }])
        timer.current = setTimeout(() => {
            const r: any = (answer as any)(t)
            const go = r.go ? r.go() : ""
            setMsgs((m) => [...m, { who: "ag", html: r.a + (go ? '<div class="go">' + go + "</div>" : "") }])
            setBusy(false)
        }, 450)
    }

    const onLogClick = (e: React.MouseEvent) => {
        const el = (e.target as HTMLElement).closest("[data-case]") as HTMLElement | null
        if (!el) return
        const card = document.getElementById("case-" + el.dataset.case)
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" })
    }

    const panelW = typeof window === "undefined" ? W : Math.min(W, window.innerWidth - 32)
    const narrow = panelW < 520

    return (
        <div ref={wrap} className="akg-root" style={{ ...style, position: "relative", display: "inline-block", fontFamily: FONT }}>
            <style>{`
.akg-log p{margin:0 0 6px}.akg-log p:last-child{margin:0}.akg-log ul{margin:6px 0;padding-left:18px}.akg-log a{color:${BLUE};font-weight:600}
.akg-log .go{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
.akg-log .go a,.akg-log .go button{all:unset;cursor:pointer;font:600 13px ${FONT};padding:7px 12px;border-radius:999px;background:${BLUE};color:#fff}
.akg-root :focus-visible{outline:3px solid #1f45d6;outline-offset:3px;box-shadow:0 0 0 6px #fff}
.akg-field:focus-within{box-shadow:0 0 0 3px #1f45d6!important}.akg-field input:focus-visible{outline:none;box-shadow:none}
.akg-sugg button:hover{border-color:${BLUE}!important;color:${BLUE}!important}
@keyframes akgIn{from{opacity:0;transform:translateY(-8px)}to{opacity:1;transform:none}}
@keyframes akgDot{0%,60%,100%{opacity:.4;transform:none}30%{opacity:1;transform:translateY(-3px)}}`}</style>
            <button
                ref={btn}
                type="button"
                aria-haspopup="dialog"
                aria-expanded={open}
                onClick={() => setOpen((o) => !o)}
                style={{ display: "inline-flex", alignItems: "center", minHeight: 40, padding: "6px 20px", border: 0, borderRadius: 40, cursor: "pointer", color: "#fff", font: `600 16px/1.2 ${FONT}`, background: "linear-gradient(135deg,#3f67ea,#2246d8)" }}
            >
                {label}
            </button>
            {open && (
                <div role="dialog" aria-label="Ask about Kishore" style={{ position: "absolute", top: "calc(100% + 12px)", left, width: panelW, height: panelH, boxSizing: "border-box", display: "flex", flexDirection: "column", zIndex: 60, padding: narrow ? 12 : 24, borderRadius: narrow ? 24 : 32, background: `#5a7cf7 url("${TEXTURE}") 0 0/164px 420px repeat`, boxShadow: "0 24px 60px -24px rgba(10,15,40,.45)", animation: "akgIn .18s ease-out", color: "#141518", textAlign: "left" }}>
                    <button type="button" aria-label="Close the guide" onClick={() => { setOpen(false); btn.current?.focus() }} style={{ position: "absolute", top: -6, left: -6, width: 32, height: 32, borderRadius: "50%", border: "2px solid #f5f7f9", background: "#323846", color: "#fff", display: "grid", placeItems: "center", cursor: "pointer", zIndex: 2, boxShadow: "0 4px 12px rgba(0,0,0,.25)", padding: 0 }}>
                        <svg viewBox="0 0 14 14" width="13" height="13" aria-hidden="true"><path fill="currentColor" d="M12.89.3a1 1 0 0 0-1.41 0L6.59 5.18 1.7.29A1 1 0 0 0 .29 1.7l4.89 4.89L.29 11.48a1 1 0 1 0 1.41 1.41L6.59 8l4.89 4.89a1 1 0 0 0 1.41-1.41L8 6.59l4.89-4.89a1 1 0 0 0 0-1.4Z" /></svg>
                    </button>
                    <div style={{ display: "flex", flexDirection: "column", flex: "1 1 auto", minHeight: 0, background: "#fff", borderRadius: 20, overflow: "hidden", boxShadow: "0 30px 60px -20px rgba(5,13,41,.45)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "20px 16px 8px" }}>
                            <span style={{ flex: "none", width: 32, height: 32, borderRadius: "50%", display: "grid", placeItems: "center", color: "#fff", background: "linear-gradient(135deg,#3f67ea,#2246d8)" }}>
                                <svg viewBox="0 0 23 25" width="15" fill="currentColor" aria-hidden="true"><path d="M11.99 15.67c.79-.85 2.15-.85 2.94 0l6.82 7.38c.59.64.14 1.68-.74 1.68l-5.63-.01c-.56 0-1.1-.24-1.48-.66l-3.55-3.93c-.69-.77-.69-1.94.02-2.7l1.62-1.76Z" /><path d="M19.46 0c1.74 0 2.65 2.07 1.47 3.35L3.47 22.4C2.24 23.75 0 22.87 0 21.05V17.4c0-.5.19-.99.53-1.36L14.75.64c.38-.41.91-.64 1.47-.64h3.24Z" /><path d="M5.46 0c.55 0 1 .45 1 1v5.87c0 .26-.1.5-.28.69L3.45 10.44C2.21 11.75 0 10.87 0 9.06V1c0-.55.45-1 1-1h4.46Z" /></svg>
                            </span>
                            <span style={{ display: "flex", flexDirection: "column", flex: 1, minWidth: 0, font: `600 14px/1.25 ${FONT}` }}>
                                Ask about Kishore
                                <small style={{ font: `400 12px ${FONT}`, color: "#6b6d73", marginTop: 2 }}>Answers from his portfolio, CV and LinkedIn</small>
                            </span>
                            {!narrow && <span style={{ flex: "none", display: "inline-flex", alignItems: "center", gap: 6, font: `500 14px ${FONT}`, color: "#11733f" }}><i style={{ width: 8, height: 8, borderRadius: "50%", background: "#1f9d62" }} />Online</span>}
                        </div>
                        <div ref={log} className="akg-log" role="log" aria-live="polite" onClick={onLogClick} style={{ flex: "1 1 auto", minHeight: 80, overflowY: "auto", padding: narrow ? "12px 16px 8px" : "12px 32px 8px", display: "flex", flexDirection: "column", gap: 10, font: `14px/1.45 ${FONT}` }}>
                            {msgs.map((m, i) => (
                                <div key={i} style={m.who === "me" ? { alignSelf: "flex-end", background: "#141518", color: "#fff", padding: "10px 14px", borderRadius: "16px 16px 4px 16px", maxWidth: "80%" } : { alignSelf: "flex-start", background: "#f2f1ec", padding: "10px 14px", borderRadius: "16px 16px 16px 4px", maxWidth: "92%" }} dangerouslySetInnerHTML={{ __html: m.html }} />
                            ))}
                            {busy && <div style={{ alignSelf: "flex-start", background: "#f2f1ec", padding: "14px 16px", borderRadius: "16px 16px 16px 4px", display: "flex", gap: 4 }}>{[0, 1, 2].map((d) => <i key={d} style={{ width: 6, height: 6, borderRadius: "50%", background: "#9a9ba0", animation: `akgDot 1.2s ${d * 0.15}s infinite` }} />)}</div>}
                        </div>
                        <div className="akg-sugg" style={{ display: "flex", flexWrap: narrow ? "nowrap" : "wrap", overflowX: narrow ? "auto" : undefined, gap: 6, padding: narrow ? "4px 16px 12px" : "4px 32px 12px" }}>
                            {STARTERS.map((s) => (
                                <button key={s} type="button" onClick={() => ask(s)} style={{ flex: "none", cursor: "pointer", font: `500 12px ${FONT}`, padding: "8px 12px", borderRadius: 999, border: "1px solid #d9d8d2", background: "#fff", color: "#141518" }}>{s}</button>
                            ))}
                        </div>
                        <div style={{ padding: "12px 12px 12px", boxSizing: "border-box", width: "100%" }}>
                        <form onSubmit={(e) => { e.preventDefault(); ask(q) }} style={{ margin: 0, padding: 0 }}>
                            <div className="akg-field" style={{ display: "flex", alignItems: "center", gap: 8, padding: "8px 8px 8px 16px", background: "#fff", border: "1px solid #f7f7f7", borderRadius: 16, boxShadow: "0 1px 3px 1px rgba(0,0,0,.15), 0 1px 2px rgba(0,0,0,.3)" }}>
                                <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} maxLength={200} aria-label="Ask a question about Kishore" placeholder="Ask about my projects, experience or AI work…" style={{ flex: 1, minWidth: 0, border: 0, padding: 0, minHeight: 36, font: `16px ${FONT}`, color: "#141518", outline: "none", background: "none" }} />
                                <button type="submit" aria-label="Ask" style={{ flex: "none", width: 36, height: 36, padding: 0, border: 0, borderRadius: 8, background: BLUE, color: "#fff", display: "grid", placeItems: "center", cursor: "pointer" }}>
                                    <svg viewBox="0 0 19 20" width="19" height="20" aria-hidden="true"><path fill="currentColor" d="M.45.14a.95.95 0 0 1 .92-.03l17.13 9.06a.94.94 0 0 1 0 1.67L1.37 19.89A.94.94 0 0 1 0 19.06v-7.18c0-.43.29-.81.71-.91l3.29-.83c.2-.05.2-.33 0-.39L.68 8.83A.95.95 0 0 1 0 7.92V.94C0 .61.17.31.45.14Z" /></svg>
                                </button>
                            </div>
                        </form>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}

addPropertyControls(AskGuide, {
    label: { type: ControlType.String, title: "Label", defaultValue: "Ask about me" },
})

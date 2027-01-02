import * as React from "react"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

// Impact: every bar is drawn from squares, and one square is 1% of where the measure started.

type Bar = { value: string; squares: number; before: string; after: string; title: string; text: string }
type Award = { year: string; title: string; detail: string }

const FONT = '"Google Sans", "Google Sans Flex", system-ui, sans-serif'
const src = (i: any) => (typeof i === "string" ? i : i?.src)
const ease = (p: number) => 1 - (1 - p) ** 3

const CSS = `.imp{container-type:inline-size;width:100%;color:#141518}.imp *{box-sizing:border-box}.imp p,.imp h3,.imp ul{margin:0;padding:0}.imp h3{font-weight:500;line-height:1.5}
.imp-s{position:relative;display:grid;grid-template-columns:repeat(5,1fr);gap:0 20px}.imp-s::before{content:"";grid-area:1/1/2/6;border-bottom:1px solid #e2e2db;height:566px}
.imp-a{position:absolute;left:0;top:0;width:max-content;max-width:100%}.imp-a h3{display:flex;align-items:center;gap:12px;color:#e40010;font-weight:600;font-size:clamp(24px,2.67cqw,32px);letter-spacing:-.02em}.imp-a img{height:1.25em;width:auto;display:block;mix-blend-mode:multiply}
.imp-a>div{display:flex;align-items:center;gap:clamp(20px,3cqw,36px);margin-top:20px}.imp-a .n{flex:none;color:#e40010;font-weight:600;font-size:clamp(84px,12.37cqw,148px);letter-spacing:-.05em;line-height:1;white-space:nowrap;font-variant-numeric:tabular-nums}.imp-a .t{font-size:clamp(17px,1.68cqw,20px);line-height:1.45;color:#333;width:222px}
.imp-b{display:contents}.imp-b .up{grid-row:1;align-self:end;padding-bottom:1px;min-width:0}.imp-b .n{font-size:clamp(38px,4.69cqw,56px);font-weight:600;letter-spacing:-.03em;line-height:1.1;margin-bottom:10px;white-space:nowrap;font-variant-numeric:tabular-nums}
.imp-b .bx{display:flex;align-items:flex-end;gap:12px}.imp-b svg{display:block;width:calc((100% - 12px)/2);max-width:99px;height:auto;flex:none}.imp-b svg.h{display:none}.imp-b .dn{grid-row:2;padding:16px 12px 0 0}.imp-b h3{font-size:18px}.imp-b .dn p{font-size:14px;line-height:1.5;color:#5f5f59;margin-top:4px}
.imp-k{display:flex;flex-wrap:wrap;align-items:center;gap:4px 20px;font-size:14px;line-height:1.5;color:#5f5f59;margin-top:24px}.imp-k span{display:flex;align-items:center;gap:8px;font-weight:500}.imp-k i{width:9px;height:9px;background:#dddcd6}.imp-k span+span i{background:#333}
.imp-r{display:grid;grid-template-columns:466fr 710fr;gap:20px;margin-top:40px}.imp-r h3{font-size:18px}.imp-l{padding:20px 0 28px}
.imp-q{display:flex;gap:10px;margin:24px 0 40px}.imp-q i{width:64px;aspect-ratio:1;border-radius:6px;background:#d7d0ff;transition:opacity .4s,scale .5s cubic-bezier(.2,.9,.2,1)}.imp-q i:first-child{background:#290fbc}.imp-q.w i+i{opacity:0;scale:.6}
.imp-l b{display:block;font-size:26px;font-weight:500;letter-spacing:-.015em;line-height:1.2;margin-bottom:4px}.imp-l p{font-size:16px;line-height:1.5;color:#5f5f59}.imp-l b{color:#141518}
.imp-g{background:#f6f5f3;border-radius:24px;padding:20px 0 8px 32px}.imp-g ul{list-style:none;margin-top:16px}.imp-g li{display:grid;grid-template-columns:44px 1fr 210px;gap:24px;border-top:1px solid #e2e2db;padding:13px 12px 13px 0;font-size:16px;line-height:1.5}.imp-g b{font-weight:500}.imp-g span{color:#5f5f59}.imp-g span:first-child{font-weight:500}
@container (max-width:915px){.imp-r{grid-template-columns:1fr;gap:32px}.imp-l{padding-inline:0}}
@container (max-width:715px){.imp-s{display:block}.imp-s::before{display:none}.imp-a{position:static;width:auto;margin-bottom:40px}.imp-a>div{display:block;margin-top:8px}.imp-a .n{font-size:clamp(84px,29.5cqw,148px)}.imp-a .t{font-size:20px;width:auto;max-width:24em;margin-top:16px}
.imp-b{display:block;border-top:1px solid #e2e2db;padding:20px 0 28px}.imp-b .n{font-size:44px;line-height:1.08}.imp-b .bx{display:block}.imp-b svg.v{display:none}.imp-b svg.h{display:block;max-width:none;margin-bottom:6px}.imp-b .dn{padding:4px 0 0}.imp-b .dn p{margin-top:2px}.imp-k{margin-top:0}}
@container (max-width:500px){.imp-q{gap:8px}.imp-q i{width:48px}.imp-l b{font-size:22px}.imp-g{padding:20px 20px 8px}.imp-g li{grid-template-columns:44px 1fr;gap:0 16px;padding-right:0}.imp-g li span:last-child{grid-column:2;font-size:14px}}`

// Upright: ten across, filling upward. On phones: five down, filling to the right.
const Squares = ({ n, max, color }: { n: number; max: number; color: string }) => {
    const draw = (k: number, flat: boolean) => {
        const len = Math.ceil(max / k)
        let d = ""
        for (let i = 0; i < n; i++) {
            const a = Math.floor(i / k), b = i % k
            d += "M" + (flat ? a : b) * 10 + " " + (flat ? b : len - 1 - a) * 10 + "h9v9h-9z"
        }
        return { d, len }
    }
    const v = draw(10, false), h = draw(5, true)
    return (
        <>
            <svg className="v" viewBox={`0 0 99 ${v.len * 10 - 1}`} fill={color}><path d={v.d} /></svg>
            <svg className="h" viewBox={`0 0 ${h.len * 10 - 1} 49`} fill={color} style={{ width: (h.len / 60) * 100 + "%" }}><path d={h.d} /></svg>
        </>
    )
}

// Runs once from 0 to 1 when the element first comes on screen. Starts finished when motion is reduced.
const useReveal = (still: boolean) => {
    const ref = React.useRef<any>(null)
    const [p, setP] = React.useState(1)
    React.useEffect(() => {
        const el = ref.current
        if (still || !el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        let raf = 0
        setP(0)
        const io = new IntersectionObserver((list) => {
            if (!list.some((e) => e.isIntersecting)) return
            io.disconnect()
            const t0 = performance.now()
            const step = (t: number) => { const x = Math.max(0, Math.min(1, (t - t0) / 1300)); setP(x); if (x < 1) raf = requestAnimationFrame(step) }
            raf = requestAnimationFrame(step)
        }, { threshold: 0.2 })
        io.observe(el)
        return () => { io.disconnect(); cancelAnimationFrame(raf) }
    }, [still])
    return [ref, p] as const
}
const counted = (s: string, p: number) => (p >= 1 ? s : s.replace(/\d+/, (m) => String(Math.round(+m * ease(p)))))

const Tower = ({ bar, i, still }: { bar: Bar; i: number; still: boolean }) => {
    const [ref, p] = useReveal(still)
    const max = Math.max(100, bar.squares)
    return (
        <div className="imp-b">
            <div className="up" ref={ref} style={{ gridColumn: i + 1, color: bar.after }}>
                <p className="n" aria-label={bar.value}>{counted(bar.value, p)}</p>
                <div className="bx" aria-hidden="true">
                    <Squares n={100} max={100} color={bar.before} />
                    <Squares n={Math.round(100 + (bar.squares - 100) * ease(p))} max={max} color={bar.after} />
                </div>
            </div>
            <div className="dn" style={{ gridColumn: i + 1 }}><h3>{bar.title}</h3><p>{bar.text}</p></div>
        </div>
    )
}

interface Props { logo?: any; app: string; big: string; bigText: string; bars: Bar[]; team: number; teamLabel: string; teamTitle: string; teamText: string; awards: Award[]; style?: React.CSSProperties }

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1176
 */
export default function ImpactChart({ logo, app, big, bigText, bars = [], team = 5, teamLabel = "As a Lead Designer", teamTitle, teamText, awards = [], style }: Props) {
    const still = useIsStaticRenderer()
    const [a, pa] = useReveal(still)
    const [q, pq] = useReveal(still)
    return (
        <div className="imp" style={{ ...style, width: "100%", fontFamily: FONT }}>
            <style>{CSS}</style>
            <div className="imp-s">
                <div className="imp-a" ref={a}>
                    <h3>{src(logo) && <img src={src(logo)} alt="Airtel" />}{app}</h3>
                    <div><p className="n" aria-label={big}>{counted(big, pa)}</p><p className="t">{bigText}</p></div>
                </div>
                {bars.map((b, i) => <Tower key={i} bar={b} i={i} still={still} />)}
            </div>
            <div className="imp-k"><span><i />Before</span><span><i />After</span><p>One square is 1% of the starting point</p></div>
            <div className="imp-r">
                <div className="imp-l">
                    <h3>{teamLabel}</h3>
                    <div className={"imp-q" + (pq > 0 ? "" : " w")} ref={q} aria-hidden="true">{Array.from({ length: team }, (_, i) => <i key={i} style={{ transitionDelay: i * 0.15 + "s" }} />)}</div>
                    <p><b>{teamTitle}</b>{teamText}</p>
                </div>
                <div className="imp-g"><h3>Recognition</h3><ul>{awards.map((w, i) => <li key={i}><span>{w.year}</span><b>{w.title}</b><span>{w.detail}</span></li>)}</ul></div>
            </div>
        </div>
    )
}

const text = (title: string, defaultValue?: string) => ({ type: ControlType.String, title, defaultValue } as any)
addPropertyControls(ImpactChart, {
    logo: { type: ControlType.ResponsiveImage, title: "Logo" },
    app: text("App", "Thanks App"),
    big: text("Big number", "100M+"),
    bigText: { ...text("Big text", "Downloads at a 4.3★ rating, plus Payments Bank and UPI for 100M+ active users."), displayTextArea: true },
    bars: {
        type: ControlType.Array,
        title: "Bars",
        maxCount: 5,
        control: { type: ControlType.Object, controls: { value: text("Value"), squares: { type: ControlType.Number, title: "After, %", min: 0, max: 300, step: 1 }, before: { type: ControlType.Color, title: "Before" }, after: { type: ControlType.Color, title: "After" }, title: text("Title"), text: text("Text") } },
        defaultValue: [
            { value: "−58%", squares: 42, before: "#c5c4fe", after: "#100ea9", title: "Time to build a bot", text: "Freshworks Freshbots, with 44% fewer setup tickets" },
            { value: "−56%", squares: 44, before: "#bfebd7", after: "#134b32", title: "Time to finish tasks", text: "ServiceNow SecOps analysts, within SLA" },
            { value: "−32%", squares: 68, before: "#b8e4ff", after: "#084468", title: "Goals support tickets", text: "Mesh.ai, with large-customer retention at 100%" },
            { value: "+120%", squares: 220, before: "#b8e4ff", after: "#084468", title: "NPS", text: "Mesh.ai, with a CSAT score of 3.6/5" },
            { value: "3×", squares: 300, before: "#ffe8b7", after: "#5e4308", title: "Monthly active users", text: "Times Card, from 1,700 to 5,100" },
        ],
    } as any,
    team: { type: ControlType.Number, title: "Team", min: 1, max: 5, step: 1, defaultValue: 5 },
    teamLabel: text("Team label", "As a Lead Designer"),
    teamTitle: text("Team title", "From one designer to five"),
    teamText: text("Team text", "Mesh.ai, with 100% OKR completion"),
    awards: {
        type: ControlType.Array,
        title: "Recognition",
        control: { type: ControlType.Object, controls: { year: text("Year"), title: text("Title"), detail: text("Detail") } },
        defaultValue: [
            { year: "2023", title: "Top-rated mentor on ADPList", detail: "Designers in 15 countries" },
            { year: "2020", title: "Q4 Innovation Award, ServiceNow SecOps", detail: "MITRE ATT&CK" },
            { year: "2019", title: "Curated SAASD at Freshworks", detail: "8 speakers, 500+ attendees" },
            { year: "2016", title: "Gold Award", detail: "Airtel Apps campaign" },
        ],
    } as any,
})

import * as React from "react"
import { createPortal } from "react-dom"
import { addPropertyControls, ControlType, useIsStaticRenderer } from "framer"

// Project card cover: a silent looping video. The expand button (or a click anywhere on the
// cover) opens the full video with sound, from the start.

const FONT = '"Google Sans", "Google Sans Flex", system-ui, sans-serif'
const OPEN = "card-video-open"
const STATE = "card-video-state"
let playerOpen = false
const src = (i: any) => (typeof i === "string" ? i : i?.src)

const CSS = `.cvx{position:absolute;inset:0;display:block;width:100%;height:100%;margin:0;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
.cvx:focus-visible{outline:3px solid #2143db;outline-offset:-3px;border-radius:24px}
.cvx-w{position:absolute;inset:0;margin:auto;width:82%;height:fit-content;aspect-ratio:480/264;border-radius:16px;overflow:hidden;background:#fcfdfb;display:block}
.cvx-w img,.cvx-w video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}
.cvx-w video{pointer-events:none;opacity:0;transition:opacity .35s}.cvx-w video.on{opacity:1}
.cvx-e{position:absolute;right:10px;top:10px;width:48px;height:48px;border-radius:50%;display:grid;place-items:center;color:#2143db;background:#e5e5e5eb;transition:background .2s,color .2s}
.cvx-e svg{width:24px;height:24px;fill:currentColor;transition:scale .3s cubic-bezier(.2,.9,.2,1)}
@media(hover:hover){.cvx:hover .cvx-e{background:#2143db;color:#fff}.cvx:hover .cvx-e svg{scale:1.12}}
@media(max-width:480px){.cvx-e{width:44px;height:44px;right:8px;top:8px}.cvx-e svg{width:20px;height:20px}}
.cvd{border:0;padding:0;margin:auto;box-sizing:border-box;width:min(1080px,calc(100vw - 24px),calc((100dvh - 250px)*1.78));min-width:min(560px,calc(100vw - 24px));max-width:none;max-height:calc(100dvh - 48px);border-radius:28px;overflow:auto;background:#fff;color:#161615}
.cvd *{box-sizing:border-box}.cvd::backdrop{background:#14110f8c}
.cvd-h{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:18px 20px 16px 24px}
.cvd-h h2{margin:0;font-size:24px;line-height:1.2;font-weight:500;letter-spacing:-.02em}.cvd-h p{margin:2px 0 0;font-size:16px;line-height:1.5;color:#5f5f59}
.cvd-x{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:#f3f3ef;color:inherit;font-size:24px;line-height:1;cursor:pointer;display:grid;place-items:center}
.cvd video{display:block;width:100%;aspect-ratio:16/9;background:#fff}
.cvd-f{display:flex;flex-wrap:wrap;gap:12px;justify-content:space-between;padding:18px 24px 22px}.cvd-f>div{display:flex;flex-wrap:wrap;gap:12px}
.cvd-b{font-family:inherit;display:inline-flex;align-items:center;gap:8px;min-height:48px;padding:0 22px;border-radius:99px;border:1px solid #e2e2db;background:#fff;color:#161615;font-size:16px;font-weight:500;line-height:1.2;text-decoration:none;white-space:nowrap;cursor:pointer;transition:.2s}
.cvd-b:hover{border-color:#161615}.cvd-b.k{background:#2143db;border-color:#2143db;color:#fff}.cvd-b.k:hover{background:#142c9c;border-color:#142c9c}
.cvd button:focus-visible,.cvd a:focus-visible{outline:3px solid #2143db;outline-offset:2px}
@media(max-width:480px){.cvd-f{padding:16px;gap:8px}.cvd-f>div{gap:8px}.cvd-b{padding:0 16px;font-size:15px}}`

interface Props {
    project: string
    name: string
    detail: string
    poster?: any
    cardVideo: string
    fullVideo: string
    caseStudy: string
    prototype: string
    next: string
    nextName: string
    style?: React.CSSProperties
}

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight any-prefer-fixed
 * @framerIntrinsicWidth 560
 * @framerIntrinsicHeight 330
 */
export default function CardVideo({ project, name, detail, poster, cardVideo, fullVideo, caseStudy, prototype, next, nextName, style }: Props) {
    const isStatic = useIsStaticRenderer()
    const cover = React.useRef<HTMLButtonElement>(null)
    const box = React.useRef<HTMLSpanElement>(null)
    const loop = React.useRef<HTMLVideoElement>(null)
    const dialog = React.useRef<HTMLDialogElement>(null)
    const from = React.useRef<DOMRect | null>(null)
    const [open, setOpen] = React.useState(false)

    // Silent loop: plays only while the card is on screen and no player is open.
    React.useEffect(() => {
        const v = loop.current, el = cover.current
        if (isStatic || !v || !el || !cardVideo) return
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator as any).connection?.saveData) return
        let shown = false
        const on = () => v.classList.add("on")
        const sync = () => {
            if (!shown || playerOpen || document.hidden) return v.pause()
            if (!v.src) { v.muted = true; v.src = cardVideo + "#t=3" }
            v.play().catch(() => {})
        }
        const io = new IntersectionObserver((list) => { for (const e of list) shown = e.intersectionRatio >= 0.5; sync() }, { threshold: [0, 0.5] })
        io.observe(el)
        v.addEventListener("playing", on)
        window.addEventListener(STATE, sync)
        document.addEventListener("visibilitychange", sync)
        return () => { io.disconnect(); v.removeEventListener("playing", on); window.removeEventListener(STATE, sync); document.removeEventListener("visibilitychange", sync) }
    }, [isStatic, cardVideo])

    // "Next" in another card's player opens this one.
    React.useEffect(() => {
        const on = (e: any) => { if (e.detail === project) { from.current = null; setOpen(true) } }
        window.addEventListener(OPEN, on)
        return () => window.removeEventListener(OPEN, on)
    }, [project])

    React.useEffect(() => {
        const d = dialog.current
        if (!open || !d) return
        if (!d.open) d.showModal()
        playerOpen = true
        window.dispatchEvent(new Event(STATE))
        const v = d.querySelector("video")!
        const r = from.current
        if (r && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            const b = v.getBoundingClientRect(), o = d.getBoundingClientRect(), s = r.width / b.width
            d.animate([{ transformOrigin: "0 0", transform: `translate(${r.x - o.x - (b.x - o.x) * s}px,${r.y - o.y - (b.y - o.y) * s}px) scale(${s})`, opacity: 0.3 }, { transformOrigin: "0 0", transform: "none", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.2,.9,.2,1)" })
        }
        v.play().catch(() => {})
        return () => { playerOpen = !!document.querySelector(".cvd[open]"); window.dispatchEvent(new Event(STATE)) }
    }, [open])

    const close = () => dialog.current?.close()
    return (
        <div style={{ ...style, position: "relative", width: "100%", height: "100%" }}>
            <style>{CSS}</style>
            <button ref={cover} type="button" className="cvx" aria-label={`Expand the ${name} video, with sound`} title="Expand with sound"
                onClick={() => { from.current = box.current?.getBoundingClientRect() || null; setOpen(true) }}>
                <span ref={box} className="cvx-w">
                    {src(poster) && <img src={src(poster)} alt="" />}
                    {!isStatic && <video ref={loop} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />}
                    <span className="cvx-e"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 11.5A2.5 2.5 0 0 1 5 14v5h5a2.5 2.5 0 0 1 0 5H2.5A2.5 2.5 0 0 1 0 21.5V14a2.5 2.5 0 0 1 2.5-2.5ZM21.5 0A2.5 2.5 0 0 1 24 2.5V10a2.5 2.5 0 0 1-5 0V5h-5a2.5 2.5 0 0 1 0-5h7.5Z" /></svg></span>
                </span>
            </button>
            {open && createPortal(
                <dialog ref={dialog} className="cvd" aria-label={`${name}, quick demo`} style={{ fontFamily: FONT }} onClose={() => setOpen(false)} onClick={(e) => { if (e.target === e.currentTarget) close() }}>
                    <div className="cvd-h"><div><h2>{name}</h2><p>{detail}, quick demo</p></div><button type="button" className="cvd-x" aria-label="Close" onClick={close}>×</button></div>
                    <video src={fullVideo} poster={src(poster)} controls playsInline preload="metadata" />
                    <div className="cvd-f">
                        <div><a className="cvd-b k" href={caseStudy} target="_blank" rel="noopener">Detailed Case Study</a><a className="cvd-b" href={prototype} target="_blank" rel="noopener">Prototype</a></div>
                        {next && <button type="button" className="cvd-b" onClick={() => { window.dispatchEvent(new CustomEvent(OPEN, { detail: next })); close() }}>Next: {nextName} <span aria-hidden="true">→</span></button>}
                    </div>
                </dialog>, document.body)}
        </div>
    )
}

const text = (title: string) => ({ type: ControlType.String, title } as any)
addPropertyControls(CardVideo, {
    project: text("Project key"),
    name: text("Name"),
    detail: text("Detail"),
    poster: { type: ControlType.ResponsiveImage, title: "Still" },
    cardVideo: text("Card video"),
    fullVideo: text("Full video"),
    caseStudy: text("Case study"),
    prototype: text("Prototype"),
    next: text("Next key"),
    nextName: text("Next name"),
})

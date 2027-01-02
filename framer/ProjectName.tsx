import * as React from "react"
import { addPropertyControls, ControlType } from "framer"

// Project name under a card: one line when there is room, otherwise name above detail.
const CSS = `.pjn{container-type:inline-size;width:100%}.pjn p{display:flex;align-items:baseline;gap:0 10px;margin:0;font:400 16px/1.5 "Google Sans","Google Sans Flex",system-ui,sans-serif;color:#5f5f59}.pjn b{font-size:22px;line-height:1.3;font-weight:600;letter-spacing:-.01em;color:#141518}@container (max-width:545px){.pjn p{display:block}.pjn b,.pjn span{display:block}}@container (max-width:440px){.pjn b{font-size:20px}}`

/**
 * @framerSupportedLayoutWidth any-prefer-fixed
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 560
 */
export default function ProjectName({ name = "Project", detail = "Detail", style }: { name: string; detail: string; style?: React.CSSProperties }) {
    return <div className="pjn" style={{ ...style, width: "100%" }}><style>{CSS}</style><p><b>{name}</b> <span>{detail}</span></p></div>
}

addPropertyControls(ProjectName, { name: { type: ControlType.String, title: "Name" }, detail: { type: ControlType.String, title: "Detail" } })

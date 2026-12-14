import * as React from "react"
import { flushSync } from "react-dom"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
const projects = [
    {
        name: "Trace.ly",
        tag: "HTML · LOCAL AI",
        cue: "SIGNAL / 01",
        tone: "#192633",
        text: "A phishing analysis prototype that combines URL, text and page signals with local LLM reasoning.",
        repo: "Trace.ly",
    },
    {
        name: "Productivity Heatmap",
        tag: "JAVASCRIPT · CHROME EXTENSION",
        cue: "TIME / 02",
        tone: "#A63D28",
        text: "A privacy friendly browser extension that tracks browsing time and displays it in a weekly heatmap.",
        repo: "productivity-heatmap",
    },
    {
        name: "MTiny-LLM",
        tag: "C++",
        cue: "MODELS / 03",
        tone: "#192633",
        text: "A C++ project exploring small language models.",
        repo: "MTiny-LLM",
    },
    {
        name: "Skill Cabinet",
        tag: "RUST · DEVELOPER TOOL",
        cue: "TOOLS / 04",
        tone: "#52606B",
        text: "An app for adding skills directly to Claude Code.",
        repo: "Skill-cabinet",
    },
]
type PortfolioTheme = "paper" | "ink"
const themeStorageKey = "mukesh-portfolio-theme"

function ThemeSwitch({
    theme,
    onChange,
}: {
    theme: PortfolioTheme
    onChange: (theme: PortfolioTheme, button: HTMLButtonElement) => void
}) {
    return (
        <div className="mk-theme-switch" role="group" aria-label="Colour theme">
            <button
                type="button"
                aria-pressed={theme === "paper"}
                onClick={(event) => onChange("paper", event.currentTarget)}
            >
                <span className="mk-theme-dot" aria-hidden="true" />
                Paper
            </button>
            <button
                type="button"
                aria-pressed={theme === "ink"}
                onClick={(event) => onChange("ink", event.currentTarget)}
            >
                <span className="mk-theme-dot" aria-hidden="true" />
                Ink
            </button>
        </div>
    )
}

function ExploreWorkButton({
    reducedMotion,
}: {
    reducedMotion: boolean | null
}) {
    const move = (event: React.PointerEvent<HTMLAnchorElement>) => {
        if (reducedMotion || event.pointerType !== "mouse") return
        const link = event.currentTarget
        const bounds = link.getBoundingClientRect()
        const offsetX = (event.clientX - bounds.left - bounds.width / 2) * 0.18
        const offsetY = (event.clientY - bounds.top - bounds.height / 2) * 0.22
        link.style.setProperty(
            "--mk-pull-x",
            Math.max(-12, Math.min(12, offsetX)) + "px"
        )
        link.style.setProperty(
            "--mk-pull-y",
            Math.max(-6, Math.min(6, offsetY)) + "px"
        )
    }
    const reset = (event: React.PointerEvent<HTMLAnchorElement>) => {
        event.currentTarget.style.removeProperty("--mk-pull-x")
        event.currentTarget.style.removeProperty("--mk-pull-y")
    }
    return (
        <a
            className="ed-work-link"
            href="#work"
            onPointerMove={move}
            onPointerLeave={reset}
            onPointerCancel={reset}
        >
            Explore the work <span aria-hidden="true">↓</span>
        </a>
    )
}

function BottomGlass() {
    const overlay = React.useRef<HTMLDivElement>(null)
    const [footerVisible, setFooterVisible] = React.useState(false)
    React.useEffect(() => {
        const footer = overlay.current
            ?.closest("main")
            ?.querySelector(".contact-bottom")
        if (!footer || typeof IntersectionObserver !== "function") return
        const observer = new IntersectionObserver(
            ([entry]) => {
                setFooterVisible(entry.intersectionRatio >= 0.5)
            },
            { threshold: 0.5 }
        )
        observer.observe(footer)
        return () => observer.disconnect()
    }, [])
    return (
        <div
            ref={overlay}
            className="mk-bottom-glass"
            aria-hidden="true"
            data-footer-visible={footerVisible}
        >
            <span />
            <span />
            <span />
        </div>
    )
}

function ScrollProgress({ reducedMotion }: { reducedMotion: boolean | null }) {
    const [scroll, setScroll] = React.useState({ visible: false, progress: 0 })
    React.useEffect(() => {
        let frame = 0
        const update = () => {
            frame = 0
            const page = document.scrollingElement
            if (!page) return
            const distance = Math.max(0, page.scrollHeight - page.clientHeight)
            setScroll({
                visible: page.scrollTop > 220 && distance > 0,
                progress: distance
                    ? Math.max(
                          0,
                          Math.min(100, (page.scrollTop / distance) * 100)
                      )
                    : 0,
            })
        }
        const schedule = () => {
            if (!frame) frame = window.requestAnimationFrame(update)
        }
        update()
        window.addEventListener("scroll", schedule, { passive: true })
        window.addEventListener("resize", schedule)
        const observer = new ResizeObserver(schedule)
        observer.observe(document.body)
        return () => {
            window.removeEventListener("scroll", schedule)
            window.removeEventListener("resize", schedule)
            observer.disconnect()
            if (frame) window.cancelAnimationFrame(frame)
        }
    }, [])
    return (
        <button
            className="mk-scroll-progress"
            type="button"
            aria-label="Back to top"
            data-visible={scroll.visible}
            tabIndex={scroll.visible ? 0 : -1}
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: reducedMotion ? "instant" : "smooth",
                })
            }
        >
            <svg viewBox="0 0 44 44" aria-hidden="true" focusable="false">
                <circle className="mk-scroll-track" cx="22" cy="22" r="19" />
                <circle
                    className="mk-scroll-fill"
                    cx="22"
                    cy="22"
                    r="19"
                    pathLength="100"
                    strokeDasharray={scroll.progress + " 100"}
                />
                <path className="mk-scroll-arrow" d="M22 29V15m-5 5 5-5 5 5" />
            </svg>
        </button>
    )
}

const ease = [0.22, 1, 0.36, 1] as const
function ProjectArt({ project }) {
    return (
        <div
            className="mk-art"
            style={{ backgroundColor: project.tone }}
            aria-hidden="true"
        >
            <span>{project.cue}</span>
            {project.repo === "productivity-heatmap" ? (
                <div className="project-heatmap">
                    {Array.from({ length: 35 }, (_, i) => (
                        <i
                            key={i}
                            style={{
                                opacity: 0.2 + ((i * 7 + (i % 3)) % 11) / 14,
                            }}
                        />
                    ))}
                </div>
            ) : (
                <div
                    className={
                        project.repo === "MTiny-LLM"
                            ? "project-flow project-model-visual"
                            : "project-flow"
                    }
                >
                    {project.repo === "MTiny-LLM" ? (
                        <div className="model-visual">
                            <i />
                            <i />
                            <i />
                            <b>LLM</b>
                            <small>C++ · INFERENCE</small>
                        </div>
                    ) : (
                        (project.repo === "Trace.ly"
                            ? ["URL", "Text", "Visual", "Risk score"]
                            : ["Find a skill", "Add to Claude Code"]
                        ).map((label) => <b key={label}>{label}</b>)
                    )}
                </div>
            )}
        </div>
    )
}
function ArtworkSwap({ index, reduce, secondary = false }) {
    const project = projects[index]
    return (
        <div className={"ed-swap" + (secondary ? " secondary" : "")}>
            <AnimatePresence initial={false}>
                <motion.div
                    key={project.repo}
                    className="ed-frame"
                    initial={reduce ? false : { opacity: 0, scale: 1.045 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.36, ease }}
                >
                    <ProjectArt project={project} />
                </motion.div>
            </AnimatePresence>
        </div>
    )
}
function ReactiveName({ text }: { text: string }) {
    return (
        <span className="mk-name-word" aria-label={text}>
            {Array.from(text).map((letter, index) => (
                <span aria-hidden="true" className="mk-glyph" key={index}>
                    <span className="mk-glyph-ink">
                        {letter === " " ? "\u00a0" : letter}
                    </span>
                </span>
            ))}
        </span>
    )
}

function TideText({ text }) {
    let offset = 0
    return (
        <span className="tide-text" aria-label={text}>
            {String(text)
                .split(" ")
                .map((word, w) => (
                    <React.Fragment key={w}>
                        {w > 0 ? " " : null}
                        <span className="tide-word" aria-hidden="true">
                            {Array.from(word).map((letter, i) => (
                                <span
                                    key={i}
                                    className="tide-letter"
                                    style={{
                                        animationDelay: offset++ * 24 + "ms",
                                    }}
                                >
                                    {letter}
                                </span>
                            ))}
                        </span>
                    </React.Fragment>
                ))}
        </span>
    )
}
const skillIcons = {
    "Unreal Engine": "unrealengine",
    Blender: "blender",
    Python: "python",
    JavaScript: "javascript",
    "C++": "cplusplus",
    Rust: "rust",
    "Next.js": "nextdotjs",
    "React Native": "react",
    Flask: "flask",
    FastAPI: "fastapi",
    Supabase: "supabase",
    Ollama: "ollama",
    "Claude Code": "claude",
    Codex: "openai",
    "After Effects": "adobeaftereffects",
    Photoshop: "adobephotoshop",
    "DaVinci Resolve": "davinciresolve",
    Illustrator: "adobeillustrator",
}
const adobeIcons = {
    "After Effects": "aftereffects",
    Photoshop: "photoshop",
    Illustrator: "illustrator",
}
const skillMarks = {
    "Unreal Engine": "UE",
    Blender: "Bl",
    "After Effects": "Ae",
    Photoshop: "Ps",
    Illustrator: "Ai",
    "DaVinci Resolve": "DR",
    Codex: "CX",
    "Claude Code": "CC",
    "Local LLM integration": "AI",
}
function SkillIcon({ name }) {
    const [failed, setFailed] = React.useState(false)
    const icon = skillIcons[name]
    const adobe = adobeIcons[name]
    const url = adobe
        ? "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/" +
          adobe +
          "/" +
          adobe +
          "-plain.svg"
        : icon
          ? "https://cdn.simpleicons.org/" + icon + "/000000"
          : null
    return (
        <span className="stack-logo" aria-hidden="true">
            {url && !failed ? (
                <img alt="" src={url} onError={() => setFailed(true)} />
            ) : (
                skillMarks[name] || name.slice(0, 2)
            )}
        </span>
    )
}
/**
 * @framerSupportedLayoutWidth any
 * @framerSupportedLayoutHeight auto
 * @framerIntrinsicWidth 1200
 */
export default function OrbitalPortfolio({
    style,
    name = "Mukesh Kumar",
    accent = "#192633",
    paper = "#F5F1E8",
    email = "",
    resume = "",
}) {
    const reduce = useReducedMotion()
    const [theme, setTheme] = React.useState<PortfolioTheme>("paper")
    const isCanvas = false
    React.useEffect(() => {
        if (isCanvas) return
        try {
            if (window.localStorage.getItem(themeStorageKey) === "ink")
                setTheme("ink")
        } catch {}
    }, [isCanvas])
    const changeTheme = (next: PortfolioTheme, button: HTMLButtonElement) => {
        if (next === theme) return
        const applyTheme = () => {
            setTheme(next)
            if (isCanvas) return
            try {
                window.localStorage.setItem(themeStorageKey, next)
            } catch {}
        }
        if (
            isCanvas ||
            reduce ||
            typeof document.startViewTransition !== "function"
        ) {
            applyTheme()
            return
        }
        const root = document.documentElement
        if (root.hasAttribute("data-mk-theme-reveal")) return
        const bounds = button.getBoundingClientRect()
        const x = bounds.left + bounds.width / 2
        const y = bounds.top + bounds.height / 2
        const radius = Math.hypot(
            Math.max(x, window.innerWidth - x),
            Math.max(y, window.innerHeight - y)
        )
        root.style.setProperty("--mk-reveal-x", x + "px")
        root.style.setProperty("--mk-reveal-y", y + "px")
        root.style.setProperty("--mk-reveal-radius", Math.ceil(radius) + "px")
        root.setAttribute("data-mk-theme-reveal", "")
        const cleanup = () => {
            root.removeAttribute("data-mk-theme-reveal")
            root.style.removeProperty("--mk-reveal-x")
            root.style.removeProperty("--mk-reveal-y")
            root.style.removeProperty("--mk-reveal-radius")
        }
        try {
            const transition = document.startViewTransition(() =>
                flushSync(applyTheme)
            )
            void transition.finished.then(cleanup, cleanup)
        } catch {
            cleanup()
            applyTheme()
        }
    }
    const [greeting, setGreeting] = React.useState(0)
    const [greetingOpen, setGreetingOpen] = React.useState(false)
    const [interest, setInterest] = React.useState("")
    const greetings = ["hello.", "namaste.", "hi there.", "hey, you.", "hiya."]
    const showGreeting = () => {
        setGreeting((i) => (i % 4) + 1)
        setGreetingOpen(true)
    }
    const [active, setActive] = React.useState(0)
    const [highlight, setHighlight] = React.useState(false)
    return (
        <main
            className="mk"
            onClick={(event) => {
                if (
                    event.defaultPrevented ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                )
                    return
                const target = (event.target as HTMLElement).closest?.(
                    'a[href^="#project-"]'
                )
                if (!target || !event.currentTarget.contains(target)) return
                const href = target.getAttribute("href")
                const mobileCard =
                    href &&
                    event.currentTarget.querySelector<HTMLElement>(
                        "#mobile-" + href.slice(1)
                    )
                if (!mobileCard?.getClientRects().length) return
                event.preventDefault()
                window.location.hash = mobileCard.id
            }}
            data-theme={theme}
            style={
                {
                    ...style,
                    "--custom-paper": [
                        "#f3eee2",
                        "#faf4d5",
                        "#f7f2e9",
                        "#f5f1e8",
                        "rgb(250,244,213)",
                    ].includes(paper.toLowerCase().replace(/\s/g, ""))
                        ? undefined
                        : paper,
                    "--custom-accent": [
                        "#254e43",
                        "#481d16",
                        "#2b1b24",
                        "#192633",
                        "rgb(72,29,22)",
                    ].includes(accent.toLowerCase().replace(/\s/g, ""))
                        ? undefined
                        : accent,
                } as React.CSSProperties
            }
        >
            <style>{`@import url("https://fonts.googleapis.com/css2?family=Gloock&family=Manrope:wght@400;500;600;700&display=swap");
 .mk{container-type:inline-size;width:100%;background:var(--paper);color:var(--text);font:16px system-ui,sans-serif}.mk *{box-sizing:border-box}.mk a{color:inherit;text-underline-offset:5px}.mk a:focus-visible{outline:2px solid currentColor;outline-offset:5px}.mk h1,.mk h2,.mk h3,.mk p{margin:0}.mk .shell{width:min(1340px,calc(100% - 80px));margin:auto}.mk nav{display:flex;justify-content:space-between;gap:16px;padding:24px 0;border-bottom:1px solid var(--divider)}.mk nav div{display:flex;gap:20px}.mk nav a{text-decoration:none}.mk .hero{padding:45px 0 55px}.mk h1{font:400 clamp(56px,16cqw,210px)/.94 Georgia,serif;letter-spacing:-.10em;color:var(--accent);padding-right:.12em}.mk .hero-body{display:grid;grid-template-columns:minmax(0,1.45fr) minmax(170px,.55fr);align-items:end;gap:24px;margin-top:35px}.mk .lead{font:400 clamp(22px,4cqw,55px)/1.03 Georgia,serif;letter-spacing:-.045em;max-width:19ch;margin:20px 0 29px}.mk small{font:700 11px/1.4 monospace;letter-spacing:.10em}.mk .feature{margin:0;min-width:0}.mk .feature figcaption{font-size:12px;margin-top:9px}.mk-art{color:#fff9e8;aspect-ratio:1.55;position:relative;overflow:hidden;display:grid;place-items:center;background-image:linear-gradient(#fff2 1px,transparent 1px),linear-gradient(90deg,#fff2 1px,transparent 1px);background-size:18px 18px}.mk-art span{position:absolute;top:12px;left:12px;font:11px monospace}.mk-mark{width:58%;height:54%;position:relative;transform:rotate(-14deg)}.mk-mark i{position:absolute;inset:0;border:1px solid #fff9e8;border-radius:50%;transform:rotate(25deg)}.mk-mark i:nth-child(2){transform:rotate(-29deg);inset:7%}.mk-mark i:nth-child(3){transform:rotate(86deg);inset:12%}.mk section:not(.hero){border-top:1px solid var(--divider);padding:55px 0}.mk h2{font:400 clamp(35px,7cqw,88px)/1 Georgia,serif;letter-spacing:-.065em;margin-bottom:30px}.mk .grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px}.mk article{min-width:0}.mk h3{margin:8px 0;font:400 29px/1.05 Georgia,serif}.mk article small{display:block;margin-top:14px}.mk article p,.mk .about p{line-height:1.55;max-width:58ch}.mk .contact{background:var(--accent);color:white}.mk .contact a{display:inline-block;margin-top:15px}.mk .contact{background:var(--paper);color:var(--text);min-height:100svh;padding:0;border-top:0}.mk .contact .contact-shell{width:calc(100% - 64px);min-height:100svh;display:grid;grid-template-rows:1fr auto auto;align-content:space-between;padding:38px 0 22px}.mk .contact .contact-lead{display:grid;grid-template-columns:minmax(0,1fr) minmax(235px,.55fr);align-items:end;gap:32px}.mk .contact .contact-lead h2{font:400 clamp(44px,10.5cqw,170px)/.84 Gloock,Georgia,serif;letter-spacing:-.075em;margin:0;max-width:none}.mk .contact .contact-lead h2 .contact-question{display:inline-block}
.mk .contact .contact-question>span{display:inline-block;color:inherit;pointer-events:none;transform-origin:50% 72%;transition:transform .36s cubic-bezier(.22,1,.36,1),color .22s ease}
.mk .contact .contact-question:hover>span{color:var(--hover);transform:translateY(-.04em) rotate(5deg)}
@media(prefers-reduced-motion:reduce){.mk .contact .contact-question>span{transition:none}.mk .contact .contact-question:hover>span{transform:none}}.mk .contact .contact-lead p{max-width:33ch;line-height:1.65;margin:0 0 18px}.mk .contact .contact-details{display:grid;grid-template-columns:1fr .64fr;gap:80px;align-items:end;padding:55px 0 24px}.mk .contact .contact-email small,.mk .contact .contact-elsewhere>small{display:block;font:11px/1.4 monospace;letter-spacing:.12em;margin-bottom:16px}.mk .contact .contact-email>a{display:inline-block;margin:0;font:400 clamp(24px,3.3cqw,48px)/1.05 Gloock,Georgia,serif;text-decoration:none;color:inherit}.mk .contact .contact-email>span{display:block;color:var(--muted);margin-top:14px;font-size:14px}.mk .contact .contact-elsewhere a{display:flex;justify-content:space-between;align-items:center;border-top:1px solid var(--divider);padding:12px 0;text-decoration:none;color:inherit;margin:0}.mk .contact .contact-elsewhere a:last-child{border-bottom:1px solid var(--divider)}.mk .contact .contact-bottom{border-top:1px solid var(--divider);padding-top:16px;display:flex;justify-content:space-between;gap:20px;color:var(--muted);font-size:12px}.mk .project-model-visual{display:grid;place-items:center;width:58%;aspect-ratio:1;position:relative;grid-template-columns:1fr;border:1px solid #E3EAF066;border-radius:50%;background:radial-gradient(circle,#E3EAF013,transparent 68%);box-shadow:0 0 40px #E3EAF010}.mk .project-model-visual:before,.mk .project-model-visual:after{content:'';position:absolute;inset:12% 26%;border:1px solid #E3EAF099;border-radius:50%;transform:rotate(35deg)}.mk .project-model-visual:after{inset:24% 5%;transform:rotate(-35deg)}.mk .project-model-visual b{position:relative;z-index:1;display:grid;place-items:center;width:48px;height:48px;padding:0;border:1px solid #fff9e8;border-radius:50%;background:#304658;font:500 12px Manrope,sans-serif;letter-spacing:.08em}.mk .contact .contact-shell>.contact-bottom{margin-top:18px}.mk .contact .contact-elsewhere>small{margin-bottom:10px}.mk .contact .contact-email>a:hover,.mk .contact .contact-elsewhere a:hover{color:var(--hover)}@container(max-width:620px){.mk .contact .contact-shell{width:calc(100% - 32px);min-height:96svh;padding:32px 0 16px}.mk .contact .contact-lead,.mk .contact .contact-details{grid-template-columns:1fr;gap:21px}.mk .contact .contact-lead h2{font-size:clamp(38px,12cqw,76px)}.mk .contact .contact-details{padding:28px 0 22px}.mk .contact .contact-bottom{font-size:10px;flex-wrap:wrap}}@container(max-width:620px){.mk .shell{width:calc(100% - 32px)}.mk .hero{padding:28px 0 36px}.mk .hero-body,.mk .grid{grid-template-columns:1fr}.mk .grid{gap:33px}.mk h1{font-size:clamp(51px,17cqw,105px);overflow-wrap:anywhere}.mk nav div{gap:12px}}
 .mk section.editorial{padding:26px 28px;border:0;min-height:94svh;display:grid;align-content:space-between;gap:38px}.ed-top,.ed-middle,.ed-bottom{display:grid;gap:24px}.ed-top{grid-template-columns:7fr 1.6fr 1.2fr;align-items:start}.ed-role{text-align:right;font-size:13px}.ed-cover .mk-art{aspect-ratio:.82}.ed-middle{grid-template-columns:1fr 1fr .72fr;align-items:center}.ed-middle p{max-width:36ch;line-height:1.55}.mk .ed-middle nav{display:grid;gap:5px;border:0;padding:0}.ed-middle nav a,.ed-index a{font:700 clamp(17px,2cqw,26px) Georgia,serif;text-decoration:none}.ed-index{display:grid;gap:6px}.ed-index a:hover,.ed-middle nav a:hover{text-decoration:underline}.ed-bottom{grid-template-columns:1fr 3fr;align-items:end}.ed-bottom .mk-art{aspect-ratio:1.5}.mk .editorial h1,.ed-surname{font:400 clamp(50px,20cqw,290px)/.79 Georgia,serif;letter-spacing:-.10em;color:var(--accent);padding:0 .12em .1em 0}.ed-surname{text-align:right}@container(max-width:700px){.mk section.editorial{min-height:0;padding:24px 16px;gap:24px}.ed-top{grid-template-columns:1fr 24%;gap:12px}.ed-role{text-align:left;grid-column:1/-1}.ed-middle{grid-template-columns:1fr 1fr;gap:17px}.ed-middle p{grid-column:1/-1;grid-row:1}.ed-bottom{grid-template-columns:25% 1fr;gap:12px}.mk .editorial h1,.ed-surname{font-size:18cqw}}.mk{color:var(--text)}.mk section.editorial h1,.mk .ed-surname{color:var(--text)}.ed-swap{position:relative;isolation:isolate;overflow:hidden;aspect-ratio:.82}.ed-swap.secondary{aspect-ratio:1.5}.ed-frame{position:absolute;inset:0}.ed-frame .mk-art{height:100%;width:100%;aspect-ratio:auto}.ed-swap.secondary .mk-mark{transform:rotate(33deg) scale(1.2)}.ed-index a{position:relative;transition:opacity .24s ease,transform .24s ease}.ed-index a::before{content:'';position:absolute;top:.56em;right:calc(100% + 8px);width:15px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .24s ease}.ed-index a[data-active=true]::before{transform:scaleX(1)}.ed-index[data-highlight=true] a[data-active=false]{opacity:.55}.ed-index[data-highlight=true] a[data-active=true]{transform:translateX(3px);text-decoration:none}@media(prefers-reduced-motion:reduce){.ed-index a,.ed-index a::before{transition:none}} .mk{font-family:Manrope,system-ui,sans-serif}.mk section.editorial h1,.mk .ed-surname,.mk h2,.mk h3,.mk .ed-middle nav a,.mk .ed-index a{font-family:Gloock,Georgia,serif;font-weight:400}.mk section.editorial h1,.mk .ed-surname{letter-spacing:-.075em;font-size:clamp(50px,19cqw,280px)}@container(max-width:700px){.mk section.editorial h1,.mk .ed-surname{font-size:18cqw}}.mk{background:var(--paper)}.mk .work-reel{display:flex;gap:4px;height:clamp(300px,43cqw,600px)}.mk .work-panel{position:relative;flex:1;min-width:0;padding:0;border:0;overflow:hidden;cursor:pointer;text-align:left;background:var(--text);transition:flex .58s cubic-bezier(.22,1,.36,1);scroll-margin-top:25px}.mk .work-panel .mk-art{width:100%;height:100%;aspect-ratio:auto;filter:blur(6px) saturate(.65);opacity:.66;transition:filter .4s,opacity .4s}.mk .work-panel[aria-pressed=true]{flex:4.6}.mk .work-panel[aria-pressed=true] .mk-art{filter:none;opacity:1}.mk .work-panel>span{position:absolute;left:10px;bottom:12px;writing-mode:vertical-rl;transform:rotate(180deg);padding:10px 7px;background:var(--hover);color:var(--paper);font:700 11px Manrope,sans-serif;text-transform:uppercase;letter-spacing:.09em}.mk .work-panel[aria-pressed=true]>span{opacity:0}.mk .work-detail{max-width:52ch;min-height:155px;padding-top:10px}.mk .work-detail p{margin:6px 0 10px;line-height:1.5}.mk #work h2 small{font-family:Manrope,sans-serif;letter-spacing:0;vertical-align:middle;margin-left:10px}@container(max-width:620px){.mk .work-panel>span{left:4px;font-size:9px;padding:6px 4px}.mk .work-reel{height:300px}}@media(prefers-reduced-motion:reduce){.mk .work-panel,.mk .work-panel .mk-art{transition:none}}.mk-name-word{display:inline-block;white-space:nowrap;transform:translate(var(--letter-x,0px),var(--letter-y,0px));transition:transform .3s cubic-bezier(.22,1,.36,1)}.mk-glyph{display:inline-block;transition:color .22s ease,transform .36s cubic-bezier(.22,1,.36,1)}.mk-glyph:hover{color:var(--hover);transform:translateY(-.04em) rotate(-3deg)}.mk .ed-index a[data-active=true]:is(:hover,:focus-visible){color:var(--hover)}.mk .ed-index a[data-active=true]:is(:hover,:focus-visible)::before{color:var(--hover)}@media(prefers-reduced-motion:reduce){.mk-name-word,.mk-glyph{transition:none}.mk-glyph:hover{transform:none}}.mk section.editorial .ed-surname{position:relative;top:0;padding-bottom:.02em}@container(max-width:700px){.mk section.editorial .ed-surname{top:.04em}}.mk .about-greeting{font-size:clamp(60px,19cqw,255px);line-height:1;margin-bottom:4px}.mk .about-greeting em,.mk .about-hook em,.mk .about-hello{color:var(--hover)}.mk .about-greeting em{font-style:normal}.mk .about-hook{font:clamp(19px,2.8cqw,33px) Gloock,Georgia,serif}.mk .about-hook em{font:italic .68em Georgia,serif;margin-left:8px}.about-columns{display:grid;grid-template-columns:1.12fr 1fr .68fr;gap:clamp(20px,5cqw,70px);padding:clamp(34px,8cqw,110px) 0}.mk .about-intro{font:clamp(19px,2.2cqw,29px)/1.22 Gloock,Georgia,serif;margin-bottom:12px}.about-label{display:block;font-size:12px;margin-bottom:9px;color:var(--muted)}.about-columns ul{list-style:none;padding:0;margin:0;font:clamp(19px,2.7cqw,34px)/1.22 Gloock,Georgia,serif}.about-columns li+li{margin-top:7px}.about-columns a{text-decoration:none}.about-columns a:is(:hover,:focus-visible){text-decoration:underline}.about-words{text-align:right}.about-facts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr)) auto;gap:18px;border-top:1px solid var(--divider);padding-top:16px;font-size:13px}.about-hello{align-self:end;font:italic clamp(19px,2.5cqw,32px) Georgia,serif}@container(max-width:700px){.about-columns,.about-facts{grid-template-columns:repeat(2,minmax(0,1fr))}.about-columns>div:first-child{grid-column:1/-1}.about-words{text-align:left}}@container(max-width:375px){.about-facts{grid-template-columns:1fr}}.mk .hello-switch{background:none;border:0;padding:0;font:inherit;line-height:inherit;letter-spacing:inherit;color:var(--hover);cursor:pointer;text-align:left}.hello-switch span{display:inline-block}.hello-switch span[data-long=true]{font-size:.74em}.about-interest .about-label em{color:var(--hover);margin-left:6px;font:italic 13px Georgia,serif}.mk .about-interest a:is(:hover,:focus-visible){color:var(--hover);text-decoration:none}.mk .about-hello{text-align:right;text-decoration:none;white-space:nowrap}.mk .about-hello small{display:block;font:400 13px Gloock,Georgia,serif;color:var(--text);letter-spacing:0;margin-bottom:3px}.about-hello span{display:inline-block;transition:transform .3s ease}.about-hello:is(:hover,:focus-visible) span{transform:translateX(5px)}@media(prefers-reduced-motion:reduce){.about-hello span{transition:none}}.mk .ed-middle .nav-scribble{position:relative;justify-self:start;isolation:isolate}.nav-scribble svg{position:absolute;inset:-8px -13px;width:calc(100% + 26px);height:calc(100% + 16px);overflow:visible;pointer-events:none}.nav-scribble path{fill:none;stroke:var(--hover);stroke-width:1.5;vector-effect:non-scaling-stroke;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;transition:stroke-dashoffset .38s cubic-bezier(.22,1,.36,1)}.mk .ed-middle .nav-scribble:is(:hover,:focus-visible){text-decoration:none;color:var(--hover)}.nav-scribble:is(:hover,:focus-visible) path{stroke-dashoffset:0}@media(prefers-reduced-motion:reduce){.nav-scribble path{transition:none}}.mk .tide-word,.mk .tide-letter{display:inline-block}.mk .ed-index a:is(:hover,:focus-visible) .tide-letter,.mk .about-interest :is(a:hover,a:focus-visible,.tide-static:hover) .tide-letter{animation:mk-text-tide .6s cubic-bezier(.3,.5,.35,1) both}@keyframes mk-text-tide{0%,100%{transform:translateY(0)}35%{transform:translateY(-.19em)}65%{transform:translateY(.05em)}}@media(prefers-reduced-motion:reduce){.mk .ed-index a:is(:hover,:focus-visible) .tide-letter,.mk .about-interest :is(a:hover,a:focus-visible,.tide-static:hover) .tide-letter{animation:none}}.mk .mk-name-word{transform:none}.mk .mk-glyph:hover{transform:none;color:inherit}.mk-glyph-ink{display:inline-block;pointer-events:none;transition:transform .36s cubic-bezier(.22,1,.36,1),color .22s ease}.mk .editorial:not(:has(.ed-index:hover,.ed-index:focus-within)) .mk-glyph:hover .mk-glyph-ink{color:var(--hover);transform:translateY(-.04em) rotate(-3deg)}.mk .ed-middle{position:relative;z-index:2}.mk .ed-bottom{position:relative;z-index:1}@media(prefers-reduced-motion:reduce){.mk .editorial .mk-glyph:hover .mk-glyph-ink{transition:none;transform:none}}.mk .stack-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px}.mk .stack-group{border-top:1px solid var(--divider);padding-top:12px}.mk .stack-group h3{font-size:clamp(20px,2.3cqw,30px);margin:0 0 12px;color:var(--hover)}.mk .stack-group ul{list-style:none;padding:0;margin:0;line-height:1.8}.mk .stack-group li{transition:color .2s ease}.mk .stack-group li:hover{color:var(--hover)}@container(max-width:760px){.mk .stack-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:24px 16px}}.mk .stack-grid{grid-template-columns:repeat(auto-fit,minmax(min(165px,100%),1fr))}.mk .stack-group li{display:flex;align-items:center;gap:8px;margin-bottom:4px;line-height:1.4}.mk .stack-logo{display:grid;place-items:center;width:18px;height:18px;flex:none;color:var(--hover);background:color-mix(in srgb,var(--hover) 8%,transparent);border-radius:3px;font:700 8px Manrope,sans-serif}.mk .stack-logo img{width:14px;height:14px;object-fit:contain}.mk section.working-stack{background:var(--stack-paper);min-height:clamp(510px,76svh,780px);display:grid;align-items:center;padding:clamp(64px,9cqw,120px) 0;scroll-margin-top:20px}.mk .working-stack h2{margin-bottom:clamp(34px,5cqw,64px)}.mk .stack-group li{font-size:clamp(15px,1.35cqw,19px);margin-bottom:8px}.mk .stack-logo{width:22px;height:22px}.mk .stack-logo img{width:16px;height:16px}@media(prefers-reduced-motion:no-preference){html:has(.mk.working-stack),html:has(.mk .working-stack){scroll-behavior:smooth}}@container(max-width:620px){.mk section.working-stack{min-height:auto;padding:58px 0}}.project-flow,.project-heatmap{display:grid;gap:clamp(2px,.7cqw,7px);width:74%}.project-flow{grid-template-columns:repeat(2,minmax(0,1fr))}.project-flow b{padding:8px 3px;border:1px solid #E3EAF088;text-align:center;font:600 clamp(7px,1.1cqw,15px) Manrope,sans-serif;overflow-wrap:anywhere}.project-model-visual{display:block;width:67%;height:57%;position:relative;border:1px solid #E3EAF055;background:radial-gradient(circle at 50% 50%,#E3EAF00d,transparent 68%);box-shadow:0 0 36px #E3EAF00b}.model-visual{position:absolute;inset:0;display:grid;place-items:center}.model-visual i{position:absolute;inset:8% 24%;border:1px solid #E3EAF088;border-radius:50%;transform:rotate(34deg)}.model-visual i:nth-of-type(2){inset:20% 8%;transform:rotate(-34deg)}.model-visual i:nth-of-type(3){inset:2% 37%;transform:rotate(80deg)}.model-visual b{position:relative;z-index:1;display:grid;place-items:center;width:48px;height:48px;padding:0;border:1px solid #fff9e8;border-radius:50%;background:#304658;font:500 12px Manrope,sans-serif;letter-spacing:.08em}.model-visual small{position:absolute;left:0;right:0;bottom:-26px;text-align:center;font:9px monospace;letter-spacing:.12em}.project-heatmap{grid-template-columns:repeat(7,1fr)}.project-heatmap i{aspect-ratio:1;border-radius:2px;background:cream;background:#E3EAF0}.mk .mobile-work{display:none}.mk .trace-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:24px;margin:28px 0}.mk .trace-grid p{line-height:1.6}.mk .trace-case small{color:var(--hover)}.mk .contact{background:var(--paper)}@container(max-width:620px){.mk .mobile-work{display:grid;gap:28px}.mk .work-reel,.mk .work-detail{display:none}.mk .mobile-work small{margin-top:10px}.mk .mobile-work p{margin-bottom:8px}.mk .trace-grid{grid-template-columns:1fr;gap:13px}}@container(min-width:621px) and (max-width:950px){.mk .work-reel,.mk .work-detail{display:none}.mk .mobile-work{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:26px}.mk .mobile-work small{margin-top:10px}.mk .mobile-work p{margin-bottom:8px}.mk .ed-top{grid-template-columns:minmax(0,1fr) 20% 17%;gap:14px}.mk section.editorial h1,.mk .ed-surname{font-size:16cqw}.mk .ed-middle{gap:18px}.mk .trace-grid{gap:14px}}
.mk section.editorial{padding:clamp(24px,4cqw,64px);background:radial-gradient(ellipse at 72% 42%,var(--hero-glow),var(--paper) 72%);min-height:min(94svh,980px)}
.mk .ed-intro p{margin:0 0 18px;font-size:clamp(16px,1.7cqw,22px);max-width:26ch}
.mk a.ed-work-link{margin-top:12px;display:inline-flex;align-items:center;gap:12px;border:1px solid var(--divider);border-radius:999px;padding:10px 16px;text-decoration:none;color:var(--text);font-size:13px;font-weight:700;transition:background-color .2s,color .2s}
.mk a.ed-work-link:is(:hover,:focus-visible){background:var(--text);color:var(--paper)}
.mk :is(a,button):focus-visible{outline:2px solid currentColor;outline-offset:4px}
.mk .work-reel{gap:8px}
.mk .work-panel{border-radius:12px;outline-offset:3px}
.mk .work-panel .mk-art{filter:saturate(.7);opacity:.78}
.mk .work-panel:is(:hover,:focus-visible) .mk-art,.mk .work-panel[aria-pressed=true] .mk-art{opacity:1;filter:none}
.mk .work-panel[aria-pressed=true]>span{opacity:1;writing-mode:horizontal-tb;transform:none;border-radius:50px;padding:8px 12px;letter-spacing:.045em}
.mk .work-detail{max-width:none;min-height:155px;padding:24px 0;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:6px 24px;align-content:start}
.mk .work-detail h3{grid-area:1/1;margin:0}
.mk .work-detail small{grid-area:2/1}
.mk .work-detail p{grid-area:1/2;margin:0;max-width:54ch}
.mk .work-detail a{grid-area:2/2;justify-self:start}
.mk .mobile-work article{scroll-margin-top:20px}
.mk .mobile-work .mk-art{border-radius:12px;overflow:hidden}
@container(max-width:950px){.mk .work-detail{display:none}}
@container(max-width:620px){.mk section.editorial{min-height:auto;gap:26px}.mk .ed-intro{grid-column:1/-1;grid-row:1}.mk .ed-intro p{margin-bottom:12px}}
@media(prefers-reduced-motion:reduce){.mk a.ed-work-link{transition:none}}
.mk{--paper:var(--custom-paper,#F7F6F3);--text:#171717;--muted:#626262;--stack-paper:#EAE9E6;--divider:#D3D2CF;--hover:var(--custom-accent,#343434);--hero-glow:#FFF;--accent:var(--hover);color-scheme:light}
.mk[data-theme=ink]{--paper:#141414;--text:#F5F4F0;--muted:#B3B3B0;--stack-paper:#202020;--divider:#3D3D3D;--hover:#E0DFDA;--hero-glow:#232323;color-scheme:dark}
.mk .mk-theme-switch{display:inline-flex;gap:2px;align-items:center;padding:3px;margin:0 0 12px;border:1px solid var(--divider);border-radius:999px;background:var(--paper);white-space:nowrap}
.mk .mk-theme-switch button{display:inline-flex;align-items:center;gap:5px;min-height:32px;padding:0 10px;border:0;border-radius:999px;background:transparent;color:var(--muted);font:700 11px Manrope,system-ui,sans-serif;cursor:pointer}
.mk .mk-theme-switch button:hover{color:var(--text)}
.mk .mk-theme-switch button[aria-pressed=true]{background:var(--text);color:var(--paper)}
.mk .mk-theme-dot{width:8px;height:8px;border:1px solid currentColor;border-radius:50%}
.mk .mk-theme-switch button:last-child .mk-theme-dot{background:currentColor}
.mk .ed-role .mk-theme-switch{display:flex;width:max-content;margin-inline-start:auto}
.mk .mk-art,.mk .work-panel[aria-pressed=true] .mk-art{filter:grayscale(1);transition:filter .24s ease,opacity .24s ease}
.mk .ed-cover:hover .mk-art,.mk .work-panel:is(:hover,:focus-visible) .mk-art,.mk .mobile-work article:is(:hover,:focus-within) .mk-art{filter:none}
@container(max-width:620px){.mk .ed-role .mk-theme-switch{margin-inline-start:0}}
@media(prefers-reduced-motion:reduce){.mk .mk-art,.mk .work-panel[aria-pressed=true] .mk-art{transition:none}}
html[data-mk-theme-reveal]::view-transition-group(root){animation:none}
html[data-mk-theme-reveal]::view-transition-old(root),html[data-mk-theme-reveal]::view-transition-new(root){mix-blend-mode:normal;animation:none}
html[data-mk-theme-reveal]::view-transition-new(root){z-index:1;animation:mk-palette-reveal .56s cubic-bezier(.22,1,.36,1) both}
@keyframes mk-palette-reveal{
    from{clip-path:circle(0 at var(--mk-reveal-x) var(--mk-reveal-y))}
    to{clip-path:circle(var(--mk-reveal-radius) at var(--mk-reveal-x) var(--mk-reveal-y))}
}
.mk .ed-work-link{--mk-press:1;transform:translate(var(--mk-pull-x,0px),var(--mk-pull-y,0px)) scale(var(--mk-press));transition:transform .25s cubic-bezier(.22,1,.36,1),background-color .2s,color .2s;touch-action:manipulation}
.mk .ed-work-link:active{--mk-press:.96}
.mk .mk-scroll-progress{position:fixed;right:max(18px,env(safe-area-inset-right));bottom:max(18px,env(safe-area-inset-bottom));z-index:20;display:grid;place-items:center;width:48px;height:48px;padding:2px;border:0;border-radius:50%;background:var(--paper);color:var(--text);box-shadow:0 3px 14px color-mix(in srgb,#000 16%,transparent);cursor:pointer;visibility:hidden;opacity:0;transform:translateY(8px);transition:opacity .22s,transform .22s,visibility .22s}
.mk .mk-scroll-progress[data-visible=true]{visibility:visible;opacity:1;transform:none}
.mk .mk-scroll-progress:is(:hover,:focus-visible){background:var(--text);color:var(--paper)}
.mk .mk-scroll-progress svg{width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
.mk .mk-scroll-track{opacity:.24}
.mk .mk-scroll-fill{transform:rotate(-90deg);transform-origin:22px 22px}
@media(prefers-reduced-motion:reduce){.mk .ed-work-link,.mk .mk-scroll-progress{transform:none;transition:none}}
.mk .ed-section-nav a{position:relative;isolation:isolate;font:400 clamp(14px,1.65cqw,22px)/1.2 Gloock,Georgia,serif}
.mk .ed-section-nav a:is(:hover,:focus-visible){color:var(--hover)}
.mk .ed-middle{grid-template-columns:minmax(0,1fr) minmax(0,.72fr)}
.mk .ed-middle .ed-index{justify-self:end}
@container(max-width:700px){.mk .ed-middle{grid-template-columns:minmax(0,1fr);gap:16px}.mk .ed-middle p{grid-area:auto}.mk .ed-middle .ed-index{justify-self:start}}
.mk{--layout-gutter:clamp(20px,4cqw,64px);--layout-width:1340px}
.mk .shell,.mk .contact .contact-shell{width:min(var(--layout-width),calc(100% - 2 * var(--layout-gutter)))}
.mk section.editorial{padding-inline:max(var(--layout-gutter),(100% - var(--layout-width))/2);padding-block:clamp(24px,3.2cqw,48px);gap:clamp(22px,3.3cqw,44px)}
.mk .ed-role-copy{display:block;line-height:1.45;text-wrap:pretty}
.mk .ed-middle{align-items:start}
.mk .ed-middle p{margin:0}
.mk .ed-bottom{align-items:end}
.mk .contact .contact-lead,.mk .contact .contact-details{grid-template-columns:minmax(0,1fr) minmax(0,.56fr);gap:clamp(24px,5cqw,80px)}
.mk .contact .contact-bottom>*,.mk .contact .contact-details>*{min-width:0}
.mk .contact .contact-email>a{overflow-wrap:anywhere}
@container(min-width:701px){
    .mk .ed-top,.mk .ed-middle{grid-template-columns:minmax(0,1fr) clamp(125px,13cqw,184px) clamp(124px,11cqw,156px);column-gap:clamp(16px,2cqw,28px)}
    .mk .ed-middle .ed-index{grid-column:2/-1;justify-self:start}
    .mk .ed-middle p{grid-column:1;align-self:center}
}
@container(min-width:701px) and (max-width:950px){.mk section.editorial{min-height:min(84svh,760px)}}
@container(max-width:700px){
    .mk section.editorial{gap:24px;padding-block:20px 30px}
    .mk .ed-top{align-items:center}
    .mk .ed-role{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 16px;padding-top:4px}
    .mk .ed-role .mk-theme-switch{margin:0}
    .mk .ed-role-copy{text-align:right;font-size:12px}
    .mk .ed-middle .ed-index{padding-inline-start:18px}
    .mk .contact .contact-lead,.mk .contact .contact-details{grid-template-columns:minmax(0,1fr);gap:22px}
}
@container(min-width:340px) and (max-width:620px){.mk .stack-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:20px 14px}}
.mk .ed-section-bar{position:sticky;top:0;z-index:12;background:var(--paper);border-bottom:1px solid var(--divider)}
.mk .ed-section-nav{display:flex;align-items:center;justify-content:flex-end;gap:clamp(14px,2.5cqw,36px);width:min(var(--layout-width),calc(100% - 2 * var(--layout-gutter)));margin-inline:auto;min-height:54px;padding:12px 0;border:0;white-space:nowrap}
.mk :is(#work,#about,#skills,#contact){scroll-margin-top:54px}

.mk .mk-bottom-glass{position:fixed;inset:auto 0 0;z-index:10;height:clamp(48px,8svh,76px);pointer-events:none;transition:opacity .2s ease;background:linear-gradient(to bottom,transparent,color-mix(in srgb,var(--paper) 20%,transparent))}
.mk .mk-bottom-glass[data-footer-visible=true]{opacity:0}
.mk .mk-bottom-glass span{position:absolute;inset:0}
.mk .mk-bottom-glass span:nth-child(1){-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);mask-image:linear-gradient(to bottom,transparent,#000 48%)}
.mk .mk-bottom-glass span:nth-child(2){-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);mask-image:linear-gradient(to bottom,transparent 25%,#000 82%)}
.mk .mk-bottom-glass span:nth-child(3){-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px);mask-image:linear-gradient(to bottom,transparent 53%,#000)}
@media(prefers-reduced-motion:reduce){.mk .mk-bottom-glass{transition:none}}








.mk{--section-space:clamp(42px,5.5cqw,76px)}
.mk :is(#work,#about){padding-block:var(--section-space)}
.mk .ed-section-nav a{display:inline-flex;min-height:44px;align-items:center;justify-content:center}
.mk .ed-section-nav{padding-block:5px}
.mk .ed-section-nav .nav-scribble svg{inset:4px -9px;width:calc(100% + 18px);height:calc(100% - 8px)}
.mk .mobile-work article{min-width:0;scroll-margin-top:70px}
.mk .stack-group li{align-items:flex-start}
.mk .stack-group li,.mk .about-facts>div{overflow-wrap:anywhere;min-width:0}
@container(min-width:621px) and (max-width:950px){
    .mk .mobile-work article{display:flex;flex-direction:column;align-items:flex-start;gap:7px}
    .mk .mobile-work article .mk-art{width:100%}
    .mk .mobile-work article :is(h3,p){margin:0}
    .mk .mobile-work article>a{margin-top:auto;padding-block:8px 0}
    .mk .about-columns{column-gap:clamp(18px,3.5cqw,32px)}
    .mk .contact .contact-shell{min-height:0;padding-block:40px 26px}
    .mk .contact .contact-details{padding-top:32px}
}
@container(max-width:700px){
    .mk .about-facts{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px}
    .mk .about-facts .about-hello{grid-column:1/-1;justify-self:start;text-align:left;white-space:normal}
    .mk .contact,.mk .contact .contact-shell{min-height:0}
    .mk .contact .contact-shell{padding-block:32px 26px}
    .mk .contact .contact-bottom{flex-direction:column;align-items:flex-start;gap:8px}
}
@container(max-width:620px){
    .mk .ed-section-nav{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;text-align:center}
    .mk .ed-section-nav a{font-size:clamp(13px,4cqw,18px)}
    .mk .ed-middle{gap:18px}
    .mk .ed-middle .ed-index{padding-inline-start:0}
    .mk .ed-index a::before{left:0;right:auto;top:auto;bottom:-2px;width:14px}
    .mk .stack-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:22px 14px}
    .mk .stack-group h3{font-size:clamp(16px,4.6cqw,22px)}
    .mk .stack-group li{font-size:clamp(12px,3.8cqw,15px);gap:6px}
    .mk .stack-logo{width:18px;height:18px}
    .mk .stack-logo img{width:13px;height:13px}
    .mk .mk-bottom-glass{height:clamp(32px,6svh,48px)}
}
@container(max-width:340px){
    .mk .contact .contact-email>a{font-size:clamp(17px,6.2cqw,22px)}
    .mk .about-columns{gap:18px 12px}
    .mk .about-columns ul{font-size:17px}
}

.mk section#work{border-top:0}
.mk #work .work-panel{scroll-margin-top:70px}
.mk .contact-link-destination{display:inline-flex;align-items:center;justify-content:flex-end;gap:7px;text-align:right;min-width:0;overflow-wrap:anywhere}
.mk .contact-link-destination i{position:relative;display:inline-block;width:9px;height:9px;flex:0 0 9px;border-top:1px solid currentColor;border-right:1px solid currentColor}
.mk .contact-link-destination i::before{content:'';position:absolute;width:11px;height:1px;background:currentColor;top:0;right:0;transform:rotate(-45deg);transform-origin:right center}
@container(min-width:701px) and (max-width:950px){.mk section.editorial{min-height:min(74svh,680px);gap:clamp(24px,4cqw,38px)}}
@container(max-width:700px){
    .mk .contact .contact-shell{grid-template-rows:auto auto auto;align-content:start}
    .mk .contact .contact-lead{align-items:start}
    .mk .contact .contact-details{padding-top:32px}
    .mk .contact .contact-elsewhere a{gap:10px}
}
@container(max-width:500px){
    .mk .editorial :is(.ed-cover,.ed-bottom) .mk-art>span{display:none}
    .mk .editorial :is(.ed-cover,.ed-bottom) .project-flow:not(.project-model-visual){width:68%;gap:3px}
    .mk .editorial :is(.ed-cover,.ed-bottom) .project-flow:not(.project-model-visual) b{font-size:0;padding:0;aspect-ratio:1.7}
    .mk .editorial :is(.ed-cover,.ed-bottom) .model-visual b{width:24px;height:24px;font-size:7px}
    .mk .editorial :is(.ed-cover,.ed-bottom) .model-visual small{display:none}
}

@container(max-width:620px){
    .mk section.editorial{grid-template-columns:minmax(0,1fr);grid-template-rows:auto auto auto auto;align-content:start;gap:0;padding-block:16px 28px}
    .mk .ed-top,.mk .ed-bottom{display:contents}
    .mk .ed-cover,.mk .ed-bottom>div:first-child{display:none}
    .mk section.editorial h1,.mk section.editorial .ed-surname{grid-column:1;font-size:clamp(48px,24.2cqw,132px);text-align:left;top:auto;line-height:.87;margin:0;padding:0 .06em .035em 0;min-width:0}
    .mk .ed-top h1{grid-row:2;margin-top:clamp(22px,7cqw,40px)!important}
    .mk .ed-surname{grid-row:3}
    .mk .ed-role{grid-column:1;grid-row:1;margin:0;padding:0 0 11px;border-bottom:1px solid var(--divider);align-items:center}
    .mk .ed-middle{grid-column:1;grid-row:4;margin-top:clamp(18px,6cqw,32px);gap:20px}
    .mk .ed-middle p{font-size:15px;line-height:1.55;max-width:38ch}
    .mk .ed-middle .ed-index{width:100%;padding:0;gap:0}
    .mk .ed-index small{margin-bottom:8px;color:var(--muted)}
    .mk .ed-index a{display:flex;align-items:center;justify-content:space-between;min-height:36px;border-top:1px solid var(--divider);font-size:17px}
    .mk .ed-index a::before{display:none}
    .mk .ed-index a::after{content:'→';font:400 13px Manrope,system-ui,sans-serif;color:var(--muted);margin-inline-end:2px}
    .mk .contact .contact-bottom{font-size:12px;line-height:1.5;gap:10px}
}

.mk section.working-stack{background:color-mix(in srgb,var(--paper) 96%,var(--text));color:var(--text)}
.mk .working-stack .stack-group h3{color:var(--text)}
.mk .working-stack .stack-logo{color:var(--text);background:color-mix(in srgb,var(--paper) 91%,var(--text))}
.mk .working-stack .stack-logo img{filter:brightness(0);opacity:.84}
.mk[data-theme=ink] .working-stack .stack-logo img{filter:brightness(0) invert(1)}
`}</style>
            <section className="editorial" id="opening" aria-label={name}>
                <div className="ed-top">
                    <h1>
                        <ReactiveName text={name.split(" ")[0]} />
                    </h1>
                    <div className="ed-cover" aria-hidden="true">
                        <ArtworkSwap index={active} reduce={reduce} />
                    </div>
                    <div className="ed-role">
                        <ThemeSwitch theme={theme} onChange={changeTheme} />
                        <span className="ed-role-copy">
                            Computer Science
                            <br />
                            Bengaluru, Karnataka
                        </span>
                    </div>
                </div>
                <div className="ed-middle">
                    <p>
                        I build software that reads signals and hardware that
                        measures them. <br />
                        <ExploreWorkButton reducedMotion={reduce} />
                    </p>
                    <div
                        className="ed-index"
                        data-highlight={highlight}
                        onMouseLeave={() => setHighlight(false)}
                        onBlur={(event) => {
                            if (
                                !event.currentTarget.contains(
                                    event.relatedTarget
                                )
                            )
                                setHighlight(false)
                        }}
                    >
                        <small>Selected projects</small>
                        {projects.map((item, i) => (
                            <a
                                key={item.repo}
                                href={"#project-" + i}
                                data-active={active === i}
                                onClick={() => setActive(i)}
                                onMouseEnter={() => {
                                    setActive(i)
                                    setHighlight(true)
                                }}
                                onFocus={() => {
                                    setActive(i)
                                    setHighlight(true)
                                }}
                            >
                                <TideText text={item.name} />
                            </a>
                        ))}
                    </div>
                </div>
                <div className="ed-bottom">
                    <div aria-hidden="true">
                        <ArtworkSwap index={active} reduce={reduce} secondary />
                    </div>
                    <div className="ed-surname">
                        <ReactiveName
                            text={
                                name
                                    .split(" ")
                                    .slice(1)
                                    .join(" ")
                                    .replace(/\.+$/, "") + "."
                            }
                        />
                    </div>
                </div>
            </section>
            <div className="ed-section-bar">
                <nav className="ed-section-nav" aria-label="Primary">
                    <a className="nav-scribble" href="#work">
                        Work
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 116 52"
                            preserveAspectRatio="none"
                        >
                            <path
                                pathLength="1"
                                d="M 88 7 C 67 -1 24 3 12 15 C -1 27 10 41 37 46 C 64 51 105 46 111 30 C 117 14 91 4 67 5"
                            />
                        </svg>
                    </a>
                    <a className="nav-scribble" href="#about">
                        About
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 116 52"
                            preserveAspectRatio="none"
                        >
                            <path
                                pathLength="1"
                                d="M 88 7 C 67 -1 24 3 12 15 C -1 27 10 41 37 46 C 64 51 105 46 111 30 C 117 14 91 4 67 5"
                            />
                        </svg>
                    </a>
                    <a className="nav-scribble" href="#skills">
                        Stack
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 116 52"
                            preserveAspectRatio="none"
                        >
                            <path
                                pathLength="1"
                                d="M 88 7 C 67 -1 24 3 12 15 C -1 27 10 41 37 46 C 64 51 105 46 111 30 C 117 14 91 4 67 5"
                            />
                        </svg>
                    </a>
                    <a className="nav-scribble" href="#contact">
                        Contact
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 116 52"
                            preserveAspectRatio="none"
                        >
                            <path
                                pathLength="1"
                                d="M 88 7 C 67 -1 24 3 12 15 C -1 27 10 41 37 46 C 64 51 105 46 111 30 C 117 14 91 4 67 5"
                            />
                        </svg>
                    </a>
                </nav>
            </div>
            <section id="work">
                <div className="shell">
                    <h2>
                        Work <small>4 projects</small>
                    </h2>
                    <div className="work-reel" aria-label="Select a project">
                        {projects.map((project, i) => (
                            <button
                                id={"project-" + i}
                                key={project.repo}
                                className="work-panel"
                                type="button"
                                aria-pressed={active === i}
                                onPointerEnter={(event) => {
                                    if (event.pointerType === "mouse")
                                        setActive(i)
                                }}
                                onFocus={() => setActive(i)}
                                onClick={() => setActive(i)}
                            >
                                <ProjectArt project={project} />
                                <span>{project.name}</span>
                            </button>
                        ))}
                    </div>
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            className="work-detail"
                            key={active}
                            initial={reduce ? false : { opacity: 0, y: 7 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={reduce ? { opacity: 1 } : { opacity: 0 }}
                            transition={{ duration: reduce ? 0 : 0.18, ease }}
                        >
                            <h3>{projects[active].name}</h3>
                            <small>{projects[active].tag}</small>
                            <p>{projects[active].text}</p>
                            <a
                                href={
                                    "https://github.com/wxkesh07/" +
                                    projects[active].repo
                                }
                            >
                                View repository
                            </a>
                        </motion.div>
                    </AnimatePresence>
                    <div className="mobile-work">
                        {projects.map((project, i) => (
                            <article
                                id={"mobile-project-" + i}
                                key={project.repo}
                            >
                                <ProjectArt project={project} />
                                <small>{project.tag}</small>
                                <h3>{project.name}</h3>
                                <p>{project.text}</p>
                                <a
                                    href={
                                        "https://github.com/wxkesh07/" +
                                        project.repo
                                    }
                                >
                                    View repository
                                </a>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            <section id="about" className="about">
                <div className="shell">
                    <motion.h2
                        className="about-greeting"
                        initial={reduce ? false : { opacity: 0.25, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.64, ease }}
                    >
                        Oh,{" "}
                        <button
                            className="hello-switch"
                            aria-label="Change greeting"
                            onPointerEnter={(e) => {
                                if (e.pointerType === "mouse") showGreeting()
                            }}
                            onPointerLeave={() => setGreetingOpen(false)}
                            onBlur={() => setGreetingOpen(false)}
                            onClick={(e) => {
                                if (e.detail === 0 || !greetingOpen)
                                    showGreeting()
                            }}
                        >
                            <motion.span
                                key={greetingOpen ? greeting : 0}
                                initial={
                                    reduce
                                        ? false
                                        : { opacity: 0.55, rotate: -3, y: 7 }
                                }
                                animate={{ opacity: 1, rotate: 0, y: 0 }}
                                transition={{
                                    duration: reduce ? 0 : 0.34,
                                    ease,
                                }}
                                data-long={greetingOpen && greeting === 1}
                            >
                                {greetings[greetingOpen ? greeting : 0]}
                            </motion.span>
                        </button>
                    </motion.h2>
                    <p className="about-hook">
                        You’re curious. <em>Good. So am I.</em>
                    </p>
                    <div className="about-columns">
                        <div>
                            <p className="about-intro">
                                I’m Mukesh Kumar, an undergraduate studying
                                Computer Science and Engineering.
                            </p>
                            <p>
                                I build software and hardware that turn
                                ambitious ideas into working systems. My work
                                spans AI applications, developer tools, and
                                embedded devices. I take projects from concept
                                to prototype, test them under real conditions,
                                and refine them until they’re useful.
                            </p>
                        </div>
                        <div>
                            <div
                                className="about-interest"
                                onPointerLeave={() => setInterest("")}
                                onBlur={(e) => {
                                    if (
                                        !e.currentTarget.contains(
                                            e.relatedTarget
                                        )
                                    )
                                        setInterest("")
                                }}
                            >
                                <span className="about-label">
                                    Interested in{" "}
                                    <em aria-hidden="true">
                                        {interest && "see " + interest + " →"}
                                    </em>
                                </span>
                                <ul>
                                    {[
                                        ["Local AI models", 0, "Trace.ly"],
                                        [
                                            "Privacy friendly tools",
                                            1,
                                            "Productivity Heatmap",
                                        ],
                                        ["Developer tools", 3, "Skill Cabinet"],
                                    ].map(([label, i, title]) => (
                                        <li key={i}>
                                            <a
                                                href={"#project-" + i}
                                                onPointerDown={(e) => {
                                                    if (
                                                        e.currentTarget.closest(
                                                            ".mk"
                                                        )?.clientWidth <= 950
                                                    )
                                                        e.currentTarget.hash =
                                                            "mobile-project-" +
                                                            i
                                                }}
                                                onMouseEnter={() =>
                                                    setInterest(String(title))
                                                }
                                                onFocus={() =>
                                                    setInterest(String(title))
                                                }
                                                onClick={() =>
                                                    setActive(Number(i))
                                                }
                                            >
                                                <TideText text={label} />
                                            </a>
                                        </li>
                                    ))}
                                    <li className="tide-static">
                                        <TideText text="Connected hardware" />
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="about-words">
                            <span className="about-label">In four words</span>
                            <ul>
                                <li>Curious.</li>
                                <li>Practical.</li>
                                <li>Persistent.</li>
                                <li>Experimental.</li>
                            </ul>
                        </div>
                    </div>
                    <div className="about-facts">
                        <div>
                            <span className="about-label">Currently</span>
                            Computer science undergraduate
                        </div>
                        <div>
                            <span className="about-label">Open to</span>
                            Internships, full-time roles, and collaborations
                        </div>
                        <div>
                            <span className="about-label">Based in</span>
                            Bengaluru, Karnataka
                        </div>
                        <div>
                            <span className="about-label">Education</span>B.E.
                            CSE, 2024–2028
                        </div>
                        <a href="#contact" className="about-hello">
                            <small>Still curious?</small>Say hello{" "}
                            <span aria-hidden="true">→</span>
                        </a>
                    </div>
                </div>
            </section>
            <section
                id="skills"
                className="working-stack"
                aria-labelledby="stack-title"
            >
                <div className="shell">
                    <h2 id="stack-title">My working stack.</h2>
                    <div className="stack-grid">
                        {[
                            [
                                "Languages",
                                ["Python", "JavaScript", "C++", "Rust"],
                            ],
                            [
                                "Web & mobile",
                                [
                                    "Next.js",
                                    "React Native",
                                    "Flask",
                                    "FastAPI",
                                    "Supabase",
                                ],
                            ],
                            ["Local AI", ["Ollama", "Local LLM integration"]],
                            ["AI coding", ["Claude Code", "Codex"]],
                            [
                                "Creative tools",
                                [
                                    "After Effects",
                                    "Photoshop",
                                    "DaVinci Resolve",
                                    "Illustrator",
                                    "Unreal Engine",
                                    "Blender",
                                ],
                            ],
                        ].map(([label, items]) => (
                            <div className="stack-group" key={String(label)}>
                                <h3>{label}</h3>
                                <ul>
                                    {(items as string[]).map((item) => (
                                        <li key={item}>
                                            <SkillIcon name={item} />
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section id="contact" className="contact">
                <div className="shell contact-shell">
                    <div className="contact-lead">
                        <h2>
                            Something
                            <br />
                            in mind
                            <span className="contact-question">
                                <span>?</span>
                            </span>
                        </h2>
                        <p>
                            Have a project, an opportunity, or an idea worth
                            building? Tell me what you have in mind. I’d love to
                            hear about it.
                        </p>
                    </div>
                    <div className="contact-details">
                        <div className="contact-email">
                            <small>WRITE TO</small>
                            {email || "kumarsrmukesh@gmail.com" ? (
                                <a
                                    href={
                                        "mailto:" +
                                        (email || "kumarsrmukesh@gmail.com")
                                    }
                                >
                                    {email || "kumarsrmukesh@gmail.com"}
                                </a>
                            ) : (
                                <a href="https://github.com/wxkesh07">
                                    Message me on GitHub ↗
                                </a>
                            )}
                            <span>Bengaluru, Karnataka, India</span>
                        </div>
                        <div className="contact-elsewhere">
                            <small>ELSEWHERE</small>
                            <a href="https://www.linkedin.com/in/mukesh-kumar-sr">
                                <strong
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 9,
                                    }}
                                >
                                    <svg
                                        aria-hidden="true"
                                        width="17"
                                        height="17"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M2 2h20v20H2z M5 9v10h3V9z M5 5v2h3V5z M10 9v10h3v-6a2 2 0 0 1 4 0v6h3v-6c0-4-4-5-7-3V9z"
                                        />
                                    </svg>
                                    LinkedIn
                                </strong>
                                <span className="contact-link-destination">
                                    mukesh-kumar-sr
                                    <i aria-hidden="true" />
                                </span>
                            </a>
                            <a href="https://github.com/wxkesh07">
                                <strong
                                    style={{
                                        display: "inline-flex",
                                        alignItems: "center",
                                        gap: 9,
                                    }}
                                >
                                    <svg
                                        aria-hidden="true"
                                        width="17"
                                        height="17"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                    >
                                        <path
                                            fillRule="evenodd"
                                            d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.08c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.73 1.16 1.73 1.16 1 .1 1.37 1.64 3.27.94.1-.73.4-1.23.72-1.51-2.5-.29-5.12-1.25-5.12-5.55 0-1.23.44-2.23 1.15-3.02-.11-.28-.5-1.43.12-2.98 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.62 1.55.23 2.7.11 2.98.72.79 1.15 1.79 1.15 3.02 0 4.31-2.62 5.26-5.13 5.54.4.35.77 1.03.77 2.08v3.08c0 .3.2.65.77.54A11.2 11.2 0 0 0 12 .8z"
                                        />
                                    </svg>
                                    GitHub
                                </strong>
                                <span className="contact-link-destination">
                                    @wxkesh07
                                    <i aria-hidden="true" />
                                </span>
                            </a>
                            {resume && (
                                <a href={resume}>
                                    <strong
                                        style={{
                                            display: "inline-flex",
                                            alignItems: "center",
                                            gap: 9,
                                        }}
                                    >
                                        <svg
                                            aria-hidden="true"
                                            width="17"
                                            height="17"
                                            viewBox="0 0 24 24"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M5 2h9l5 5v15H5z M7 4v16h10V9h-5V4z M14 4.8V7h2.2z M9 12h6v1.5H9z M9 16h6v1.5H9z"
                                            />
                                        </svg>
                                        Résumé
                                    </strong>
                                    <span className="contact-link-destination">
                                        View résumé
                                        <i aria-hidden="true" />
                                    </span>
                                </a>
                            )}
                        </div>
                    </div>
                    <div className="contact-bottom">
                        <span>
                            I build software and hardware that hold up beyond
                            the demo.
                        </span>
                        <div>
                            <span>© 2026 Mukesh Kumar S R</span> ·{" "}
                            <a
                                href={import.meta.env.BASE_URL + "privacy/"}
                            >
                                Privacy
                            </a>
                        </div>
                    </div>
                </div>
            </section>
            {!isCanvas && <BottomGlass />}
            {!isCanvas && <ScrollProgress reducedMotion={reduce} />}
        </main>
    )
}

try {
    document.documentElement.dataset.theme = localStorage.getItem("mukesh-portfolio-theme") || "paper"
} catch {}

const missing = document.querySelector(".missing")
if (missing) {
    let timeout
    const reveal = (event) => {
        missing.style.setProperty("--x", event.clientX + "px")
        missing.style.setProperty("--y", event.clientY + "px")
        missing.setAttribute("data-reveal", "")
        clearTimeout(timeout)
        if (event.pointerType !== "mouse") {
            timeout = setTimeout(() => missing.removeAttribute("data-reveal"), 750)
        }
    }
    missing.addEventListener("pointermove", (event) => {
        if (event.pointerType === "mouse") reveal(event)
    })
    missing.addEventListener("pointerdown", reveal)
    missing.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse") missing.removeAttribute("data-reveal")
    })
}

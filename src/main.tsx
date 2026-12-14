import * as React from "react"
import { createRoot } from "react-dom/client"
import OrbitalPortfolio from "./OrbitalPortfolio"

const root = document.getElementById("root")
if (root) {
    createRoot(root).render(
        <OrbitalPortfolio resume={import.meta.env.BASE_URL + "resume.pdf"} />
    )
}

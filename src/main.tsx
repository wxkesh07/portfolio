import * as React from "react"
import { createRoot } from "react-dom/client"
import OrbitalPortfolio from "./OrbitalPortfolio"

const root = document.getElementById("root")
if (root) {
    createRoot(root).render(
        <OrbitalPortfolio resume="https://framerusercontent.com/assets/aXw5jyn3CkV65D2k1ObUET05A.pdf" />
    )
}

import React from "react"
import ReactDOM from "react-dom/client"
import { HashRouter } from "react-router-dom"
import App from "./App"
import "./index.css"
import { getText } from "./text"

const initialLanguage = navigator.language.toLowerCase().startsWith("zh") ? "zh" : "en"
const initialText = getText(initialLanguage)

// Set localized metadata before React mounts; CollectionPage keeps it updated
// if a previously saved language preference differs from the browser locale.
document.title = initialText.webpage.title
document.documentElement.lang = initialLanguage === "zh" ? "zh-Hant" : "en"

const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
if (description) {
  description.content = initialText.webpage.description
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)

import React from "react"
import ReactDOM from "react-dom/client"
import { HashRouter } from "react-router-dom"
import App from "./App"
import "./index.css"
import { text } from "./text"

document.title = text.webpage.title

const description = document.querySelector<HTMLMetaElement>('meta[name="description"]')
if (description) {
  description.content = text.webpage.description
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <App />
    </HashRouter>
  </React.StrictMode>
)

import "./styles.css";
import { createApp } from "./ui/app.js";

createApp(document.querySelector("#app"));

if ("serviceWorker" in navigator && import.meta.env.PROD) {
  window.addEventListener("load", () => navigator.serviceWorker.register("/sw.js").catch(() => {}));
}

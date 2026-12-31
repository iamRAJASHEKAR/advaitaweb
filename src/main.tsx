import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";

document
  .getElementById("crawlable-home-summary")
  ?.classList.add("crawlable-home-summary--mounted");

document
  .getElementById("crawlable-privacy-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-terms-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-about-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-commercial-kitchen-solutions-page")
  ?.classList.add("crawlable-legal-page--mounted");

document.querySelectorAll("[data-crawlable-kitchen-path]").forEach((el) => {
  el.classList.add("crawlable-legal-page--mounted");
});

document.querySelectorAll("[data-crawlable-bmw-path]").forEach((el) => {
  el.classList.add("crawlable-legal-page--mounted");
});

document.querySelectorAll("[data-crawlable-entry-path]").forEach((el) => {
  el.classList.add("crawlable-legal-page--mounted");
});

document.querySelectorAll("[data-crawlable-fallback-path]").forEach((el) => {
  el.classList.add("crawlable-legal-page--mounted");
});

document
  .getElementById("crawlable-bio-medical-waste-bin-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-bio-medical-waste-solutions-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-products-page")
  ?.classList.add("crawlable-legal-page--mounted");

document
  .getElementById("crawlable-catalogue-page")
  ?.classList.add("crawlable-legal-page--mounted");

document.documentElement.classList.add("catalogue-ready");

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element #root not found in index.html");
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);

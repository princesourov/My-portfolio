import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./motion.css";
import "./extras.css";

const container = document.getElementById("root");
const app = (
  <React.StrictMode>
    <App path={window.location.pathname.replace(/(\/index)?\.html$/, "").replace(/\/$/, "") || "/"} />
  </React.StrictMode>
);

if (container.hasChildNodes()) ReactDOM.hydrateRoot(container, app);
else ReactDOM.createRoot(container).render(app);

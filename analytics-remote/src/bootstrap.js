import React from "react";
import ReactDOM from "react-dom/client";
import AnalyticsWidget from "./AnalyticsWidget";

import "./index.css";

const rootElement = document.getElementById("app");

const root = ReactDOM.createRoot(rootElement);
root.render(<AnalyticsWidget />);

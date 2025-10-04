import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import Time from "./time.jsx";

createRoot(document.getElementById("root")).render(
  <body className="body">
    <Time />
    <App />
  </body>
);

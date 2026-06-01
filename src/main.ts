import content from "../content.json";
import { renderApp } from "../components/App";

const root = document.getElementById("app");
if (root) {
  renderApp(root, content);
}

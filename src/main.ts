import { app } from "hyperapp";
import { init, subscriptions, view } from "@/app";
import "./index.css";

const rootNode = document.getElementById("app");

if (rootNode) {
  app({
    init,
    view,
    subscriptions,
    node: rootNode,
  });
}

import { h, text, type Action, type VNode } from "hyperapp";
import { Sparkles } from "lucide";
import { Button, Icon } from "@/components/ui";
import { env } from "@/config/env";
import {
  ExampleFeature,
  type ExampleFeatureHost,
} from "@/features/example/components/ExampleFeature";

export interface HomePageProps<S extends ExampleFeatureHost> {
  state: S;
  onNavigate: Action<S, string>;
}

export function HomePage<S extends ExampleFeatureHost>({
  state,
  onNavigate,
}: HomePageProps<S>): VNode<S> {
  return h<S>("main", { class: "mx-auto max-w-2xl px-4 py-12 sm:px-6" }, [
    h<S>("header", { class: "mb-8 flex items-start justify-between gap-4" }, [
      h<S>("div", { class: "space-y-2" }, [
        h<S>(
          "div",
          {
            class:
              "inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-medium text-indigo-300",
          },
          [Icon<S>({ icon: Sparkles, size: 14 }), text("Hyperapp v2 + Vite + Tailwind v4")],
        ),
        h<S>(
          "h1",
          { class: "text-3xl font-bold tracking-tight text-white" },
          text(env.VITE_APP_TITLE),
        ),
        h<S>(
          "p",
          { class: "text-sm text-slate-400" },
          text("Thin Routes/Pages + Feature-Based Hybrid starter."),
        ),
      ]),
      Button<S>({
        variant: "ghost",
        size: "sm",
        onclick: [onNavigate as Action<S, unknown>, "/404-demo"],
        children: text("Test 404"),
      }),
    ]),
    ExampleFeature(state),
  ]);
}

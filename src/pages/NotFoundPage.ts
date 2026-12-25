import { h, text, type Action, type VNode } from "hyperapp";
import { ArrowLeft } from "lucide";
import { Button, Card, Icon } from "@/components/ui";

export interface NotFoundPageProps<S> {
  path: string;
  onNavigate: Action<S, string>;
}

export function NotFoundPage<S>({ path, onNavigate }: NotFoundPageProps<S>): VNode<S> {
  return h<S>("main", { class: "mx-auto flex min-h-screen max-w-lg items-center px-4" }, [
    Card<S>({
      class: "w-full space-y-4 text-center",
      children: [
        h<S>("p", { class: "text-sm font-semibold text-indigo-400" }, text("404")),
        h<S>("h1", { class: "text-2xl font-bold text-white" }, text("Page not found")),
        h<S>("p", { class: "text-sm text-slate-400" }, text(`No route matched "${path}".`)),
        h<S>("div", { class: "pt-2" }, [
          Button<S>({
            variant: "primary",
            onclick: [onNavigate as Action<S, unknown>, "/"],
            children: [Icon<S>({ icon: ArrowLeft, size: 16 }), text("Back to Home")],
          }),
        ]),
      ],
    }),
  ]);
}

import { h, type MaybeVNode, type VNode } from "hyperapp";
import { cn } from "@/utils/cn";

export interface CardProps<S> {
  class?: string;
  children: MaybeVNode<S> | readonly MaybeVNode<S>[];
}

export function Card<S>({ class: className, children }: CardProps<S>): VNode<S> {
  return h<S>(
    "div",
    {
      class: cn(
        "rounded-xl border border-slate-800 bg-slate-900/70 p-6 shadow-lg backdrop-blur-sm",
        className,
      ),
    },
    children,
  );
}

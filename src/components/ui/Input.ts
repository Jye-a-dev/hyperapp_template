import { h, type Action, type VNode } from "hyperapp";
import { cn } from "@/utils/cn";

export interface InputProps<S> {
  id?: string;
  name?: string;
  type?: "text" | "email" | "password" | "search" | "url";
  value: string;
  placeholder?: string;
  disabled?: boolean;
  hasError?: boolean;
  class?: string;
  oninput?: Action<S, InputEvent> | readonly [Action<S, unknown>, unknown];
}

export function Input<S>({
  id,
  name,
  type = "text",
  value,
  placeholder,
  disabled = false,
  hasError = false,
  class: className,
  oninput,
}: InputProps<S>): VNode<S> {
  return h<S>("input", {
    id,
    name,
    type,
    value,
    placeholder,
    disabled,
    oninput,
    class: cn(
      "h-10 w-full rounded-lg border bg-slate-900 px-3 text-sm text-slate-100 placeholder-slate-500 transition-colors focus:ring-2 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50",
      hasError
        ? "border-rose-500 focus:border-rose-500 focus:ring-rose-500/30"
        : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500/30",
      className,
    ),
  });
}

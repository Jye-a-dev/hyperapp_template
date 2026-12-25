import { h, text, type Action, type MaybeVNode, type VNode } from "hyperapp";
import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps<S> {
  type?: "button" | "submit" | "reset";
  variant?: ButtonVariant;
  size?: ButtonSize;
  disabled?: boolean;
  class?: string;
  onclick?: Action<S, MouseEvent> | readonly [Action<S, unknown>, unknown];
  children: MaybeVNode<S> | readonly MaybeVNode<S>[] | string;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:ring-indigo-400 shadow-sm",
  secondary:
    "bg-slate-800 text-slate-100 border border-slate-700 hover:bg-slate-700 focus-visible:ring-slate-500",
  ghost: "bg-transparent text-slate-300 hover:bg-slate-800/70 hover:text-white",
  danger: "bg-rose-600 text-white hover:bg-rose-500 focus-visible:ring-rose-400 shadow-sm",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-xs rounded-md gap-1.5",
  md: "h-10 px-4 text-sm rounded-lg gap-2",
  lg: "h-11 px-5 text-base rounded-lg gap-2",
};

export function Button<S>({
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  class: className,
  onclick,
  children,
}: ButtonProps<S>): VNode<S> {
  const content = typeof children === "string" ? text(children) : children;

  return h<S>(
    "button",
    {
      type,
      disabled,
      onclick,
      class: cn(
        "inline-flex cursor-pointer items-center justify-center font-medium transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ),
    },
    content,
  );
}

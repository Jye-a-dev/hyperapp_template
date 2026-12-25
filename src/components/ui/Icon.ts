import { h, type VNode } from "hyperapp";
import type { IconNode } from "lucide";
import { cn } from "@/utils/cn";

export interface IconProps {
  icon: IconNode;
  size?: number;
  strokeWidth?: number;
  class?: string;
  ariaLabel?: string;
}

export function Icon<S>({
  icon,
  size = 18,
  strokeWidth = 2,
  class: className,
  ariaLabel,
}: IconProps): VNode<S> {
  return h<S>(
    "svg",
    {
      xmlns: "http://www.w3.org/2000/svg",
      width: size,
      height: size,
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": strokeWidth,
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      class: cn("shrink-0", className),
      ...(ariaLabel ? { role: "img", "aria-label": ariaLabel } : { "aria-hidden": "true" }),
    },
    icon.map(([tag, attrs]) => h<S>(tag, attrs)),
  );
}

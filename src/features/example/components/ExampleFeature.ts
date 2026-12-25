import { h, text, type Action, type VNode } from "hyperapp";
import { CheckCircle2, Circle, Plus, RotateCcw, Trash2 } from "lucide";
import { Button, Card, Icon, Input } from "@/components/ui";
import {
  INITIAL_EXAMPLE_ITEMS,
  parseCreateExampleTitle,
  removeExampleItem,
  toggleExampleItem,
} from "@/features/example/services";
import type { ExampleState } from "@/features/example/types";

export interface ExampleFeatureHost {
  example: ExampleState;
}

const updateDraft = <S extends ExampleFeatureHost>(state: S, event: InputEvent): S => {
  const target = event.target;
  const value = target instanceof HTMLInputElement ? target.value : "";
  return {
    ...state,
    example: {
      ...state.example,
      draftTitle: value,
      errorMessage: null,
    },
  };
};

const submitDraft = <S extends ExampleFeatureHost>(state: S, event: SubmitEvent): S => {
  event.preventDefault();
  const parsed = parseCreateExampleTitle(state.example.draftTitle);
  if (!parsed.ok) {
    return {
      ...state,
      example: {
        ...state.example,
        errorMessage: parsed.error,
      },
    };
  }

  const nextId = String(Date.now());
  return {
    ...state,
    example: {
      items: [...state.example.items, { id: nextId, title: parsed.title, completed: false }],
      draftTitle: "",
      errorMessage: null,
    },
  };
};

const toggleItem = <S extends ExampleFeatureHost>(state: S, id: string): S => ({
  ...state,
  example: {
    ...state.example,
    items: toggleExampleItem(state.example.items, id),
  },
});

const deleteItem = <S extends ExampleFeatureHost>(state: S, id: string): S => ({
  ...state,
  example: {
    ...state.example,
    items: removeExampleItem(state.example.items, id),
  },
});

const resetItems = <S extends ExampleFeatureHost>(state: S): S => ({
  ...state,
  example: {
    items: [...INITIAL_EXAMPLE_ITEMS],
    draftTitle: "",
    errorMessage: null,
  },
});

export function ExampleFeature<S extends ExampleFeatureHost>(state: S): VNode<S> {
  const { items, draftTitle, errorMessage } = state.example;
  const completedCount = items.filter((item) => item.completed).length;

  return Card<S>({
    class: "space-y-5",
    children: [
      h<S>("div", { class: "flex items-center justify-between gap-4" }, [
        h<S>("div", {}, [
          h<S>("h2", { class: "text-lg font-semibold text-white" }, text("Feature Checklist")),
          h<S>(
            "p",
            { class: "text-sm text-slate-400" },
            text(`${completedCount} of ${items.length} completed`),
          ),
        ]),
        Button<S>({
          variant: "secondary",
          size: "sm",
          onclick: resetItems as Action<S, MouseEvent>,
          children: [Icon<S>({ icon: RotateCcw, size: 14 }), text("Reset")],
        }),
      ]),

      h<S>(
        "form",
        {
          onsubmit: submitDraft as Action<S, SubmitEvent>,
          class: "space-y-2",
        },
        [
          h<S>("div", { class: "flex gap-2" }, [
            Input<S>({
              name: "taskTitle",
              value: draftTitle,
              placeholder: "Add a new task (validated with Zod)...",
              hasError: errorMessage !== null,
              oninput: updateDraft as Action<S, InputEvent>,
            }),
            Button<S>({
              type: "submit",
              variant: "primary",
              children: [Icon<S>({ icon: Plus, size: 16 }), text("Add")],
            }),
          ]),
          errorMessage !== null &&
            h<S>("p", { class: "text-xs text-rose-400" }, text(errorMessage)),
        ],
      ),

      h<S>(
        "ul",
        { class: "divide-y divide-slate-800/80" },
        items.map((item) =>
          h<S>("li", { key: item.id, class: "flex items-center justify-between gap-3 py-3" }, [
            h<S>(
              "button",
              {
                type: "button",
                onclick: [toggleItem as Action<S, unknown>, item.id],
                class:
                  "flex flex-1 cursor-pointer items-center gap-3 text-left text-sm transition-colors hover:text-white",
              },
              [
                Icon<S>({
                  icon: item.completed ? CheckCircle2 : Circle,
                  size: 18,
                  class: item.completed ? "text-emerald-400" : "text-slate-500",
                }),
                h<S>(
                  "span",
                  {
                    class: item.completed ? "text-slate-500 line-through" : "text-slate-200",
                  },
                  text(item.title),
                ),
              ],
            ),
            Button<S>({
              variant: "ghost",
              size: "sm",
              onclick: [deleteItem as Action<S, unknown>, item.id],
              children: Icon<S>({ icon: Trash2, size: 15, class: "text-slate-400" }),
            }),
          ]),
        ),
      ),
    ],
  });
}

import type { Dispatch, Dispatchable, Effecter, Subscription, VNode } from "hyperapp";
import { createInitialExampleState } from "@/features/example/services";
import type { ExampleState } from "@/features/example/types";
import { HomePage } from "@/pages/HomePage";
import { NotFoundPage } from "@/pages/NotFoundPage";

export interface AppState {
  currentPath: string;
  example: ExampleState;
}

const pushHistoryEffect: Effecter<AppState, string> = (_dispatch, path) => {
  if (window.location.pathname !== path) {
    window.history.pushState(null, "", path);
  }
};

export const navigateTo = (state: AppState, path: string): Dispatchable<AppState> => [
  { ...state, currentPath: path },
  [pushHistoryEffect, path],
];

const syncRoute = (state: AppState, path: string): AppState => ({
  ...state,
  currentPath: path,
});

const popstateSubscriber = (dispatch: Dispatch<AppState>): (() => void) => {
  const handlePopState = () => {
    dispatch(syncRoute, window.location.pathname);
  };
  window.addEventListener("popstate", handlePopState);
  return () => {
    window.removeEventListener("popstate", handlePopState);
  };
};

export const init: AppState = {
  currentPath: window.location.pathname,
  example: createInitialExampleState(),
};

export const subscriptions = (_state: AppState): readonly Subscription<AppState>[] => [
  [popstateSubscriber, undefined],
];

export const view = (state: AppState): VNode<AppState> => {
  if (state.currentPath === "/") {
    return HomePage({ state, onNavigate: navigateTo });
  }
  return NotFoundPage({ path: state.currentPath, onNavigate: navigateTo });
};

export interface ExampleItem {
  id: string;
  title: string;
  completed: boolean;
}

export interface ExampleState {
  items: ExampleItem[];
  draftTitle: string;
  errorMessage: string | null;
}

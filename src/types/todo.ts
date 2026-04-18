export interface Todo {
  id: string;
  title: string;
  completed: boolean;
  previousHash?: string;
  hash?: string;
}

export interface TodoInput {
  title: string;
}

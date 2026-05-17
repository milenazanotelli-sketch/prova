export interface Task {
  id: number;
  userId: number;
  title: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
}

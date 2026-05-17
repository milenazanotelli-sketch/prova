export class Task {
  constructor(
    public readonly id: number,
    public readonly userId: number,
    public readonly title: string,
    public readonly description: string | null,
    public readonly createdAt: Date,
    public readonly updatedAt: Date
  ) {}

  isOwnedBy(userId: number): boolean {
    return this.userId === userId;
  }
}

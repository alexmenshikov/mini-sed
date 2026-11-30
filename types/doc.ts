export type Status = 'draft' | 'review' | 'signed';
export type Role = 'admin' | 'editor' | 'viewer';
export interface Doc {
    id: number;
    title: string;
    status: Status;
    content?: string;
}
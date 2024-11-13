export interface ReplyData {
  content: string;
  sentAt: number;
  username: string;
  profilePicturePath: string;
  isBacker: 1 | null;
  User_email: string;
}

export class CommentRepliesModel implements ReplyData {
  constructor(
    public content: string,
    public sentAt: number,
    public username: string,
    public profilePicturePath: string,
    public isBacker: 1 | null,
    public User_email: string
  ) {}
}

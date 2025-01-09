import { ReplyData } from "./comment_reply_business_model";

export interface ProjectCommentData {
  content: string;
  sentAt: number;
  username: string;
  profilePicturePath: string;
  isBacker: 1 | null;
  User_email: string;
  replyAmount: number;
  replies: Array<ReplyData>;
}

export class ProjectCommentsModel implements ProjectCommentData {
  constructor(
    public content: string,
    public sentAt: number,
    public username: string,
    public profilePicturePath: string,
    public isBacker: 1 | null,
    public User_email: string,
    public replyAmount: number,
    public replies: ReplyData[]
  ) {}
}

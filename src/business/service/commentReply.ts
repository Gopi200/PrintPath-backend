import { CommentReplySQLCrud } from "../../data/Interface/commentReplySQLCrud";

export class CommentReplyBusinessService {
  constructor(private commentReplySQLCrud: CommentReplySQLCrud) {}

  public getCommentReplies(
    User_email: string,
    sentAt: number,
    limit: string,
    offset: string
  ) {
    return this.commentReplySQLCrud.read(User_email, sentAt, limit, offset);
  }

  public placeReply(
    User_email: string,
    content: string,
    Comment_User_email: string,
    Comment_sentAt: number
  ) {
    return this.commentReplySQLCrud.create(
      User_email,
      content,
      Comment_User_email,
      Comment_sentAt
    );
  }
}

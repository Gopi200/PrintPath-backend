import { Request, Response } from "express";
import { CommentReplyBusinessService } from "../business/service/commentReply";

export class CommentReplyController {
  constructor(
    private commentReplyBusinessService: CommentReplyBusinessService
  ) {}

  async getCommentReplies(req: Request, res: Response) {
    if (req.query.User_email !== undefined && req.query.sentAt !== undefined) {
      let limit = req.query.LIMIT;
      let offset = req.query.OFFSET;
      if (limit === undefined || !+limit) {
        limit = "20";
      }
      if (offset === undefined || !+offset) {
        offset = "0";
      }

      const projectCommentData =
        await this.commentReplyBusinessService.getCommentReplies(
          req.query.User_email as string,
          +req.query.sentAt,
          limit as string,
          offset as string
        );
      if (projectCommentData === null) {
        res.sendStatus(404);
      } else {
        res.status(200).json(projectCommentData);
      }
    } else {
      res.sendStatus(400);
    }
  }

  async placeReply(req: Request, res: Response) {
    const authToken = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email = authToken;
    this.commentReplyBusinessService.placeReply(
      User_email,
      req.body.content,
      req.body.Comment_User_email,
      +req.body.Comment_sentAt
    );
  }

  async editReply(req: Request, res: Response) {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.commentReplyBusinessService.editReply(
      User_email,
      req.body.sentAt,
      req.body.content
    );
  }

  async removeReply(req: Request, res: Response) {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.commentReplyBusinessService.removeReply(
      User_email,
      req.body.sentAt
    );
  }
}

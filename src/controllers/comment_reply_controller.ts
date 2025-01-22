import { Request, Response } from "express";
import { CommentReplyBusinessService } from "../business/service/comment_reply_service";
import { UserController } from "./user_controller";

/**
 * The comment reply controller class
 * @author Robin Walthuis
 */
export class CommentReplyController {
  /**
   * Creates an object of the comment reply controller class
   * @author Robin Walthuis
   * @param commentReplyBusinessService A comment reply business service object
   */
  constructor(
    private commentReplyBusinessService: CommentReplyBusinessService
  ) {}

  /**
   * Takes a request for comment replies and sends the result back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async getCommentReplies(req: Request, res: Response): Promise<void> {
    if (req.query.User_email !== undefined && req.query.sentAt !== undefined) {
      let limit = req.query.LIMIT;
      let offset = req.query.OFFSET;
      if (limit === undefined || !+limit) {
        limit = "20";
      }
      if (offset === undefined || !+offset) {
        offset = "0";
      }

      const commentReplyData =
        await this.commentReplyBusinessService.getCommentReplies(
          req.query.User_email as string,
          +req.query.sentAt,
          limit as string,
          offset as string
        );
      if (commentReplyData === null) {
        res.sendStatus(404);
      } else {
        res.status(200).json(commentReplyData);
      }
    } else {
      res.sendStatus(400);
    }
  }

  /**
   * Takes a request for creating a reply
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async placeReply(req: Request, res: Response): Promise<void> {
    const requestBody = req.body as {
      content: string;
      Comment_User_email: string;
      Comment_sentAt: string;
    };

    const User_email = UserController.initializer().checkAuthorization(
      req.headers
    );
    if (User_email != null) {
      const commentReplyData =
        await this.commentReplyBusinessService.placeReply(
          User_email,
          requestBody.content,
          requestBody.Comment_User_email,
          +requestBody.Comment_sentAt
        );
      if (commentReplyData != null) {
        res.status(201).json(commentReplyData);
      } else {
        res.sendStatus(400);
      }
    } else {
      res.sendStatus(401);
    }
  }

  /**
   * Handles a request for editing a reply
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async editReply(req: Request, res: Response): Promise<void> {
    const User_email = UserController.initializer().checkAuthorization(
      req.headers
    );
    if (User_email) {
      this.commentReplyBusinessService.editReply(
        User_email,
        req.body.sentAt,
        req.body.content
      );
    } else {
      res.sendStatus(401);
    }
    res.sendStatus(200);
  }

  /**
   * Handles a request to remove a reply
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async removeReply(req: Request, res: Response): Promise<void> {
    const User_email = UserController.initializer().checkAuthorization(
      req.headers
    );
    if (User_email) {
      this.commentReplyBusinessService.removeReply(User_email, req.body.sentAt);
    } else {
      res.sendStatus(401);
    }
    res.sendStatus(200);
  }
}

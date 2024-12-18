import { Request, Response } from "express";
import { ProjectCommentBusinessService } from "../business/service/projectComment";

export class ProjectCommentController {
  constructor(
    private projectCommentBusinessService: ProjectCommentBusinessService
  ) {}

  async getProjectComments(req: Request, res: Response) {
    if (req.query.username !== undefined && req.query.createdAt !== undefined) {
      let limit = req.query.LIMIT;
      let offset = req.query.OFFSET;
      if (limit === undefined || !+limit) {
        limit = "20";
      }
      if (offset === undefined || !+offset) {
        offset = "0";
      }

      const projectCommentData =
        await this.projectCommentBusinessService.getProjectComments(
          req.query.username as string,
          +req.query.createdAt,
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

  async placeComment(req: Request, res: Response) {
    const authToken = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email = authToken;
    this.projectCommentBusinessService.placeComment(
      User_email,
      req.body.content,
      req.body.Project_User_email,
      +req.body.Project_createdAt
    );
  }

  async editComment(req: Request, res: Response) {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.projectCommentBusinessService.editComment(
      User_email,
      req.body.sentAt,
      req.body.content
    );
  }

  async removeComment(req: Request, res: Response) {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.projectCommentBusinessService.removeComment(
      User_email,
      req.body.sentAt
    );
  }
}

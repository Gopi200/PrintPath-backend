import { Request, Response } from "express";
import { ProjectCommentBusinessService } from "../business/service/project_comment_service";
import { UserController } from "./user_controller";

/**
 * The project comment controller class
 * @author Robin Walthuis
 */
export class ProjectCommentController {
  /**
   * Creates an object of the project comment controller class
   * @author Robin Walthuis
   * @param projectCommentBusinessService A project comment business service object
   */
  constructor(
    private projectCommentBusinessService: ProjectCommentBusinessService
  ) { }

  /**
   * Takes a request for project comments and sends the result back
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async getProjectComments(req: Request, res: Response): Promise<void> {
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

  /**
   * Takes a request to place a comment
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async placeComment(req: Request, res: Response): Promise<void> {
    const requestBody = req.body as {
      authToken: string;
      content: string;
      Project_username: string;
      Project_createdAt: string;
    };
    // TODO: Use below logic in all things that edit the content of a comment/reply.

    const User_email = UserController.initializer().checkAuthorization(req.headers);
    if (User_email != null) {
      const projectCommentData = await this.projectCommentBusinessService.placeComment(
        User_email,
        requestBody.content,
        requestBody.Project_username,
        +requestBody.Project_createdAt
      );
      if (projectCommentData != undefined) {
        res.status(201).json(projectCommentData);
      } else {
        res.sendStatus(400);
      }
    } else {
      res.sendStatus(401);
    }
  }

  /**
   * Handles a request to edit a comment
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async editComment(req: Request, res: Response): Promise<void> {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.projectCommentBusinessService.editComment(
      User_email,
      req.body.sentAt,
      req.body.content
    );
    res.sendStatus(200)
  }

  /**
   * Handles a request to delete a comment
   * @author Robin Walthuis
   * @param req The express request object
   * @param res The express response object
   */
  async removeComment(req: Request, res: Response): Promise<void> {
    const authToken: string = req.body.authToken;
    //TODONTS Check who the authToken belongs to
    const User_email: string = authToken;
    this.projectCommentBusinessService.removeComment(
      User_email,
      req.body.sentAt
    );
    res.sendStatus(200)
  }
}

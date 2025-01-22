import * as express from "express";
import { ProjectController } from "./controllers/project_controller";
import { ProjectBusinessService } from "./business/service/project_service";
import { ProjectSQLCrud } from "./data/interface/project_data_interface";
import { ProjectCommentBusinessService } from "./business/service/project_comment_service";
import { ProjectCommentController } from "./controllers/project_comment_controller";
import { ProjectCommentSQLCrud } from "./data/interface/project_comment_data_interface";
import { CommentReplyController } from "./controllers/comment_reply_controller";
import { CommentReplyBusinessService } from "./business/service/comment_reply_service";
import { CommentReplySQLCrud } from "./data/interface/comment_reply_data_interface";
import { CommentRepliesDataModel } from "./data/model/comment_reply_data_model";
import { ProjectCommentDataModel } from "./data/model/project_comment_data_model";
import { ProjectDataModel } from "./data/model/project_data_model";
import { ProjectCardController } from "./controllers/project_card_controller";
import { ProjectCardBusinessService } from "./business/service/project_card_service";
import { ProjectCardSQLCrud } from "./data/interface/project_card_data_interface";
import { ProjectCardDataModel } from "./data/model/project_card_data_model";
import { TagController } from "./controllers/tag_controller";
import { TagBusinessService } from "./business/service/tag_service";
import { TagSQLCrud } from "./data/interface/tag_data_interface";
import { TagDataModel } from "./data/model/tag_data_model";
import { ProjectManageController } from "./controllers/project_manage_controller";
import { ProjectManageBusinessService } from "./business/service/project_manage_service";
import { ProjectManageDataInterface } from "./data/interface/project_manage_data_interface";
import { ProjectManageDataModel } from "./data/model/project_manage_data_model";
export const projectRouter = express.Router({ mergeParams: true });

projectRouter.get("/", (req: express.Request, res: express.Response) => {
  void new ProjectCardController(
    new ProjectCardBusinessService(
      new ProjectCardSQLCrud(new ProjectCardDataModel())
    )
  ).getProjectCards(req, res);
});

projectRouter.post("/", (req: express.Request, res: express.Response) => {
  new ProjectController(
    new ProjectBusinessService(new ProjectSQLCrud(new ProjectDataModel()))
  ).createProject(req, res);
});

projectRouter.put("/", (req: express.Request, res: express.Response) => {
  new ProjectController(
    new ProjectBusinessService(new ProjectSQLCrud(new ProjectDataModel()))
  ).updateProject(req, res);
});

projectRouter.get(
  "/manage/:createdAt",
  (req: express.Request, res: express.Response) => {
    void new ProjectManageController(
      new ProjectManageBusinessService(
        new ProjectManageDataInterface(new ProjectManageDataModel())
      )
    ).getProject(req, res);
  }
);

projectRouter.patch(
  "/manage/:createdAt",
  (req: express.Request, res: express.Response) => {
    void new ProjectManageController(
      new ProjectManageBusinessService(
        new ProjectManageDataInterface(new ProjectManageDataModel())
      )
    ).updateProject(req, res);
  }
);

projectRouter.get("/details", (req: express.Request, res: express.Response) => {
  void new ProjectController(
    new ProjectBusinessService(new ProjectSQLCrud(new ProjectDataModel()))
  ).getProjectDetails(req, res);
});

projectRouter.get(
  "/comments",
  (req: express.Request, res: express.Response) => {
    void new ProjectCommentController(
      new ProjectCommentBusinessService(
        new ProjectCommentSQLCrud(new ProjectCommentDataModel())
      )
    ).getProjectComments(req, res);
  }
);

projectRouter.post("/comment", (req: express.Request, res: express.Response) => {
  void new ProjectCommentController(
    new ProjectCommentBusinessService(
      new ProjectCommentSQLCrud(new ProjectCommentDataModel())
    )
  ).placeComment(req, res);
});

projectRouter.patch("/comment", (req: express.Request, res: express.Response) => {
  new ProjectCommentController(
    new ProjectCommentBusinessService(
      new ProjectCommentSQLCrud(new ProjectCommentDataModel())
    )
  ).editComment(req, res);
});

projectRouter.delete("/comment", (req: express.Request, res: express.Response) => {
  new ProjectCommentController(
    new ProjectCommentBusinessService(
      new ProjectCommentSQLCrud(new ProjectCommentDataModel())
    )
  ).removeComment(req, res);
});

projectRouter.get("/replies", (req: express.Request, res: express.Response) => {
  void new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).getCommentReplies(req, res);
});

projectRouter.post("/reply", (req: express.Request, res: express.Response) => {
  void new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).placeReply(req, res);
});

projectRouter.patch("/reply", (req: express.Request, res: express.Response) => {
  new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).editReply(req, res);
});

projectRouter.delete("/reply", (req: express.Request, res: express.Response) => {
  new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).removeReply(req, res);
});

projectRouter.get("/tags", (req: express.Request, res: express.Response) => {
  void new TagController(
    new TagBusinessService(new TagSQLCrud(new TagDataModel()))
  ).getTags(req, res);
});

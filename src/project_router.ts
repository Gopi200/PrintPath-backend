import * as express from "express";
import { ProjectController } from "./controllers/project_controller";
import { ProjectBusinessService } from "./business/service/ProjectBusinessService";
import { ProjectSQLCrud } from "./data/interface/project_data_interface";
import { ProjectCommentBusinessService } from "./business/service/projectComment";
import { ProjectCommentController } from "./controllers/project_comment_controller";
import { ProjectCommentSQLCrud } from "./data/interface/project_comment_data_interface";
import { CommentReplyController } from "./controllers/comment_reply_controller";
import { CommentReplyBusinessService } from "./business/service/commentReply";
import { CommentReplySQLCrud } from "./data/interface/comment_reply_data_interface";
import { CommentRepliesDataModel } from "./data/model/comment_reply_data_model";
import { ProjectCommentDataModel } from "./data/model/project_comment_data_model";
import { ProjectDataModel } from "./data/model/project_data_model";
import { ProjectCardController } from "./controllers/project_card_controller";
import { ProjectCardBusinessService } from "./business/service/project_card_business_service";
import { ProjectCardSQLCrud } from "./data/interface/project_card_data_interface";
import { ProjectCardDataModel } from "./data/model/project_card_data_model";
import { TagController } from "./controllers/tag_controller";
import { TagBusinessService } from "./business/service/tag_business_service";
import { TagSQLCrud } from "./data/interface/tag_data_interface";
import { TagDataModel } from "./data/model/tag_data_model";
export const projectRouter = express.Router({ mergeParams: true });

projectRouter.use(function (req, res, next) {
  const corsWhitelist = ["http://127.0.0.1:5500", "http://127.0.0.1:8080"];
  if (
    req.headers.origin !== undefined &&
    corsWhitelist.includes(req.headers.origin)
  ) {
    res.setHeader("Access-Control-Allow-Origin", req.headers.origin);
  }
  next();
});

projectRouter.get("/", (req, res) => {
  new ProjectCardController(
    new ProjectCardBusinessService(
      new ProjectCardSQLCrud(new ProjectCardDataModel)
    )
  ).getProjectCards(req, res)
})

projectRouter.get("/details", (req, res) => {
  new ProjectController(
    new ProjectBusinessService(new ProjectSQLCrud(new ProjectDataModel()))
  ).getProjectDetails(req, res);
});

projectRouter.get("/comments", (req, res) => {
  new ProjectCommentController(
    new ProjectCommentBusinessService(
      new ProjectCommentSQLCrud(new ProjectCommentDataModel())
    )
  ).getProjectComments(req, res);
});

projectRouter.post("/comment", async (req, res) => {
  new ProjectCommentController(
    new ProjectCommentBusinessService(
      new ProjectCommentSQLCrud(new ProjectCommentDataModel())
    )
  ).placeComment(req, res);
});

projectRouter.get("/replies", (req, res) => {
  new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).getCommentReplies(req, res);
});

projectRouter.post("/reply", (req, res) => {
  new CommentReplyController(
    new CommentReplyBusinessService(
      new CommentReplySQLCrud(new CommentRepliesDataModel())
    )
  ).placeReply(req, res);
});

projectRouter.get("/tags", (req, res) => {
  new TagController(
    new TagBusinessService(
      new TagSQLCrud(
        new TagDataModel()
      )
    )
  ).getTags(req, res)
})
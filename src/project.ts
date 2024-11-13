import * as express from "express";
import { ProjectController } from "./controllers/project";
import { ProjectBusinessService } from "./business/service/ProjectBusinessService";
import { ProjectSQLCrud } from "./data/Interface/projectSQLCrud";
import { ProjectCommentBusinessService } from "./business/service/projectComment";
import { ProjectCommentController } from "./controllers/ProjectCommentController";
import { ProjectCommentSQLCrud } from "./data/Interface/projectCommentSQLCrud";
import { CommentReplyController } from "./controllers/CommentReply";
import { CommentReplyBusinessService } from "./business/service/commentReply";
import { CommentReplySQLCrud } from "./data/Interface/commentReply";
import { CommentRepliesDataModel } from "./data/models/commentReplies";
import { ProjectCommentDataModel } from "./data/models/projectComment";
import { ProjectDataModel } from "./data/models/project";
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

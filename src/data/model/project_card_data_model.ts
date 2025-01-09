import { pool } from "../../util/database";
import {
  ProjectCardsData,
  ProjectCardModel,
} from "../../business/model/project_card_business_model";
import { RowDataPacket } from "mysql2";

function createProjectCardModel(
  projectCardData: ProjectCardsData
): ProjectCardModel {
  if (projectCardData.projectData === null) {projectCardData.projectData = []}
  projectCardData.projectData.map((projectData) => {
    projectData.raised = +projectData.raised;
    projectData.tiers = +projectData.tiers;
    projectData.deadline = +projectData.deadline;
    projectData.createdAt = +projectData.createdAt;
  });
  return new ProjectCardModel(
    projectCardData.projectAmount,
    projectCardData.projectData
  );
}

function createFilters(
  offset: string,
  name: string,
  username: string,
  finished: boolean,
  tags: string[]
): [string, string[]] {
  let filters: Array<string> = [];
  let params: Array<string> = [offset];
  if (name !== "") {
    filters.push("Project.name = ?");
    params.push(name);
  }
  if (username !== "") {
    filters.push("User.username = ?");
    params.push(username);
  }
  if (finished) {
    filters.push(`UNIX_TIMESTAMP(Project.deadline) < ${Math.floor(Date.now()/1000)}`);
  } else {
    filters.push(`UNIX_TIMESTAMP(Project.deadline) > ${Math.floor(Date.now()/1000)}`);
  }
  tags.forEach((tag) => {
    if (tag !== "") {
      filters.push(`? IN (SELECT 
            Project_has_ProjectTag.ProjectTag_name
        FROM
            Project_has_ProjectTag
        WHERE
            Project_has_ProjectTag.Project_User_email = Project.User_email
                AND Project_has_ProjectTag.Project_createdAt = Project.createdAt)`);
      params.push(tag);
    }
  });
  return [filters.join(" AND "), params];
}

export class ProjectCardDataModel {
  public async getProjectCards(
    offset: string,
    name: string,
    username: string,
    finished: boolean,
    tags: string[]
  ): Promise<ProjectCardModel | null> {
    const [filters, params] = createFilters(
      offset,
      name,
      username,
      finished,
      tags
    );
    try {
      const [rows] = await pool.promise().execute<RowDataPacket[]>(
        `
SELECT 
    COUNT(*) AS projectAmount,
    (SELECT 
            JSON_ARRAYAGG(JSON_OBJECT('createdAt',
                                UNIX_TIMESTAMP(Project.createdAt),
                                'raised',
                                Project.raised,
                                'name',
                                Project.name,
                                'frontImagePath',
                                Project.frontImagePath,
                                'email',
                                User.email,
                                'username',
                                User.username,
                                'profilePicturePath',
                                User.profilePicturePath,
                                'backers',
                                Project.backers,
                                'tiers',
                                (SELECT COUNT(*) FROM ProjectTier WHERE ProjectTier.Project_User_email = Project.User_email AND ProjectTier.Project_createdAt = Project.createdAt),
                                'deadline',
                                UNIX_TIMESTAMP(Project.deadline),
                                'description',
                                Project.description))
        LIMIT 60 OFFSET ?) AS projectData
FROM
    PrintPath.Project
        INNER JOIN
    User ON Project.User_email = User.email
WHERE public = true AND ` + filters,
        params
      );
      return createProjectCardModel(rows[0] as ProjectCardsData);
    } catch (err) {
      console.log(err);
    }
    return null;
  }
}

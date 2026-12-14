import pool from "../config/db.js";
import { BaseService } from "../core/base.service.js";

class CoursesService extends BaseService {
  async top(limit) {
    const { rows } = await pool.query(
      `SELECT c.*, cat.name AS category_name,
              (SELECT COUNT(*) FROM enrollments e WHERE e.course_id = c.id) AS students_count
       FROM courses c
       LEFT JOIN course_categories cat ON cat.id = c.category_id
       ORDER BY c.price DESC NULLS LAST, c.id
       LIMIT $1`,
      [limit]
    );
    return rows;
  }
}

export default new CoursesService("courses", {
  label: "Course",
  refs: { category_id: "course_categories" },
  unique: [["title"]],
  defaults: { price: 0, status: "draft", created_at: () => new Date() },
  select: `SELECT c.*, cat.name AS category_name
           FROM courses c
           LEFT JOIN course_categories cat ON cat.id = c.category_id`,
  orderBy: "c.id",
  idColumn: "c.id",
  children: [
    ["sections", "course_id"],
    ["enrollments", "course_id"],
    ["payments", "course_id"],
    ["course_assistants", "course_id"],
    ["course_mentors", "course_id"],
    ["exams", "course_id"],
  ],
});

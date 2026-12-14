import { Router } from "express";
import { gate } from "../middlewares/auth.js";
import auth from "./auth.js";
import admins from "./admins.js";
import users from "./users.js";
import teachers from "./teachers.js";
import roles from "./roles.js";
import categories from "./categories.js";
import courses from "./courses.js";
import sections from "./sections.js";
import lessons from "./lessons.js";
import materials from "./materials.js";
import tasks from "./tasks.js";
import submissions from "./submissions.js";
import comments from "./comments.js";
import enrollments from "./enrollments.js";
import payments from "./payments.js";
import courseAssistants from "./courseAssistants.js";
import courseMentors from "./courseMentors.js";
import exam from "./exam.js";

const router = Router();

router.use("/auth", auth);
router.use(gate);

router.use("/admins", admins);
router.use("/users", users);
router.use("/teachers", teachers);
router.use("/roles", roles);
router.use("/categories", categories);
router.use("/courses", courses);
router.use("/sections", sections);
router.use("/lessons", lessons);
router.use("/materials", materials);
router.use("/tasks", tasks);
router.use("/submissions", submissions);
router.use("/comments", comments);
router.use("/enrollments", enrollments);
router.use("/payments", payments);
router.use("/course-assistants", courseAssistants);
router.use("/course-mentors", courseMentors);
router.use(["/exams", "/exam"], exam);

export default router;

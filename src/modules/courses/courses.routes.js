import { Router } from 'express'
import { courseController } from './courses.controller.js'

const courseRouter = Router()

/**
 * @swagger
 * /api/courses:
 *   post:
 *     summary: Create a new course
 *     tags: [Courses]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *               - description
 *               - instructor_id
 *               - price
 *               - duration
 *               - level
 *               - category
 *               - language
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 5
 *                 maxLength: 200
 *                 example: "JavaScript for Beginners"
 *               description:
 *                 type: string
 *                 minLength: 20
 *                 maxLength: 2000
 *                 example: "Learn JavaScript from scratch with hands-on projects and real-world examples"
 *               instructor_id:
 *                 type: string
 *                 example: "inst_123456"
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 10000
 *                 example: 99.99
 *               duration:
 *                 type: string
 *                 example: "8 weeks"
 *               level:
 *                 type: string
 *                 enum: [Beginner, Intermediate, Advanced]
 *                 example: "Beginner"
 *               category:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: "Programming"
 *               language:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 50
 *                 example: "English"
 *               status:
 *                 type: string
 *                 enum: [draft, published, archived]
 *                 default: draft
 *                 example: "draft"
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *                 description: "Upload course thumbnail image"
 *               promo_video:
 *                 type: string
 *                 format: binary
 *                 description: "Upload course promo video"
 *               syllabus:
 *                 type: string
 *                 format: binary
 *                 description: "Upload course syllabus PDF"
 *     responses:
 *       201:
 *         description: Course created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 201
 *                 message:
 *                   type: string
 *                   example: "Course created successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Course'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
courseRouter.post('/', courseController.createCourse.bind(courseController))

/**
 * @swagger
 * /api/courses:
 *   get:
 *     summary: Get all courses
 *     tags: [Courses]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, published, archived]
 *         description: Filter by status
 *       - in: query
 *         name: level
 *         schema:
 *           type: string
 *           enum: [Beginner, Intermediate, Advanced]
 *         description: Filter by level
 *       - in: query
 *         name: category
 *         schema:
 *           type: string
 *         description: Filter by category
 *         example: "Programming"
 *       - in: query
 *         name: language
 *         schema:
 *           type: string
 *         description: Filter by language
 *         example: "English"
 *     responses:
 *       200:
 *         description: List of courses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Course'
 *       500:
 *         description: Server error
 */
courseRouter.get('/', courseController.getAllCourses.bind(courseController))

/**
 * @swagger
 * /api/courses/{id}:
 *   get:
 *     summary: Get course by ID
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID
 *         example: "course_123456"
 *     responses:
 *       200:
 *         description: Course found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   $ref: '#/components/schemas/Course'
 *       404:
 *         description: Course not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
courseRouter.get('/:id', courseController.getCourseById.bind(courseController))

/**
 * @swagger
 * /api/courses/{id}:
 *   put:
 *     summary: Update course
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID
 *         example: "course_123456"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 minLength: 5
 *                 maxLength: 200
 *                 example: "JavaScript Advanced Concepts"
 *               description:
 *                 type: string
 *                 minLength: 20
 *                 maxLength: 2000
 *                 example: "Master advanced JavaScript concepts including closures, async/await, and more"
 *               instructor_id:
 *                 type: string
 *                 example: "inst_123456"
 *               price:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 10000
 *                 example: 149.99
 *               duration:
 *                 type: string
 *                 example: "12 weeks"
 *               level:
 *                 type: string
 *                 enum: [Beginner, Intermediate, Advanced]
 *                 example: "Advanced"
 *               category:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: "Programming"
 *               language:
 *                 type: string
 *                 minLength: 2
 *                 maxLength: 50
 *                 example: "English"
 *               status:
 *                 type: string
 *                 enum: [draft, published, archived]
 *                 example: "published"
 *               thumbnail:
 *                 type: string
 *                 format: binary
 *                 description: "Upload new thumbnail image"
 *               promo_video:
 *                 type: string
 *                 format: binary
 *                 description: "Upload new promo video"
 *               syllabus:
 *                 type: string
 *                 format: binary
 *                 description: "Upload new syllabus PDF"
 *     responses:
 *       200:
 *         description: Course updated successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Course updated successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Course'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
courseRouter.put('/:id', courseController.updateCourse.bind(courseController))

/**
 * @swagger
 * /api/courses/{id}/publish:
 *   patch:
 *     summary: Publish or change course status
 *     tags: [Courses]
 *     description: Change course status (draft, published, archived)
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID
 *         example: "course_123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - status
 *             properties:
 *               status:
 *                 type: string
 *                 enum: [draft, published, archived]
 *                 example: "published"
 *                 description: "New status for the course"
 *     responses:
 *       200:
 *         description: Course status changed successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Course published successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Course'
 *       400:
 *         description: Invalid status
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
courseRouter.patch('/:id/publish', courseController.coursePublish.bind(courseController))

/**
 * @swagger
 * /api/courses/{id}:
 *   delete:
 *     summary: Delete course
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Course ID
 *         example: "course_123456"
 *     responses:
 *       200:
 *         description: Course deleted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 message:
 *                   type: string
 *                   example: "Course deleted successfully"
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
courseRouter.delete('/:id', courseController.deleteCourse.bind(courseController))

/**
 * @swagger
 * /api/courses/instructor/{instructor_id}:
 *   get:
 *     summary: Get courses by instructor
 *     tags: [Courses]
 *     parameters:
 *       - in: path
 *         name: instructor_id
 *         required: true
 *         schema:
 *           type: string
 *         description: Instructor ID
 *         example: "inst_123456"
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [draft, published, archived]
 *         description: Filter by course status
 *     responses:
 *       200:
 *         description: List of instructor's courses
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Course'
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Server error
 */
courseRouter.get('/instructor/:instructor_id', courseController.getCoursesByInstructor.bind(courseController))

export { courseRouter }
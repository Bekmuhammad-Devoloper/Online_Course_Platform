import { Router } from 'express'
import { instructorController } from './instructors.controller.js';

const instructorRouter = Router();

/**
 * @swagger
 * /api/instructors:
 *   post:
 *     summary: Create a new instructor
 *     tags: [Instructors]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - fullname
 *               - bio
 *               - email
 *               - phone
 *               - expertise
 *             properties:
 *               fullname:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: "Jane Smith"
 *               bio:
 *                 type: string
 *                 minLength: 20
 *                 maxLength: 1000
 *                 example: "Experienced software developer with 10+ years of teaching experience in web technologies"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "jane.smith@example.com"
 *               phone:
 *                 type: string
 *                 minLength: 9
 *                 maxLength: 20
 *                 example: "+998901234567"
 *               expertise:
 *                 type: array
 *                 items:
 *                   type: string
 *                 minItems: 1
 *                 example: ["JavaScript", "React", "Node.js"]
 *                 description: "Send as JSON string array or comma-separated values"
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 default: active
 *                 example: "active"
 *               photo:
 *                 type: string
 *                 format: binary
 *                 description: "Upload instructor profile photo"
 *               resume:
 *                 type: string
 *                 format: binary
 *                 description: "Upload instructor resume/CV (PDF)"
 *               certificates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: "Upload multiple certificate files"
 *     responses:
 *       201:
 *         description: Instructor created successfully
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
 *                   example: "Instructor created successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Instructor'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
instructorRouter.post('/', instructorController.createInstructor.bind(instructorController));

/**
 * @swagger
 * /api/instructors:
 *   get:
 *     summary: Get all instructors
 *     tags: [Instructors]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, inactive]
 *         description: Filter by instructor status
 *       - in: query
 *         name: expertise
 *         schema:
 *           type: string
 *         description: Filter by expertise area
 *         example: "JavaScript"
 *     responses:
 *       200:
 *         description: List of instructors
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
 *                     $ref: '#/components/schemas/Instructor'
 *       500:
 *         description: Server error
 */
instructorRouter.get('/', instructorController.getAllInstructors.bind(instructorController));

/**
 * @swagger
 * /api/instructors/{id}:
 *   get:
 *     summary: Get instructor by ID
 *     tags: [Instructors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Instructor ID
 *         example: "inst_123456"
 *     responses:
 *       200:
 *         description: Instructor found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   $ref: '#/components/schemas/Instructor'
 *       404:
 *         description: Instructor not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
instructorRouter.get('/:id', instructorController.getInstructorById.bind(instructorController));

/**
 * @swagger
 * /api/instructors/{id}:
 *   put:
 *     summary: Update instructor
 *     tags: [Instructors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Instructor ID
 *         example: "inst_123456"
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               fullname:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: "Jane Smith"
 *               bio:
 *                 type: string
 *                 minLength: 20
 *                 maxLength: 1000
 *                 example: "Updated bio with new achievements"
 *               email:
 *                 type: string
 *                 format: email
 *                 example: "jane.smith@example.com"
 *               phone:
 *                 type: string
 *                 minLength: 9
 *                 maxLength: 20
 *                 example: "+998901234567"
 *               expertise:
 *                 type: array
 *                 items:
 *                   type: string
 *                 example: ["JavaScript", "React", "TypeScript"]
 *               status:
 *                 type: string
 *                 enum: [active, inactive]
 *                 example: "active"
 *               photo:
 *                 type: string
 *                 format: binary
 *                 description: "Upload new profile photo"
 *               resume:
 *                 type: string
 *                 format: binary
 *                 description: "Upload new resume/CV"
 *               certificates:
 *                 type: array
 *                 items:
 *                   type: string
 *                   format: binary
 *                 description: "Upload new certificate files"
 *     responses:
 *       200:
 *         description: Instructor updated successfully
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
 *                   example: "Instructor updated successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Instructor'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Server error
 */
instructorRouter.put('/:id', instructorController.updateInstructor.bind(instructorController));

/**
 * @swagger
 * /api/instructors/{id}:
 *   delete:
 *     summary: Delete instructor
 *     tags: [Instructors]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Instructor ID
 *         example: "inst_123456"
 *     responses:
 *       200:
 *         description: Instructor deleted successfully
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
 *                   example: "Instructor deleted successfully"
 *       404:
 *         description: Instructor not found
 *       500:
 *         description: Server error
 */
instructorRouter.delete('/:id', instructorController.deleteInstructor.bind(instructorController));

/**
 * @swagger
 * /api/instructors/{id}/courses:
 *   get:
 *     summary: Get all courses by instructor
 *     tags: [Instructors]
 *     description: Retrieve all courses taught by a specific instructor
 *     parameters:
 *       - in: path
 *         name: id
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
 *         description: Filter courses by status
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
instructorRouter.get('/:id/courses', instructorController.getInstructorCourses.bind(instructorController));

export { instructorRouter }
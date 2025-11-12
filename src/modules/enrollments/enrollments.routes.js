import { Router } from 'express'
import { entrollmentsController } from './enrollments.controller.js';

const entrollmentRouter = Router();

/**
 * @swagger
 * /api/enrollments:
 *   post:
 *     summary: Create a new enrollment
 *     tags: [Enrollments]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - course_id
 *               - student_name
 *               - student_email
 *               - student_phone
 *               - payment_method
 *               - amount_paid
 *             properties:
 *               course_id:
 *                 type: string
 *                 example: "course_123456"
 *               student_name:
 *                 type: string
 *                 minLength: 3
 *                 maxLength: 100
 *                 example: "John Doe"
 *               student_email:
 *                 type: string
 *                 format: email
 *                 example: "john.doe@example.com"
 *               student_phone:
 *                 type: string
 *                 minLength: 9
 *                 maxLength: 20
 *                 example: "+998901234567"
 *               payment_method:
 *                 type: string
 *                 enum: [card, cash, transfer]
 *                 example: "card"
 *               amount_paid:
 *                 type: number
 *                 minimum: 0
 *                 example: 99.99
 *     responses:
 *       201:
 *         description: Enrollment created successfully
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Enrollment'
 *       400:
 *         description: Validation error
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       404:
 *         description: Course not found
 *       500:
 *         description: Server error
 */
entrollmentRouter.post('/', entrollmentsController.createEntrollment.bind(entrollmentsController));

/**
 * @swagger
 * /api/enrollments:
 *   get:
 *     summary: Get all enrollments
 *     tags: [Enrollments]
 *     parameters:
 *       - in: query
 *         name: status
 *         schema:
 *           type: string
 *           enum: [active, completed, cancelled]
 *         description: Filter by enrollment status
 *       - in: query
 *         name: course_id
 *         schema:
 *           type: string
 *         description: Filter by course ID
 *     responses:
 *       200:
 *         description: List of enrollments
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
 *                     $ref: '#/components/schemas/Enrollment'
 *       500:
 *         description: Server error
 */
entrollmentRouter.get('/', entrollmentsController.getAllEntrollments.bind(entrollmentsController));

/**
 * @swagger
 * /api/enrollments/{id}:
 *   get:
 *     summary: Get enrollment by ID
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Enrollment ID
 *         example: "enroll_123456"
 *     responses:
 *       200:
 *         description: Enrollment found
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 statusCode:
 *                   type: integer
 *                   example: 200
 *                 data:
 *                   $ref: '#/components/schemas/Enrollment'
 *       404:
 *         description: Enrollment not found
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Error'
 *       500:
 *         description: Server error
 */
entrollmentRouter.get('/:id', entrollmentsController.getEntrollmentById.bind(entrollmentsController));

/**
 * @swagger
 * /api/enrollments/{id}:
 *   put:
 *     summary: Update enrollment
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Enrollment ID
 *         example: "enroll_123456"
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               completion_percentage:
 *                 type: number
 *                 minimum: 0
 *                 maximum: 100
 *                 example: 75
 *               certificate_issued:
 *                 type: boolean
 *                 example: false
 *               status:
 *                 type: string
 *                 enum: [active, completed, cancelled]
 *                 example: "active"
 *     responses:
 *       200:
 *         description: Enrollment updated successfully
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
 *                   example: "Enrollment updated successfully"
 *                 data:
 *                   $ref: '#/components/schemas/Enrollment'
 *       400:
 *         description: Validation error
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
entrollmentRouter.put('/:id', entrollmentsController.updateEntrollment.bind(entrollmentsController));

/**
 * @swagger
 * /api/enrollments/{id}:
 *   delete:
 *     summary: Delete enrollment
 *     tags: [Enrollments]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Enrollment ID
 *         example: "enroll_123456"
 *     responses:
 *       200:
 *         description: Enrollment deleted successfully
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
 *                   example: "Enrollment deleted successfully"
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
entrollmentRouter.delete('/:id', entrollmentsController.deleteEntrollment.bind(entrollmentsController));

/**
 * @swagger
 * /api/enrollments/{id}/certificate:
 *   get:
 *     summary: Get enrollment certificate
 *     tags: [Enrollments]
 *     description: Generate or retrieve certificate for completed enrollment
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Enrollment ID
 *         example: "enroll_123456"
 *     responses:
 *       200:
 *         description: Certificate retrieved successfully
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
 *                   example: "Certificate generated successfully"
 *                 data:
 *                   type: object
 *                   properties:
 *                     certificate_url:
 *                       type: string
 *                       example: "/certificates/enroll_123456.pdf"
 *                     issued_date:
 *                       type: string
 *                       format: date-time
 *       400:
 *         description: Enrollment not completed yet
 *       404:
 *         description: Enrollment not found
 *       500:
 *         description: Server error
 */
entrollmentRouter.get('/:id/certificate', entrollmentsController.entrollmentSerfiticate.bind(entrollmentsController));

export { entrollmentRouter }
import { Router } from 'express'
import { courseRouter } from './courses/courses.routes.js';
import { entrollmentRouter } from './enrollments/enrollments.routes.js';
import { instructorRouter } from './instructors/instructors.routes.js';

const modulesRouter = Router();

modulesRouter.use('/courses', courseRouter);
modulesRouter.use('/enrollments', entrollmentRouter);
modulesRouter.use('/instructors', instructorRouter);


export { modulesRouter }
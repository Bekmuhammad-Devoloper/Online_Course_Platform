import { courseService } from "./courses.service.js";


class CourseController {
    #courseService;
    constructor() {
        this.#courseService = courseService
    }
    async createCourse(req, res, next) {
        try {
            const result = await this.#courseService.createCourse(req.body, req.files)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async getAllCourses(req, res, next) {
        try {
            const result = await this.#courseService.gatAllCourses()
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async getCourseById(req, res, next) {
        try {
            const result = await this.#courseService.getCourseById(req.params.id)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async updateCourse(req, res, next) {
        try {
            const result = await this.#courseService.updateCourse(req.params.id, req.body, req.files)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async coursePublish(req, res, next) {
        try {
            const status = req.body.status;
            const result = await this.#courseService.coursePublish(req.params.id, status)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async deleteCourse(req, res, next) {
        try {
            const result = await this.#courseService.deleteCourse(req.params.id)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
    async getCoursesByInstructor(req, res, next) {
        try {
            const result = await this.#courseService.getCourseByInstructorId(req.params.instructor_id)
            res.status(result.statusCode).json(result)
        } catch (error) {
            next(error)
        }
    }
}

const courseController = new CourseController()
export { courseController }
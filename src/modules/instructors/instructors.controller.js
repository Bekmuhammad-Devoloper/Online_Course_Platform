import { instructorService } from "./instructors.service.js";



class InstructorController {
    #instructorService;
    constructor() {
        this.#instructorService = instructorService;
    }
    async createInstructor(req, res, next) {
        try {
            const result = await this.#instructorService.createInstructor(req.body, req.files);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async getAllInstructors(req, res, next) {
        try {
            const result = await this.#instructorService.getAllInstructors();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async getInstructorById(req, res, next) {
        try {
            const result = await this.#instructorService.getInstructorById(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async updateInstructor(req, res, next) {
        try {
            const result = await this.#instructorService.updateInstructor(req.params.id, req.body, req.files);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async deleteInstructor(req, res, next) {
        try {
            const result = await this.#instructorService.deleteInstructor(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async getInstructorCourses(req, res, next) {
        try {
            const result = await this.#instructorService.getInstructorCourses(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const instructorController = new InstructorController();
export { instructorController };
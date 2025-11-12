import { entrollmentsService } from "./enrollments.service.js";

class EntrollmentsController {
    #entrollmentsService;
    constructor() {
        this.#entrollmentsService = entrollmentsService;
    }
    async createEntrollment(req, res, next) {
        try {
            const result = await this.#entrollmentsService.createEntrollment(req.body);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async getAllEntrollments(req, res, next) {
        try {
            const result = await this.#entrollmentsService.getAllEntrollment();
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async getEntrollmentById(req, res, next) {
        try {
            const result = await this.#entrollmentsService.getEntrollmentById(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async updateEntrollment(req, res, next) {
        try {
            const result = await this.#entrollmentsService.updateEntrollment(req.params.id, req.body, req.files);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async deleteEntrollment(req, res, next) {
        try {
            const result = await this.#entrollmentsService.deleteEntrollment(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
    async entrollmentSerfiticate(req, res, next) {
        try {
            const result = await this.#entrollmentsService.entrollmentSerfiticate(req.params.id);
            res.status(result.statusCode).json(result);
        } catch (error) {
            next(error);
        }
    }
}

const entrollmentsController = new EntrollmentsController();
export { entrollmentsController };
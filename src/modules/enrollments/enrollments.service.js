import path from 'path'
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { CustomError } from "../../lib/customError.js";
import { ResData } from "../../lib/resData.js";
import { Repository } from "../../lib/repository.js";
import { resolve } from "path";
import { createEnrollmentDto } from './dto/create-enrollment.dto.js';
import { updateEnrollmentDto } from './dto/update-enrollment.dto.js';
import { EnrollmentEntity } from './enrollments.entity.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

class EntrollmentsService {
    #repository;
    constructor() {
        this.#repository = new Repository(resolve('database', 'enrollments.json'))
    }
    async createEntrollment(data, files) {
        const { error, value } = createEnrollmentDto.validate(data);
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`);
        }

        let paymentReceiptName = null;

        // Handle payment receipt file
        if (files && files.payment_receipt) {
            const receiptMimetype = files.payment_receipt.mimetype.split('/');
            if (receiptMimetype[0] === 'application') {
                paymentReceiptName = `${value.student_name.replace(/\s+/g, '_')}_receipt_${new Date().toISOString().split('T')[0]}.${receiptMimetype[1]}`;
                const receiptPath = path.join(__dirname, '../../../database/upload/payment-receipts', paymentReceiptName);
                await files.payment_receipt.mv(receiptPath);
            }
        }

        const newEntrollment = new EnrollmentEntity(value.course_id, value.student_name, value.student_email, value.student_phone, paymentReceiptName, value.payment_method, value.amount_paid);
        await this.#repository.writeNewData(newEntrollment);
        const response = new ResData(201, "Enrollment created successfully", newEntrollment);
        return response;
    }
    async getAllEntrollment() {
        const entrollments = await this.#repository.read()
        const response = new ResData(200, 'All entrollment fetched successfully', entrollments)
        return response;
    }
    async getEntrollmentById(id) {
        const entrollments = await this.#repository.read()
        const entrollment = entrollments.find((e) => e.id === id)
        if (!entrollment) {
            throw new CustomError(404, 'Entrollment not found!')
        }
        const response = new ResData(200, 'Entrollment fetched successfully', entrollment)
        return response;
    }
    async updateEntrollment(id, data, files) {
        const entrollments = await this.#repository.read()
        const entrollmentIndex = entrollments.findIndex((e) => e.id === id)
        if (entrollmentIndex === -1) {
            throw new CustomError(404, 'Entrollment not found!')
        }
        const { error, value } = updateEnrollmentDto.validate(data)
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`);
        }

        const entrollment = entrollments[entrollmentIndex];
        let paymentReceiptName = entrollment.paymentReceiptName;

        // Handle payment receipt update
        if (files && files.payment_receipt) {
            const receiptMimetype = files.payment_receipt.mimetype.split('/');
            if (receiptMimetype[0] === 'application') {
                paymentReceiptName = `${value.student_name.replace(/\s+/g, '_')}_receipt_${new Date().toISOString().split('T')[0]}.${receiptMimetype[1]}`;
                const receiptPath = path.join(__dirname, '../../../database/upload/payment-receipts', paymentReceiptName);
                await files.payment_receipt.mv(receiptPath);
            }
        }

        const updatedEntrollment = {
            ...entrollment,
            ...value,
            paymentReceiptName,
            updatedAt: new Date().toISOString()
        };
        entrollments[entrollmentIndex] = updatedEntrollment;
        await this.#repository.write(entrollments);
        const response = new ResData(200, "Entrollment updated successfully", updatedEntrollment);
        return response;
    }
    async deleteEntrollment(id) {
        const entrollments = await this.#repository.read()
        const entrollmentIndex = entrollments.findIndex((e) => e.id === id)
        if (entrollmentIndex === -1) {
            throw new CustomError(404, 'Entrollment not found!')
        }
        entrollments.splice(entrollmentIndex, 1)
        await this.#repository.write(entrollments)
        const response = new ResData(200, 'Entrollment deleted successfully', null)
        return response;
    }
    async entrollmentSerfiticate(id) {
        const entrollments = await this.#repository.read()
        const entrollment = entrollments.find((e) => e.id === id)
        if (!entrollment) {
            throw new CustomError(404, 'Entrollment not found!')
        }
        if (!entrollment.certificate_issued) {
            throw new CustomError(400, 'Certificate not issued yet!')
        }
        const response = new ResData(200, 'Entrollment certificate fetched successfully', entrollment)
        return response;
    }
}

const entrollmentsService = new EntrollmentsService()
export { entrollmentsService }
import path from 'path'
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { CustomError } from "../../lib/customError.js";
import { ResData } from "../../lib/resData.js";
import { Repository } from "../../lib/repository.js";
import { resolve } from "path";
import { createInstructorDto } from './dto/create-instructor.dto.js';
import { InstructorEntity } from './instructors.entity.js';


const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


class InstructorService {
    #repository;
    constructor() {
        this.#repository = new Repository(resolve('database', 'instructors.json'))
    }
    async createInstructor(data, files) {
        const { error, value } = createInstructorDto.validate(data);
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`);
        }

        let profilePictureName = null;
        let resumeName = null;
        let certificateName = null;

        if (files && files.photo) {
            const photoMimetype = files.photo.mimetype.split('/');
            if (photoMimetype[0] === 'image') {
                profilePictureName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_photo.${photoMimetype[1]}`;
                const photoPath = path.join(__dirname, '../../../database/upload/instructor-photos', profilePictureName);
                await files.photo.mv(photoPath);
            }
        }

        if (files && files.resume) {
            const resumeMimetype = files.resume.mimetype.split('/');
            if (resumeMimetype[0] === 'application') {
                resumeName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_Resume.${resumeMimetype[1]}`;
                const resumePath = path.join(__dirname, '../../../database/upload/instructor-resumes', resumeName);
                await files.resume.mv(resumePath);
            }
        }

        if (files && files.certificates) {
            const certMimetype = files.certificates.mimetype.split('/');
            if (certMimetype[0] === 'application') {
                certificateName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_Certificate.${certMimetype[1]}`;
                const certPath = path.join(__dirname, '../../../database/upload/instructor-certificates', certificateName);
                await files.certificates.mv(certPath);
            }
        }

        const newInstructor = new InstructorEntity(value.fullname, value.email, value.phone, value.expertise, profilePictureName, resumeName, certificateName, value.bio);
        await this.#repository.writeNewData(newInstructor);
        const response = new ResData(201, "Instructor created successfully", newInstructor);
        return response;
    }
    async getAllInstructors() {
        const instructors = await this.#repository.read()
        const response = new ResData(200, "All instructors fetched successfully", instructors)
        return response;
    }
    async getInstructorById(id) {
        const instructors = await this.#repository.read()
        const instructor = instructors.find((i) => i.id === id)
        if (!instructor) {
            throw new CustomError(404, 'Instructor not found!')
        }
        const response = new ResData(200, "Instructor fetched successfully", instructor)
        return response;
    }
    async updateInstructor(id, data, files) {
        const instructors = await this.#repository.read()
        const instructorIndex = instructors.findIndex((i) => i.id === id)
        if (instructorIndex === -1) {
            throw new CustomError(404, 'Instructor not found!')
        }
        const { error, value } = createInstructorDto.validate(data)
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`);
        }

        const instructor = instructors[instructorIndex];
        let profilePictureName = instructor.profilePictureName;
        let resumeName = instructor.resumeName;
        let certificateName = instructor.certificateName;

        if (files && files.photo) {
            const photoMimetype = files.photo.mimetype.split('/');
            if (photoMimetype[0] === 'image') {
                profilePictureName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_photo.${photoMimetype[1]}`;
                const photoPath = path.join(__dirname, '../../../database/upload/instructor-photos', profilePictureName);
                await files.photo.mv(photoPath);
            }
        }

        if (files && files.resume) {
            const resumeMimetype = files.resume.mimetype.split('/');
            if (resumeMimetype[0] === 'application') {
                resumeName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_Resume.${resumeMimetype[1]}`;
                const resumePath = path.join(__dirname, '../../../database/upload/instructor-resumes', resumeName);
                await files.resume.mv(resumePath);
            }
        }

        if (files && files.certificates) {
            const certMimetype = files.certificates.mimetype.split('/');
            if (certMimetype[0] === 'application') {
                certificateName = `Instructor_${value.fullname.replace(/\s+/g, '_')}_Certificate.${certMimetype[1]}`;
                const certPath = path.join(__dirname, '../../../database/upload/instructor-certificates', certificateName);
                await files.certificates.mv(certPath);
            }
        }

        const updatedInstructor = {
            ...instructor,
            ...value,
            profilePictureName,
            resumeName,
            certificateName,
            updatedAt: new Date().toISOString()
        }
        instructors[instructorIndex] = updatedInstructor
        await this.#repository.write(instructors)
        const response = new ResData(200, "Instructor updated successfully", updatedInstructor)
        return response;
    }
    async deleteInstructor(id) {
        const instructors = await this.#repository.read()
        const instructorIndex = instructors.findIndex((i) => i.id === id)
        if (instructorIndex === -1) {
            throw new CustomError(404, 'Instructor not found!')
        }
        const deletedInstructor = instructors[instructorIndex]
        instructors.splice(instructorIndex, 1)
        await this.#repository.write(instructors)
        const response = new ResData(200, 'Instructor deleted successfully', deletedInstructor)
        return response;
    }
    async getInstructorCourses(instructor_id) {
        const coursesRepository = new Repository(resolve('database', 'courses.json'))
        const courses = await coursesRepository.read()
        const instructorCourses = courses.filter((course) => course.instructor_id === instructor_id)
        const response = new ResData(200, 'Instructor courses fetched successfully', instructorCourses)
        return response;
    }
}

const instructorService = new InstructorService()
export { instructorService }
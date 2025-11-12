import path from 'path'
import { fileURLToPath } from 'url';
import { dirname } from 'path';
import { CustomError } from "../../lib/customError.js";
import { ResData } from "../../lib/resData.js";
import { Repository } from "../../lib/repository.js";
import { resolve } from "path";
import { createCourseDto } from './dto/create-course.dto.js';
import { v4 } from 'uuid'
import { CourseEntity } from './courses.entity.js';
import { updateCourseDto } from './dto/update-course.dto.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);


class CourseService {
    #repository;
    constructor() {
        this.#repository = new Repository(resolve('database', 'courses.json'))
    }
    async createCourse(data, files) {
        const { error, value } = createCourseDto.validate(data);
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`);
        }

        let thumbnailName = null;
        let videoName = null;
        let syllabusName = null;

        // Handle thumbnail (image)
        if (files && files.thumbnail) {
            const thumbMimetype = files.thumbnail.mimetype.split('/');
            if (thumbMimetype[0] === 'image') {
                thumbnailName = `${v4()}.${thumbMimetype[1]}`;
                const thumbPath = path.join(__dirname, '../../../database/upload/course-thumbnails', thumbnailName);
                await files.thumbnail.mv(thumbPath);
            }
        }

        // Handle promo video
        if (files && files.promo_video) {
            const videoMimetype = files.promo_video.mimetype.split('/');
            if (videoMimetype[0] === 'video') {
                videoName = `${v4()}.${videoMimetype[1]}`;
                const videoPath = path.join(__dirname, '../../../database/upload/promo-videos', videoName);
                await files.promo_video.mv(videoPath);
            }
        }

        // Handle syllabus PDF
        if (files && files.syllabus) {
            const syllabusMimetype = files.syllabus.mimetype.split('/');
            if (syllabusMimetype[0] === 'application') {
                syllabusName = `${v4()}.${syllabusMimetype[1]}`;
                const syllabusPath = path.join(__dirname, '../../../database/upload/syllabus-pdfs', syllabusName);
                await files.syllabus.mv(syllabusPath);
            }
        }

        const newCourse = new CourseEntity(value.title, value.description, value.instructor_id, value.price, value.duration, value.level, thumbnailName, videoName, syllabusName, value.category, value.language, value.status);
        await this.#repository.writeNewData(newCourse);
        const response = new ResData(201, "Course created successfully", newCourse);
        return response;
    }
    async gatAllCourses() {
        const courses = await this.#repository.read()
        const response = new ResData(200, "All courses fetched successfully", courses)
        return response;
    }
    async getCourseById(id) {
        const courses = await this.#repository.read()
        const course = courses.find((c) => c.id === id)
        if (!course) {
            throw new CustomError(404, "Course not found")
        }
        const response = new ResData(200, "Course fetched successfully", course)
        return response;
    }
    async updateCourse(id, data, files) {
        const courses = await this.#repository.read()
        const courseIndex = courses.findIndex((c) => c.id === id)
        if (courseIndex === -1) {
            throw new CustomError(404, "Course not found")
        }
        const { error, value } = updateCourseDto.validate(data)
        if (error) {
            throw new CustomError(400, `Validation Error: ${error.message}`)
        }

        const course = courses[courseIndex];
        let thumbnailName = course.thumbnailName;
        let videoName = course.videoName;
        let syllabusName = course.syllabusName;

        // Handle thumbnail update
        if (files && files.thumbnail) {
            const thumbMimetype = files.thumbnail.mimetype.split('/');
            if (thumbMimetype[0] === 'image') {
                thumbnailName = `${v4()}.${thumbMimetype[1]}`;
                const thumbPath = path.join(__dirname, '../../../database/upload/course-thumbnails', thumbnailName);
                await files.thumbnail.mv(thumbPath);
            }
        }

        // Handle promo video update
        if (files && files.promo_video) {
            const videoMimetype = files.promo_video.mimetype.split('/');
            if (videoMimetype[0] === 'video') {
                videoName = `${v4()}.${videoMimetype[1]}`;
                const videoPath = path.join(__dirname, '../../../database/upload/promo-videos', videoName);
                await files.promo_video.mv(videoPath);
            }
        }

        // Handle syllabus update
        if (files && files.syllabus) {
            const syllabusMimetype = files.syllabus.mimetype.split('/');
            if (syllabusMimetype[0] === 'application') {
                syllabusName = `${v4()}.${syllabusMimetype[1]}`;
                const syllabusPath = path.join(__dirname, '../../../database/upload/syllabus-pdfs', syllabusName);
                await files.syllabus.mv(syllabusPath);
            }
        }

        const updatedCourse = {
            ...course,
            ...value,
            thumbnailName,
            videoName,
            syllabusName,
            updatedAt: new Date().toISOString()
        }
        courses[courseIndex] = updatedCourse
        await this.#repository.write(courses)
        const response = new ResData(200, "Course updated successfully", updatedCourse)
        return response;
    }
    async coursePublish(id, status) {
        const courses = await this.#repository.read()
        const courseIndex = courses.findIndex((c) => c.id === id)
        if (courseIndex === -1) {
            throw new CustomError(404, "Course not found")
        }
        const course = courses[courseIndex]
        course.status = status
        course.updatedAt = new Date().toISOString()
        courses[courseIndex] = course
        await this.#repository.write(courses)
        const response = new ResData(200, `Course ${status} successfully`, course)
        return response;
    }
    async deleteCourse(id) {
        const courses = await this.#repository.read()
        const courseIndex = courses.findIndex((c) => c.id === id)
        if (courseIndex === -1) {
            throw new CustomError(404, "Course not found")
        }
        const deletedCourse = courses[courseIndex]
        courses.splice(courseIndex, 1)
        await this.#repository.write(courses)
        const response = new ResData(200, "Course deleted successfully", deletedCourse)
        return response;
    }
    async getCourseByInstructorId(instructor_id) {
        const courses = await this.#repository.read()
        const instructorCourses = courses.filter((c) => c.instructor_id === instructor_id)
        const response = new ResData(200, "Courses fetched successfully", instructorCourses)
        return response;
    }
}

const courseService = new CourseService()
export { courseService }
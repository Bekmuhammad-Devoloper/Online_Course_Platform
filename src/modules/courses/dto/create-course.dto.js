import joi from 'joi'

const createCourseDto = joi.object({
    title: joi.string().min(5).max(200).required(),
    description: joi.string().min(20).max(2000).required(),
    instructor_id: joi.string().required(),
    price: joi.number().min(0).max(10000).required(),
    duration: joi.string().required(),
    level: joi.string().valid('Beginner', 'Intermediate', 'Advanced').required(),
    category: joi.string().min(3).max(100).required(),
    language: joi.string().min(2).max(50).required(),
    status: joi.string().valid('draft', 'published', 'archived').default('draft')
}).unknown(true) // Allow extra fields like thumbnail, promo_video, syllabus

export { createCourseDto }
import joi from 'joi'

const updateCourseDto = joi.object({
    title: joi.string().min(5).max(200).optional(),
    description: joi.string().min(20).max(2000).optional(),
    instructor_id: joi.string().optional(),
    price: joi.number().min(0).max(10000).optional(),
    duration: joi.string().optional(),
    level: joi.string().valid('Beginner', 'Intermediate', 'Advanced').optional(),
    category: joi.string().min(3).max(100).optional(),
    language: joi.string().min(2).max(50).optional(),
    status: joi.string().valid('draft', 'published', 'archived').optional()
})

export { updateCourseDto }
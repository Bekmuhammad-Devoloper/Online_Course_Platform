import joi from 'joi'

const updateInstructorDto = joi.object({
    fullname: joi.string().min(3).max(100).optional(),
    bio: joi.string().min(20).max(1000).optional(),
    email: joi.string().email().optional(),
    phone: joi.string().min(9).max(20).optional(),
    expertise: joi.array().items(joi.string()).min(1).optional(),
    status: joi.string().valid('active', 'inactive').optional()
})

export { updateInstructorDto }
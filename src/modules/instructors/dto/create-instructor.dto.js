import joi from 'joi'

const createInstructorDto = joi.object({
    fullname: joi.string().min(3).max(100).required(),
    bio: joi.string().min(5).max(1000).allow(''),
    email: joi.string().email().required(),
    phone: joi.string().min(9).max(20).required(),
    expertise: joi.string().allow(''),
    status: joi.string().valid('active', 'inactive').default('active')
}).unknown(true)  // Allow extra fields like resume, certificates, photo

export { createInstructorDto }
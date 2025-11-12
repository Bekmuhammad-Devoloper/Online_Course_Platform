import joi from 'joi'

const createEnrollmentDto = joi.object({
    course_id: joi.string().required(),
    student_name: joi.string().min(3).max(100).required(),
    student_email: joi.string().email().required(),
    student_phone: joi.string().min(9).max(20).required(),
    payment_method: joi.string().valid('card', 'cash', 'transfer').required(),
    amount_paid: joi.number().min(0).required()
}).unknown(true) // Allow extra fields like payment_receipt

export { createEnrollmentDto }
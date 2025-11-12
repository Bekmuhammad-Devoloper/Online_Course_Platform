import joi from 'joi'

const updateEnrollmentDto = joi.object({
    completion_percentage: joi.number().min(0).max(100).optional(),
    certificate_issued: joi.boolean().optional(),
    status: joi.string().valid('active', 'completed', 'cancelled').optional()
}).unknown(true) // Allow extra fields like payment_receipt

export { updateEnrollmentDto }
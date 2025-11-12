import { generateID } from '../../lib/generateID.js'

class EnrollmentEntity {
    constructor(course_id, student_name, student_email, student_phone, payment_receipt, payment_method, amount_paid) {
        this.id = generateID()
        this.course_id = course_id
        this.student_name = student_name
        this.student_email = student_email
        this.student_phone = student_phone
        this.payment_receipt = payment_receipt || null
        this.payment_method = payment_method
        this.amount_paid = amount_paid
        this.enrollment_date = new Date().toISOString().split('T')[0]
        this.completion_percentage = 0
        this.certificate_issued = false
        this.status = 'active'
        this.createdAt = new Date().toISOString()
        this.updatedAt = new Date().toISOString()
    }
}

export { EnrollmentEntity }
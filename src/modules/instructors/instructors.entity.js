import { generateID } from '../../lib/generateID.js'

class InstructorEntity {
    constructor(fullname, bio, email, phone, photo, expertise, resume, certificates, status) {
        this.id = generateID()
        this.fullname = fullname
        this.bio = bio
        this.email = email
        this.phone = phone
        this.photo = photo || null
        this.expertise = expertise || []
        this.resume = resume || null
        this.certificates = certificates || []
        this.total_students = 0
        this.total_courses = 0
        this.rating = 0
        this.status = status || 'active'
        this.createdAt = new Date().toISOString()
        this.updatedAt = new Date().toISOString()
    }
}

export { InstructorEntity }
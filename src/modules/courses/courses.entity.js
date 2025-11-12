import { generateID } from '../../lib/generateID.js'

class CourseEntity {
    constructor(title, description, instructor_id, price, duration, level, thumbnail, promo_video, syllabus, category, language, status) {
        this.id = generateID()
        this.title = title
        this.description = description
        this.instructor_id = instructor_id
        this.price = price
        this.duration = duration
        this.level = level
        this.thumbnail = thumbnail || null
        this.promo_video = promo_video || null
        this.syllabus = syllabus || null
        this.category = category
        this.language = language
        this.enrolled_count = 0
        this.rating = 0
        this.status = status || 'draft'
        this.createdAt = new Date().toISOString()
        this.updatedAt = new Date().toISOString()
    }
}

export { CourseEntity }
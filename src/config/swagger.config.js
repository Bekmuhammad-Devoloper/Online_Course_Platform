import swaggerJsdoc from 'swagger-jsdoc'
import swaggerUi from 'swagger-ui-express'
import { config } from '../config/index.js'; // config o'zgaruvchisini import qilishni qo'shdim

// Agar config.PORT o'zgaruvchisi mavjud bo'lsa, undan foydalaniladi
const PORT = config.PORT || 3000;

const options = {
    definition: {
        openapi: '3.0.0',
        info: {
            title: 'Course Management API Documentation',
            version: '1.0.0',
            description: 'API for managing courses, instructors, and enrollments with comprehensive documentation',
            contact: {
                name: 'API Support',
                email: 'support@coursemanagement.com'
            }
        },
        servers: [
            {
                // To'g'rilangan: /api bazaviy yo'lini (base path) qo'shdik
                url: `http://localhost:${PORT}/api`,
                description: 'Development server with API base path',
            },
        ],
        components: {
            schemas: {
                Course: {
                    type: 'object',
                    required: ['title', 'description', 'instructor_id', 'price', 'duration', 'level', 'category', 'language'],
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Course ID',
                            example: 'course_123456'
                        },
                        title: {
                            type: 'string',
                            minLength: 5,
                            maxLength: 200,
                            description: 'Course title',
                            example: 'JavaScript for Beginners'
                        },
                        description: {
                            type: 'string',
                            minLength: 20,
                            maxLength: 2000,
                            description: 'Course description',
                            example: 'Learn JavaScript from scratch with hands-on projects'
                        },
                        instructor_id: {
                            type: 'string',
                            description: 'Instructor ID',
                            example: 'inst_123456'
                        },
                        price: {
                            type: 'number',
                            minimum: 0,
                            maximum: 10000,
                            description: 'Course price',
                            example: 99.99
                        },
                        duration: {
                            type: 'string',
                            description: 'Course duration',
                            example: '8 weeks'
                        },
                        level: {
                            type: 'string',
                            enum: ['Beginner', 'Intermediate', 'Advanced'],
                            description: 'Course difficulty level',
                            example: 'Beginner'
                        },
                        thumbnail: {
                            type: 'string',
                            nullable: true,
                            description: 'Thumbnail file path',
                            example: '/uploads/thumbnails/course_123.jpg'
                        },
                        promo_video: {
                            type: 'string',
                            nullable: true,
                            description: 'Promo video file path',
                            example: '/uploads/videos/promo_123.mp4'
                        },
                        syllabus: {
                            type: 'string',
                            nullable: true,
                            description: 'Syllabus file path',
                            example: '/uploads/syllabus/syllabus_123.pdf'
                        },
                        category: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 100,
                            description: 'Course category',
                            example: 'Programming'
                        },
                        language: {
                            type: 'string',
                            minLength: 2,
                            maxLength: 50,
                            description: 'Course language',
                            example: 'English'
                        },
                        enrolled_count: {
                            type: 'integer',
                            description: 'Number of enrolled students',
                            example: 150
                        },
                        rating: {
                            type: 'number',
                            description: 'Course rating',
                            example: 4.5
                        },
                        status: {
                            type: 'string',
                            enum: ['draft', 'published', 'archived'],
                            description: 'Course status',
                            example: 'published'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Creation timestamp'
                        },
                        updatedAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Last update timestamp'
                        }
                    }
                },
                Enrollment: {
                    type: 'object',
                    required: ['course_id', 'student_name', 'student_email', 'student_phone', 'payment_method', 'amount_paid'],
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Enrollment ID',
                            example: 'enroll_123456'
                        },
                        course_id: {
                            type: 'string',
                            description: 'Course ID',
                            example: 'course_123456'
                        },
                        student_name: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 100,
                            description: 'Student name',
                            example: 'John Doe'
                        },
                        student_email: {
                            type: 'string',
                            format: 'email',
                            description: 'Student email',
                            example: 'john.doe@example.com'
                        },
                        student_phone: {
                            type: 'string',
                            minLength: 9,
                            maxLength: 20,
                            description: 'Student phone',
                            example: '+998901234567'
                        },
                        payment_method: {
                            type: 'string',
                            enum: ['card', 'cash', 'transfer'],
                            description: 'Payment method',
                            example: 'card'
                        },
                        amount_paid: {
                            type: 'number',
                            minimum: 0,
                            description: 'Amount paid',
                            example: 99.99
                        },
                        completion_percentage: {
                            type: 'number',
                            minimum: 0,
                            maximum: 100,
                            description: 'Course completion percentage',
                            example: 75
                        },
                        certificate_issued: {
                            type: 'boolean',
                            description: 'Certificate issued status',
                            example: false
                        },
                        status: {
                            type: 'string',
                            enum: ['active', 'completed', 'cancelled'],
                            description: 'Enrollment status',
                            example: 'active'
                        },
                        enrolled_at: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Enrollment timestamp'
                        }
                    }
                },
                Instructor: {
                    type: 'object',
                    required: ['fullname', 'bio', 'email', 'phone', 'expertise'],
                    properties: {
                        id: {
                            type: 'string',
                            description: 'Instructor ID',
                            example: 'inst_123456'
                        },
                        fullname: {
                            type: 'string',
                            minLength: 3,
                            maxLength: 100,
                            description: 'Instructor full name',
                            example: 'Jane Smith'
                        },
                        bio: {
                            type: 'string',
                            minLength: 20,
                            maxLength: 1000,
                            description: 'Instructor biography',
                            example: 'Experienced software developer with 10+ years of teaching experience'
                        },
                        email: {
                            type: 'string',
                            format: 'email',
                            description: 'Instructor email',
                            example: 'jane.smith@example.com'
                        },
                        phone: {
                            type: 'string',
                            minLength: 9,
                            maxLength: 20,
                            description: 'Instructor phone',
                            example: '+998901234567'
                        },
                        photo: {
                            type: 'string',
                            nullable: true,
                            description: 'Profile photo path',
                            example: '/uploads/photos/inst_123.jpg'
                        },
                        expertise: {
                            type: 'array',
                            items: {
                                type: 'string'
                            },
                            minItems: 1,
                            description: 'Areas of expertise',
                            example: ['JavaScript', 'React', 'Node.js']
                        },
                        resume: {
                            type: 'string',
                            nullable: true,
                            description: 'Resume/CV file path',
                            example: '/uploads/resumes/inst_123_resume.pdf'
                        },
                        certificates: {
                            type: 'array',
                            items: {
                                type: 'string'
                            },
                            description: 'Certificate file paths',
                            example: ['/uploads/certificates/cert1.pdf', '/uploads/certificates/cert2.pdf']
                        },
                        total_students: {
                            type: 'integer',
                            description: 'Total number of students',
                            example: 250
                        },
                        total_courses: {
                            type: 'integer',
                            description: 'Total number of courses',
                            example: 5
                        },
                        rating: {
                            type: 'number',
                            description: 'Instructor rating',
                            example: 4.8
                        },
                        status: {
                            type: 'string',
                            enum: ['active', 'inactive'],
                            description: 'Instructor status',
                            example: 'active'
                        },
                        createdAt: {
                            type: 'string',
                            format: 'date-time',
                            description: 'Creation timestamp'
                        }
                    }
                },
                Error: {
                    type: 'object',
                    properties: {
                        statusCode: {
                            type: 'integer',
                            description: 'HTTP status code',
                            example: 400
                        },
                        message: {
                            type: 'string',
                            description: 'Error message',
                            example: 'Validation error'
                        }
                    }
                }
            }
        }
    },
    apis: ['./src/modules/**/*.routes.js']
}

const specs = swaggerJsdoc(options)

export { swaggerUi, specs }
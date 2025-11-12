import express from "express";
import cors from 'cors';
import fileUpload from 'express-fileupload'
import { configSchema } from "../src/config/schema/config.schema.js";
import { config } from "../src/config/index.js";
import { modulesRouter } from "../src/modules/modules.routes.js";
import { CustomError } from "../src/lib/customError.js";
import { errorHandler } from './lib/error.handler.js'
import { schemeValidator } from "../src/lib/schema.validator.js";
import { swaggerUi, specs } from '../src/config/swagger.config.js';

const app = express();
schemeValidator(configSchema, config);

const PORT = config.PORT || 3000;

app.use(cors());

app.use(express.json());
app.use(fileUpload());
app.use(express.urlencoded({ extended: true }));

const swaggerDocsUrl = `http://localhost:${PORT}/api-docs.json`;

function normalizeSpecs(originalSpecs) {
    const paths = originalSpecs.paths || {};
    return {
        ...originalSpecs,
        paths,
        servers: [{ url: `http://localhost:${PORT}` }] // NO trailing /api
    };
}

const uiSpecs = normalizeSpecs(specs);

app.get('/api-docs.json', (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.send(uiSpecs);
});

app.use('/api-docs', swaggerUi.serve, (req, res, next) => {
    swaggerUi.setup(uiSpecs, {
        explorer: true,
        urls: [{ url: swaggerDocsUrl, name: 'Main Specs' }],
        swaggerUrl: swaggerDocsUrl,
        tryItOutEnabled: true,
        customCss: '.swagger-ui .topbar { display: none }',
        customSiteTitle: "Course Management API Documentation",
    })(req, res, next);
});


app.use('/api', modulesRouter); 

app.get('/health', (req, res) => {
    res.json({
        message: 'Server is healthy',
        timestamp: new Date().toISOString(),
        documentation: '/api-docs'
    })
})

app.use((req, res, next) => {
    try {
        const method = req.method;
        const url = req.url;
        throw new CustomError(404, `this api doesnt exist method: ${method} url:${url}`);
    } catch (error) {
        next(error);
    }
});

app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`API Documentation available at http://localhost:${PORT}/api-docs`);
});
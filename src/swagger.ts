import swaggerJsdoc from "swagger-jsdoc";

export const swaggerOptions = {
  swaggerDefinition: {
    openapi: '3.0.0',
    info: {
      title: 'My API Documentation',
      version: '1.0.0',
      description: 'API documentation for my Node.js Express project',
    },
    servers: [
      {
        url: `http://localhost:8000`, 
      },
    ],
  },
  apis: ['./routes/*.ts', './index.ts', "./routes/*.js", "./index.js"], 
};

export const swaggerSpec = swaggerJsdoc(swaggerOptions);

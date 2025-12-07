import exp from "express";
import swaggerUi from "swagger-ui-express";
import AuthRoutes from "./routes/auth.ts"
import UserRoutes from "./routes/users.ts"
import mongoose from "mongoose";
import * as dotenv from "dotenv"
import YAML from "yamljs";
import cors from "cors"

dotenv.config({ quiet: true })

const app = exp()

app.use(cors())
// app.use(cors({
//     origin: true, // allowed origins
//     methods: ["GET", "POST", "PATCH", "DELETE"], // allowed methods
//     allowedHeaders: ["Content-Type", "Authorization"], // allowed headers
//     credentials: true // allow cookies/auth headers
// }));

app.use(exp.json())
app.use("/api/auth", AuthRoutes)
app.use("/api/user", UserRoutes)
const swaggerDocument = YAML.load("./swagger.yaml");
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));


const startApp = () => {
    const port = process.env.PORT || 8000
    const uri = process.env.MONGODB_URI || ""
    mongoose.connect(uri)
        .then(() => console.log("MongoDB Connected"))
        .catch(error => console.log(`Error ${error}`))
    app.listen(port, () => {
        console.log(`Server running on port: ${port}`)
    })
}

startApp()
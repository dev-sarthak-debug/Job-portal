require("dotenv").config()

const requiredEnvironmentVariables = [
    "MONGODB_URI",
    "ACCESS_TOKEN_SECRET",
    "REFRESH_TOKEN_SECRET",
    "FRONTEND_URL",
    "CLOUDINARY_CLOUD_NAME",
    "CLOUDINARY_API_KEY",
    "CLOUDINARY_API_SECRET"
];

for (const variableName of requiredEnvironmentVariables) {
    if (!process.env[variableName]) {
        throw new Error(`Missing required environment variable: ${variableName}`);
    }
}

const express= require("express")
const app= require("./app")
const connectDB= require("./config/db")

const PORT = process.env.PORT || 3000

connectDB();

app.listen(PORT,"0.0.0.0",()=>{
    console.log(`Server is running on port: ${PORT}`);
})


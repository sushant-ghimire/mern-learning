require("dotenv").config();

const DB_NAME = process.env.DB_NAME;
const DB_USERNAME = process.env.DB_USERNAME;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_PORT = process.env.DB_PORT;
const DB_HOST= process.env.DB_HOST;

module.exports = {DB_HOST,DB_NAME,DB_PASSWORD,DB_PORT,DB_USERNAME}
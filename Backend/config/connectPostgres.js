const {Sequelize} = require("sequelize");  
const authRouter = require("../route/user.route");
const { DB_NAME, DB_USERNAME, DB_PASSWORD, DB_HOST, DB_PORT } = require("./env");
 
 const postgres =  new Sequelize(DB_NAME,DB_USERNAME,DB_PASSWORD,{  //(date base name, username, password)
    host:DB_HOST,
    dialect: "postgres",  // database ko name
    port :DB_PORT,
    logging: false
 });

 const connectPostgres = async()=>{
    try {
        await postgres.authenticate();
        console.log("postgres connected")
        await postgres.sync();
        console.log("postgres Synced")
    } catch (error) {
        console.log(`postgres connected failed error ${error.message}`);
        
    }
 }

 module.exports= {connectPostgres,postgres}
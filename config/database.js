const { Sequelize } = require("sequelize");

const postgres = new Sequelize("newDatabase","postgres","postgres",{
    dialect:"postgres",
    port:5432,
    host:"localhost",
    logging:false
});

const connectDb =async ()=>{
    try {
        await postgres.authenticate()
        console.log(`Database connected`);
        postgres.sync({alter:true});

    } catch (error) {
        console.log(`Error connecting Database${error}`)
    }
}

module.exports = {connectDb,postgres};


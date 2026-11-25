const { BelongsTo } = require("sequelize");
const authmodel = require("./auth.schema");
const productModel = require("./productPostgress");


authmodel.hasMany(productModel,{
    as:"products",
    foreignKey:"createdBy"

});


productModel.belongsTo(authmodel,{
    as:"creator",
    foreignKey:"createdBy"
})
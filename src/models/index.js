const Product = require('./Product');
const Category = require('./Category');

Category.hasMany(Product, { foreignKey: 'CategoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'CategoryId', as: 'category' });

module.exports = { Product, Category };
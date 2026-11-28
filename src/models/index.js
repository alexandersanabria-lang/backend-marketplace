const Product = require('./Product');
const Category = require('./Category');
const Role = require('./Role');
const User = require('./User');

Category.hasMany(Product, { foreignKey: 'CategoryId', as: 'products' });
Product.belongsTo(Category, { foreignKey: 'CategoryId', as: 'category' });

Role.hasMany(User, { foreignKey: 'RoleId', as: 'users' });
User.belongsTo(Role, { foreignKey: 'RoleId', as: 'role' });

module.exports = { Product, Category, Role, User };
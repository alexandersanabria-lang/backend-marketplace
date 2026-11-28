const bcrypt = require('bcryptjs');
const { Role, User } = require('./models');

async function seed() {
  const roles = {};
  for (const nombre of ['CUSTOMER', 'ADMIN']) {
    const [role] = await Role.findOrCreate({ where: { nombre } });
    roles[nombre] = role;
  }

  const email = process.env.ADMIN_EMAIL || 'admin@marketplace.com';
  const password = process.env.ADMIN_PASSWORD || 'Admin123!';

  const existing = await User.findOne({ where: { email } });
  if (!existing) {
    await User.create({
      nombre: 'Administrador',
      email,
      password: await bcrypt.hash(password, 10),
      RoleId: roles.ADMIN.id
    });
    console.log(`Usuario ADMIN creado: ${email}`);
  }
}

module.exports = seed;
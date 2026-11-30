export async function seed(knex) {
  // Deletes ALL existing entries
  await knex('Users').del()
  await knex('Users').insert([
    {
      id: 1, 
      name: 'Administrador',
      email: 'admin@admin.com',
      password: process.env.ADMIN_PASSWORD,
    }

  ]);
};

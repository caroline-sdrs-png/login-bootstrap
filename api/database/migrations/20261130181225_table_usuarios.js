
export function up(knex) {
 return knex.schema.createTable('Users', function (table) {
    table.increments();
    table.string('name');
    table.string('password');
    table.string('email').unique();
    table.timestamps();
});
};

export function down(knex) {
 return knex.schema.dropTable('Users');

};

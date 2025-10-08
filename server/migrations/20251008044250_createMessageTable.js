export async function up(knex) {
    await knex.schema.createTable("messages", (table) => {
        table.uuid("id").primary().defaultTo(knex.raw("gen_random_uuid()"));
        table
            .bigInteger("ticket_id")
            .unsigned()
            .notNullable()
            .references("id")
            .inTable("tickets")
            .onDelete("CASCADE");
        table.boolean("is_chatbot_message").notNullable().defaultTo(false);
        table.text("text").notNullable();
        table.timestamp("created_at").defaultTo(knex.fn.now());
    });

}


export async function down(knex) {
    await knex.schema.dropTable("messages");
}


export  async function up(knex) {
    await knex.schema.createTable("tickets", (table) => {
        table.bigIncrements("id").primary(); 
        table.string("identification").notNullable();
        table
            .enu("status", ["QUEUED", "INITIALIZED", "DONE"], {
                useNative: true,
                enumName: "ticket_status_enum",

            })
            .notNullable()
            .defaultTo("QUEUED");
        table.string("origin_platform").notNullable();
        table.timestamp("created_at").defaultTo(knex.fn.now());
        table.json("extra_data").nullable();
        table.boolean("is_chatbot_replying").defaultTo(false);
    });
}


export async function down(knex) {
    await knex.schema.dropTable("tickets");
    await knex.raw(`DROP TYPE ticket_status_enum`)
}


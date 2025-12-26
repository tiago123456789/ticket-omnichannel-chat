/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.raw(`        
        CREATE UNLOGGED TABLE IF NOT EXISTS semantic_cache(
            id SERIAL PRIMARY KEY,
            query_embedding VECTOR(1536),
            cached_result TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
        )`);
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.raw(`DROP TABLE semantic_cache;`);
};

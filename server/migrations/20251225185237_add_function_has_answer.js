/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.up = function (knex) {
  return knex.raw(`
CREATE OR REPLACE FUNCTION has_answer(
    p_input_vector numeric[], -- Define the dimension of the input vector
    p_similarity_threshold FLOAT -- Define a threshold for similarity
) RETURNS BOOLEAN AS $$
DECLARE
    found_item_id INT; -- Variable to store the result of the query
    result_found BOOLEAN := FALSE; -- Boolean variable to track if a record was found
BEGIN
    SELECT id
    INTO found_item_id
    FROM documents
    WHERE embedding <=> p_input_vector::vector < p_similarity_threshold
    LIMIT 1;

    IF FOUND THEN
        result_found := TRUE;
    END IF;

    RETURN result_found;
END;
$$ LANGUAGE plpgsql;`);
};

/**
 * @param { import("knex").Knex } knex
 * @returns { Promise<void> }
 */
exports.down = function (knex) {
  return knex.raw(`
DROP FUNCTION IF EXISTS has_answer(numeric[], FLOAT);
`);
};

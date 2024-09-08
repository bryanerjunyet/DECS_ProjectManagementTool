/**
 * Dynamic insert query builder
 * - Builds basic insert queries
 * 
 * @param {string} tableName - Name of table to be inserted into
 * @param {Object} fieldData - Query fields to be inserted (JSON object)
 * @returns { query, values }:
 *  query - the constructed SQL query
 *  values - the values to be used for the query
 */
const insertQuery = (tableName, fieldData) => {
    // Removes undefined fields (Use null instead if you are attempting to insert NULL values)
    const fields = Object.keys(fieldData).filter(key => fieldData[key] !== undefined);

    // Adds the values to an array for the Pool query request
    const values = fields.map(key => fieldData[key]);

    // Builds the query
    const query = `INSERT INTO ${tableName} (${fields.join(', ')}) VALUES (${fields.map((_, i) => `$${i + 1}`).join(', ')})`;

    return { query, values };
};

/**
 * Dynamic search query builder
 * - Builds basic select queries with optional WHERE clauses to search for equivalent values
 * 
 * @param {string} tableName - Name of table to be inserted into
 * @param {Object} fieldData - Query fields to be searched (JSON object), if empty, no WHERE clause will be added
 * @returns { query, values }:
 *  query - the constructed SQL query
 *  values - the values to be used for the query
 */
const searchQuery = (tableName, fieldData) => {
    // Removes undefined fields (Use null instead if you are attempting to insert NULL values)
    const fields = Object.keys(fieldData).filter(key => fieldData[key] !== undefined);

    // Adds the values to an array for the Pool query request
    const values = fields.map(key => fieldData[key]);

    // Builds the WHERE clause
    const whereClause = fields.length === 0 ? "" : " WHERE " + fields.map((field, index) => `${field} = $${index + 1}`).join(' AND ');

    // Builds the query
    const query = `SELECT * FROM ${tableName}${whereClause}`;

    return { query, values };
};

module.exports = {
    insertQuery,
    searchQuery
};
/**
 * Dynamic insert query builder
 * 
 * @param {string} tableName - Name of table to be inserted into
 * @param {*} data - Query fields to be inserted (JSON object)
 * @returns { query, values }:
 *  query - the constructed SQL query
 *  values - the values to be used for the query
 */
const insertQuery = (tableName, data) => {
    const fields = Object.keys(data).filter(key => data[key] !== undefined);
    const values = fields.map(key => data[key]);

    const query = `INSERT INTO ${tableName} (${fields.join(', ')}) VALUES (${fields.map((_, i) => `$${i + 1}`).join(', ')})`;

    return { query, values };
};

module.exports = {
    insertQuery
};
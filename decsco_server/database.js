const Pool = require("pg").Pool;

const db_pool = new Pool({
    // Set these fields to match PostgreSQL account config
    user: "",
    password: "",
    host: "",
    port: 5432,
    database: "project_manager"
});

module.exports = db_pool;
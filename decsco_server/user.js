const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const { query, body, validationResult } = require('express-validator');
const { insertQuery, searchQuery, deleteQuery, updateQuery } = require("./query-builders");


const db_pool = require("./database"); 

module.exports = router;
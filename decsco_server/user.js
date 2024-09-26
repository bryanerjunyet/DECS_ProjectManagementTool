const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const { query, body, validationResult } = require('express-validator');
const { insertQuery, searchQuery, deleteQuery, updateQuery } = require("./query-builders");


const db_pool = require("./database"); 


/*
Adds a new user
*/
router.post('/users',
    // Body validation
    body('user_name').isString().withMessage('Username must be a string').notEmpty().withMessage('Username is required'),
    body('password').isString().withMessage('Password must be a string').notEmpty().withMessage('Password is required'),
    body('full_name').isString().withMessage('Full name must be a string').notEmpty().withMessage('Full name is required'),
    body('role_id').isInt().withMessage('Role ID must be an integer').notEmpty().withMessage('Role is required'),
    async(req, res) => {
        // Responds with validation error messages
        const errors = validationResult(req);
        if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
        }

        // Attempts to save new user to database
        try {
            // Assign body parameters to local variables
            const { 
                user_name,
                password,
                full_name,
                role_id
            } = req.body;
            
            const salt = crypto.randomBytes(16).toString('hex');

            const newUser = { 
                user_name,
                full_name,
                role_id: parseInt(role_id, 10),
                hashed_password: crypto.createHash('sha256').update(password + salt).digest('hex'),
                password_salt: salt
            };

            const { query, values } = insertQuery("SysUser", newUser);
            console.log(query)
            const response = await db_pool.query(query, values);
            res.status(201).json(response);
        } catch (err) {
            console.error(err.message);
            res.status(500).json(err.message);
        };
    }
);

module.exports = router;
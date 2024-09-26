const express = require('express');
const crypto = require('crypto');
const router = express.Router();
const { query, body, validationResult } = require('express-validator');
const { insertQuery, searchQuery, deleteQuery, updateQuery } = require("./query-builders");


const db_pool = require("./database"); 
const {generateUserToken, decodeUserToken} = require('./auth');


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
            const response = await db_pool.query(query, values);
            res.status(201).json(response);
        } catch (err) {
            console.error(err.message);
            res.status(500).json(err.message);
        };
    }
);

/*
    Retrieves the user's login token using login credentials
*/
router.post('/login',
    body('user_name').isString().withMessage('Username must be a string').notEmpty().withMessage('Username is required'),
    body('password').isString().withMessage('Password must be a string').notEmpty().withMessage('Password is required'),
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
            } = req.body;

            const loginUser = { 
                user_name,
                password
            };

            const {query, values} = searchQuery("SysUser", {user_name});
            const response = await db_pool.query(query, values);

            // Checks if user exists
            if (response.rows.length === 0) {
                return res.status(400).json({ error: 'User does not exist.' });
            }

            // Checks if password is correct
            const hashed_password = response.rows[0].hashed_password;
            const salt = response.rows[0].password_salt;
            if (hashed_password === crypto.createHash('sha256').update(loginUser.password + salt).digest('hex')) {
                res.status(200).json({user_token: generateUserToken(response.rows[0].user_id)});
            } else {
                res.status(401).json({ error: 'Password is invalid' });
            }
        } catch (err) {
            console.error(err.message);
            res.status(500).json(err.message);
        }
    }
);

module.exports = router;
const jwt = require('jsonwebtoken');
const key = "saltedpotato";

const generateUserToken = (user_id) => {
    // Sign the token
    const token = jwt.sign(
        {user_id}, 
        key, 
        {expiresIn: '10h'}
    );
    return token;
}

const decodeUserToken = (user_token) => {
    try {
        const data = jwt.verify(user_token, key);
        return data;
    } catch (err) {
        console.log("Failed to verify token.", err.message);
        return null;
    }
}

module.exports = {
    generateUserToken,
    decodeUserToken
};
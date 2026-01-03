import express from 'express';

const router = express.Router();

router.post('/login', (req, res) => {
    // Handle user login
    res.send('Login route');
});

router.post('/register', (req, res) => {
    // Handle user registration
    res.send('Register route');
});     

router.post('/logout', (req, res) => {
    // Handle user logout
    res.send('Logout route');
});





export default router;
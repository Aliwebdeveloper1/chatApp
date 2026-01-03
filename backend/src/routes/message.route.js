import express from 'express';

const router = express.Router();

router.get('/send', (req, res) => {
    // Handle user login
    res.send('Send message route');
});

export default router;
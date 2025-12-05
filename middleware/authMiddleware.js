// middleware/authMiddleware.js

function isLoggedIn(req, res, next) {
    const { email } = req.headers;

    // Simple check: agar request ke headers me email nahi hai,
    // hum maan rahe hain ki user "logged in" nahi hai
    if (!email) {
        return res.status(401).json({
            message: "You must be logged in to access this route!",
        });
    }

    // Agar email hai to aage jane do
    next();
}

module.exports = isLoggedIn;

// Stub authentication until the real JWT is implemented.
// Send "Authorization: Bearer admin" to act as an admin; any other token acts as a regular user.
// TODO: verify the real JWT with jsonwebtoken and read the user and role from it.
function authenticate(req, res, next) {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) {
        return res.status(401).json({ error: 'Missing or invalid token' });
    }
    const token = header.slice(7);
    req.user = { id: 1, role: token === 'admin' ? 'admin' : 'user' };
    next();
}

function requireAdmin(req, res, next) {
    authenticate(req, res, () => {
        if (req.user.role !== 'admin') {
            return res.status(403).json({ error: 'Admin only' });
        }
        next();
    });
}

module.exports = { authenticate, requireAdmin };

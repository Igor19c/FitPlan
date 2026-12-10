// TODO: verify the JWT with jsonwebtoken once login is implemented
module.exports = function authenticate(req, res, next) {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Missing or invalid token' });
  }
  next();
};
// Checks required fields before creating or updating a profile
function validateProfile(req, res, next) {
  const body = req.body || {};
  const requiredFields = ['name', 'email', 'title', 'bio'];

  for (const field of requiredFields) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      return res.status(400).json({ error: `Field "${field}" is required` });
    }
  }

  if (!body.email.includes('@')) {
    return res.status(400).json({ error: 'Email is not valid' });
  }

  next();
}

module.exports = validateProfile;

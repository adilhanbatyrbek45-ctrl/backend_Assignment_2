// Checks required fields before creating or updating a skill
function validateSkill(req, res, next) {
  const body = req.body || {};
  const requiredFields = ['name', 'level'];

  for (const field of requiredFields) {
    if (typeof body[field] !== 'string' || body[field].trim() === '') {
      return res.status(400).json({ error: `Field "${field}" is required` });
    }
  }

  next();
}

module.exports = validateSkill;

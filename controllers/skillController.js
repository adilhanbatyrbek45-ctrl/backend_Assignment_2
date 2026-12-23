const Skill = require('../models/skillModel');

function getAllSkills(req, res) {
  res.status(200).json(Skill.getAll());
}

function getSkillById(req, res) {
  const skill = Skill.getById(Number(req.params.id));
  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.status(200).json(skill);
}

function createSkill(req, res) {
  const skill = Skill.create(req.body);
  res.status(201).json(skill);
}

function updateSkill(req, res) {
  const skill = Skill.update(Number(req.params.id), req.body);
  if (!skill) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.status(200).json(skill);
}

function deleteSkill(req, res) {
  const deleted = Skill.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'Skill not found' });
  }
  res.status(200).json({ message: 'Skill deleted' });
}

module.exports = {
  getAllSkills,
  getSkillById,
  createSkill,
  updateSkill,
  deleteSkill
};

let skills = [
  { id: 1, name: 'JavaScript', level: 'Intermediate' }
];
let nextId = 2;

function getAll() {
  return skills;
}

function getById(id) {
  return skills.find((skill) => skill.id === id);
}

function create(data) {
  const skill = { id: nextId++, name: data.name, level: data.level };
  skills.push(skill);
  return skill;
}

function update(id, data) {
  const skill = getById(id);
  if (!skill) return null;

  skill.name = data.name;
  skill.level = data.level;
  return skill;
}

function remove(id) {
  const index = skills.findIndex((skill) => skill.id === id);
  if (index === -1) return false;

  skills.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };

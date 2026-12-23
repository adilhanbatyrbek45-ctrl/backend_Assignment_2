const Profile = require('../models/profileModel');

function getAllProfiles(req, res) {
  res.status(200).json(Profile.getAll());
}

function getProfileById(req, res) {
  const profile = Profile.getById(Number(req.params.id));
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
}

function createProfile(req, res) {
  const profile = Profile.create(req.body);
  res.status(201).json(profile);
}

function updateProfile(req, res) {
  const profile = Profile.update(Number(req.params.id), req.body);
  if (!profile) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json(profile);
}

function deleteProfile(req, res) {
  const deleted = Profile.remove(Number(req.params.id));
  if (!deleted) {
    return res.status(404).json({ error: 'Profile not found' });
  }
  res.status(200).json({ message: 'Profile deleted' });
}

module.exports = {
  getAllProfiles,
  getProfileById,
  createProfile,
  updateProfile,
  deleteProfile
};

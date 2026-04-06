const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

// Update profile
router.put('/profile', auth, upload.fields([{ name: 'resume' }, { name: 'profilePicture' }]), async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { bio, skills, experience, company, location } = req.body;
    user.profile.bio = bio || user.profile.bio;
    user.profile.skills = skills ? skills.split(',') : user.profile.skills;
    user.profile.experience = experience || user.profile.experience;
    user.profile.company = company || user.profile.company;
    user.profile.location = location || user.profile.location;

    if (req.files.resume) user.profile.resume = req.files.resume[0].path;
    if (req.files.profilePicture) user.profile.profilePicture = req.files.profilePicture[0].path;

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// AI recommendations (simple skill matching)
router.get('/recommendations/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user || user.role !== 'candidate') return res.status(404).json({ message: 'User not found' });

    const userSkills = user.profile.skills || [];
    const jobs = await Job.find();
    const recommendations = jobs.filter(job => 
      job.requirements.some(req => userSkills.includes(req))
    ).slice(0, 5); // top 5

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
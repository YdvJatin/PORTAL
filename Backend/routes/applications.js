const express = require('express');
const Application = require('../models/Application');
const Job = require('../models/Job');
const auth = require('../middleware/auth');

const router = express.Router();

// Apply for job (candidate only)
router.post('/', auth, async (req, res) => {
  if (req.user.role !== 'candidate') return res.status(403).json({ message: 'Access denied' });

  const { jobId } = req.body;
  try {
    const existingApplication = await Application.findOne({ job: jobId, candidate: req.user.id });
    if (existingApplication) return res.status(400).json({ message: 'Already applied' });

    const application = new Application({ job: jobId, candidate: req.user.id });
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applications for candidate
router.get('/candidate', auth, async (req, res) => {
  if (req.user.role !== 'candidate') return res.status(403).json({ message: 'Access denied' });

  try {
    const applications = await Application.find({ candidate: req.user.id }).populate('job');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get applications for job (employer only)
router.get('/job/:jobId', auth, async (req, res) => {
  if (req.user.role !== 'employer') return res.status(403).json({ message: 'Access denied' });

  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.employer.toString() !== req.user.id) return res.status(404).json({ message: 'Job not found' });

    const applications = await Application.find({ job: req.params.jobId }).populate('candidate', 'name email profile');
    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update application status (employer only)
router.put('/:id', auth, async (req, res) => {
  if (req.user.role !== 'employer') return res.status(403).json({ message: 'Access denied' });

  const { status } = req.body;
  try {
    const application = await Application.findById(req.params.id).populate('job');
    if (!application || application.job.employer.toString() !== req.user.id) return res.status(404).json({ message: 'Application not found' });

    application.status = status;
    await application.save();
    res.json(application);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
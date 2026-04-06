import express, { Request, Response } from 'express';
import Job from '../models/Job';
import auth from '../middleware/auth';

const router = express.Router();

// Get all jobs
router.get('/', async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find().populate('employer', 'name company');
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get job by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const job = await Job.findById(req.params.id).populate('employer', 'name company');
    if (!job) return res.status(404).json({ message: 'Job not found' });
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create job (employer only)
router.post('/', auth, async (req: Request, res: Response) => {
  if (req.user.role !== 'employer') return res.status(403).json({ message: 'Access denied' });

  const { title, description, company, location, salary, requirements } = req.body;
  try {
    const job = new Job({ title, description, company, location, salary, requirements, employer: req.user.id });
    await job.save();
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Update job (employer only)
router.put('/:id', auth, async (req: Request, res: Response) => {
  if (req.user.role !== 'employer') return res.status(403).json({ message: 'Access denied' });

  try {
    const job = await Job.findById(req.params.id);
    if (!job || job.employer.toString() !== req.user.id) return res.status(404).json({ message: 'Job not found' });

    const updatedJob = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedJob);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete job (employer only)
router.delete('/:id', auth, async (req: Request, res: Response) => {
  if (req.user.role !== 'employer') return res.status(403).json({ message: 'Access denied' });

  try {
    const job = await Job.findById(req.params.id);
    if (!job || job.employer.toString() !== req.user.id) return res.status(404).json({ message: 'Job not found' });

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get jobs by employer
router.get('/employer/:id', async (req: Request, res: Response) => {
  try {
    const jobs = await Job.find({ employer: req.params.id });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
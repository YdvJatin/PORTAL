import express, { Request, Response } from 'express';
import User from '../models/User';
import Job from '../models/Job';
import auth from '../middleware/auth';
import upload from '../middleware/upload';

const router = express.Router();

// Update profile
router.put('/profile', auth, upload.fields([{ name: 'resume' }, { name: 'profilePicture' }]), async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    const { bio, skills, experience, company, location } = req.body;
    user.profile.bio = bio || user.profile.bio;
    user.profile.skills = skills ? skills.split(',') : user.profile.skills;
    user.profile.experience = experience || user.profile.experience;
    user.profile.company = company || user.profile.company;
    user.profile.location = location || user.profile.location;

    if ((req.files as any)?.resume) user.profile.resume = (req.files as any).resume[0].path;
    if ((req.files as any)?.profilePicture) user.profile.profilePicture = (req.files as any).profilePicture[0].path;

    await user.save();
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// AI recommendations (simple skill matching)
router.get('/recommendations/:userId', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user || user.role !== 'candidate') return res.status(404).json({ message: 'User not found' });

    const userSkills = user.profile.skills || [];
    const jobs = await Job.find();
    const recommendations = jobs.filter(job =>
      job.requirements.some((req: string) => userSkills.includes(req))
    ).slice(0, 5); // top 5

    res.json(recommendations);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

export default router;
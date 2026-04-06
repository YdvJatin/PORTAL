"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Job_1 = __importDefault(require("../models/Job"));
const auth_1 = __importDefault(require("../middleware/auth"));
const router = express_1.default.Router();
router.get('/', async (req, res) => {
    try {
        const jobs = await Job_1.default.find().populate('employer', 'name company');
        res.json(jobs);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/:id', async (req, res) => {
    try {
        const job = await Job_1.default.findById(req.params.id).populate('employer', 'name company');
        if (!job)
            return res.status(404).json({ message: 'Job not found' });
        res.json(job);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.post('/', auth_1.default, async (req, res) => {
    if (req.user.role !== 'employer')
        return res.status(403).json({ message: 'Access denied' });
    const { title, description, company, location, salary, requirements } = req.body;
    try {
        const job = new Job_1.default({ title, description, company, location, salary, requirements, employer: req.user.id });
        await job.save();
        res.json(job);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.put('/:id', auth_1.default, async (req, res) => {
    if (req.user.role !== 'employer')
        return res.status(403).json({ message: 'Access denied' });
    try {
        const job = await Job_1.default.findById(req.params.id);
        if (!job || job.employer.toString() !== req.user.id)
            return res.status(404).json({ message: 'Job not found' });
        const updatedJob = await Job_1.default.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updatedJob);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.delete('/:id', auth_1.default, async (req, res) => {
    if (req.user.role !== 'employer')
        return res.status(403).json({ message: 'Access denied' });
    try {
        const job = await Job_1.default.findById(req.params.id);
        if (!job || job.employer.toString() !== req.user.id)
            return res.status(404).json({ message: 'Job not found' });
        await Job_1.default.findByIdAndDelete(req.params.id);
        res.json({ message: 'Job deleted' });
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/employer/:id', async (req, res) => {
    try {
        const jobs = await Job_1.default.find({ employer: req.params.id });
        res.json(jobs);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=jobs.js.map
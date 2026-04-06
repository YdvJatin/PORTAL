"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const Application_1 = __importDefault(require("../models/Application"));
const Job_1 = __importDefault(require("../models/Job"));
const auth_1 = __importDefault(require("../middleware/auth"));
const router = express_1.default.Router();
router.post('/', auth_1.default, async (req, res) => {
    if (req.user.role !== 'candidate')
        return res.status(403).json({ message: 'Access denied' });
    const { jobId } = req.body;
    try {
        const existingApplication = await Application_1.default.findOne({ job: jobId, candidate: req.user.id });
        if (existingApplication)
            return res.status(400).json({ message: 'Already applied' });
        const application = new Application_1.default({ job: jobId, candidate: req.user.id });
        await application.save();
        res.json(application);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/candidate', auth_1.default, async (req, res) => {
    if (req.user.role !== 'candidate')
        return res.status(403).json({ message: 'Access denied' });
    try {
        const applications = await Application_1.default.find({ candidate: req.user.id }).populate('job');
        res.json(applications);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.get('/job/:jobId', auth_1.default, async (req, res) => {
    if (req.user.role !== 'employer')
        return res.status(403).json({ message: 'Access denied' });
    try {
        const job = await Job_1.default.findById(req.params.jobId);
        if (!job || job.employer.toString() !== req.user.id)
            return res.status(404).json({ message: 'Job not found' });
        const applications = await Application_1.default.find({ job: req.params.jobId }).populate('candidate', 'name email profile');
        res.json(applications);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
router.put('/:id', auth_1.default, async (req, res) => {
    if (req.user.role !== 'employer')
        return res.status(403).json({ message: 'Access denied' });
    const { status } = req.body;
    try {
        const application = await Application_1.default.findById(req.params.id).populate('job');
        if (!application || application.job.employer.toString() !== req.user.id)
            return res.status(404).json({ message: 'Application not found' });
        application.status = status;
        await application.save();
        res.json(application);
    }
    catch (err) {
        res.status(500).json({ message: 'Server error' });
    }
});
exports.default = router;
//# sourceMappingURL=applications.js.map
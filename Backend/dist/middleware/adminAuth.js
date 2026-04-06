"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const logger_1 = __importDefault(require("../utils/logger"));
const adminAuth = (req, res, next) => {
    if (!req.user) {
        res.status(401).json({ message: 'Unauthorized' });
        return;
    }
    if (req.user.role !== 'admin') {
        logger_1.default.warn(`Unauthorized admin access attempt by user ${req.user.id}`);
        res.status(403).json({ message: 'Access denied. Admin only.' });
        return;
    }
    next();
};
exports.default = adminAuth;
//# sourceMappingURL=adminAuth.js.map
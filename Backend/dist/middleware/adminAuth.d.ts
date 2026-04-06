import { Request, Response, NextFunction } from 'express';
declare global {
    namespace Express {
        interface Request {
            user?: any;
        }
    }
}
declare const adminAuth: (req: Request, res: Response, next: NextFunction) => void;
export default adminAuth;
//# sourceMappingURL=adminAuth.d.ts.map
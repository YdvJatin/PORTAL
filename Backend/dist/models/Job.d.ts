import mongoose, { Document } from 'mongoose';
export interface IJob extends Document {
    title: string;
    description: string;
    company: string;
    location: string;
    salary?: string;
    requirements: string[];
    employer: mongoose.Types.ObjectId;
    createdAt: Date;
}
declare const _default: mongoose.Model<IJob, {}, {}, {}, mongoose.Document<unknown, {}, IJob> & IJob & {
    _id: mongoose.Types.ObjectId;
}, any>;
export default _default;
//# sourceMappingURL=Job.d.ts.map
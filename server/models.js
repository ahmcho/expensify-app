import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true }
}, { timestamps: true });

// amount is stored in cents; createdAt is milliseconds since the epoch
const expenseSchema = new mongoose.Schema({
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    description: { type: String, required: true, trim: true },
    note: { type: String, default: '' },
    amount: { type: Number, required: true, min: 0 },
    createdAt: { type: Number, required: true }
});

export const User = mongoose.model('User', userSchema);
export const Expense = mongoose.model('Expense', expenseSchema);

import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { User, Expense } from './models.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distPath = path.join(__dirname, '..', 'dist');
const port = process.env.PORT || 3000;
const jwtSecret = process.env.JWT_SECRET;

if (!jwtSecret) {
    throw new Error('JWT_SECRET must be set');
}

const app = express();
// nginx is the only proxy in front of the app; trust its X-Forwarded-For so rate limits apply per visitor
app.set('trust proxy', 1);
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());

// Limit guessing of passwords and bulk account creation
const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: { error: 'Too many attempts, please try again later' }
});
app.use('/api/auth', authLimiter);

const issueToken = (user) => jwt.sign({ sub: user.id }, jwtSecret, { expiresIn: '7d' });

const requireAuth = (req, res, next) => {
    const token = req.headers.authorization?.replace(/^Bearer /, '');
    try {
        req.userId = jwt.verify(token, jwtSecret).sub;
        next();
    } catch (error) {
        res.status(401).json({ error: 'Please log in again' });
    }
};

const toExpense = (expense) => ({
    id: expense.id,
    description: expense.description,
    note: expense.note,
    amount: expense.amount,
    createdAt: expense.createdAt
});

const isValidExpense = ({ description, amount, createdAt }) =>
    typeof description === 'string' && description.trim() !== '' &&
    Number.isInteger(amount) && amount >= 0 &&
    Number.isFinite(createdAt);

app.post('/api/auth/register', async (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string' || password.length < 6) {
        return res.status(400).json({ error: 'Email and a password of at least 6 characters are required' });
    }
    try {
        const user = await User.create({ email, passwordHash: await bcrypt.hash(password, 12) });
        res.status(201).json({ token: issueToken(user), email: user.email });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ error: 'An account with this email already exists' });
        }
        throw error;
    }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body ?? {};
    const user = typeof email === 'string' ? await User.findOne({ email: email.toLowerCase() }) : null;
    const matches = user && typeof password === 'string' && await bcrypt.compare(password, user.passwordHash);
    if (!matches) {
        return res.status(401).json({ error: 'Email or password is incorrect' });
    }
    res.json({ token: issueToken(user), email: user.email });
});

app.use('/api/expenses', requireAuth);

app.get('/api/expenses', async (req, res) => {
    const expenses = await Expense.find({ owner: req.userId }).sort({ createdAt: -1 });
    res.json(expenses.map(toExpense));
});

app.post('/api/expenses', async (req, res) => {
    const { description, note = '', amount, createdAt } = req.body ?? {};
    if (!isValidExpense({ description, amount, createdAt })) {
        return res.status(400).json({ error: 'Description, amount and date are required' });
    }
    const expense = await Expense.create({ owner: req.userId, description, note, amount, createdAt });
    res.status(201).json(toExpense(expense));
});

app.put('/api/expenses/:id', async (req, res) => {
    const { description, note = '', amount, createdAt } = req.body ?? {};
    if (!mongoose.isValidObjectId(req.params.id) || !isValidExpense({ description, amount, createdAt })) {
        return res.status(400).json({ error: 'Description, amount and date are required' });
    }
    const expense = await Expense.findOneAndUpdate(
        { _id: req.params.id, owner: req.userId },
        { description, note, amount, createdAt },
        { new: true }
    );
    if (!expense) return res.status(404).json({ error: 'Expense not found' });
    res.json(toExpense(expense));
});

app.delete('/api/expenses/:id', async (req, res) => {
    const expense = mongoose.isValidObjectId(req.params.id)
        ? await Expense.findOneAndDelete({ _id: req.params.id, owner: req.userId })
        : null;
    if (!expense) return res.status(404).json({ error: 'Expense not found' });
    res.json({ id: expense.id });
});

app.use('/api', (req, res) => {
    res.status(404).json({ error: 'Not found' });
});

app.use(express.static(distPath));

app.get('/{*splat}', (req, res) => {
    res.sendFile(path.join(distPath, 'index.html'));
});

app.use((error, req, res, next) => {
    console.error(error);
    res.status(500).json({ error: 'Something went wrong' });
});

const start = async () => {
    await mongoose.connect(process.env.MONGO_URL);
    app.listen(port, () => {
        console.log(`Expensify is up on port ${port}`);
    });
};

start().catch((error) => {
    console.error('Failed to start', error);
    process.exit(1);
});

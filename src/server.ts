import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import routes from './routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Allowed origins for CORS
const allowedOrigins: string[] = ['http://localhost:3002'];

// CORS configuration
const corsOptions = {
	origin: (
		origin: string | undefined,
		callback: (err: Error | null, allow?: boolean) => void
	) => {
		if (!origin || allowedOrigins.includes(origin)) {
			callback(null, true);
		} else {
			callback(new Error('Not allowed by CORS'));
		}
	},
	credentials: true,
	optionsSuccessStatus: 200,
};

// Middleware
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// API routes
app.use('/api', routes);

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
	console.error('Global error handler:', err.stack);
	res.status(500).json({
		error: 'Internal Server Error',
		message: err.message || 'Something went wrong!',
		details: process.env.NODE_ENV === 'development' ? err.stack : undefined,
	});
});

app.listen(PORT, () => {
	console.log(`Server is running on http://localhost:${PORT}`);
});

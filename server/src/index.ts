import express, { Request, Response } from 'express';
import hints from '../../resources/hints.json'

const app = express();
const port = 5200;

app.get('/api/data', (req: Request, res: Response) => {
	res.json(hints);
});

app.listen(port, () => {
	console.log(`Server running on port ${port}`);
});

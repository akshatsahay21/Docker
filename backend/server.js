import express from 'express';

const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.get('/api/data', (req, res) => {
    const data = {
        id: 1,
        name: 'Sample Data',
        description: 'This is a sample data response from the API.'
    };
    res.status(200).json(data);
});


app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'OK' , timestamp: new Date().toISOString() });
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
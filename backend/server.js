const express = require('express'); 
const app = express();
const authRoutes = require('./src/routes/auth.route');
const connectDB = require('./src/lib/db');

connectDB();
app.use('/api/auth', authRoutes);
app.use(express.json());


app.get('/', (req, res) => {
    res.send('Hello World!');
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});


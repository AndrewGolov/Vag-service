require('dotenv').config();
const express = require('express');
const app = express();
const mongoose = require('mongoose');
const PORT = process.env.PORT || 3001;
const cookieParser = require('cookie-parser');
const routes = require('./routes');
const path = require('node:path');

app.use(express.json());
app.use(cookieParser());

app.use('/api', routes);
app.use(express.static(path.join(__dirname, '../Frontend/dist')));
app.get('/{*splat}', (req, res) => {
	res.sendFile(path.join(__dirname, '../Frontend/dist', 'index.html'));
});

const startServer = async () => {
	await mongoose.connect(process.env.MONGO_DB_URL);
	app.listen(PORT, () => {
		console.log(`Server started on port ${PORT}`);
	});
};
startServer().catch((err) => {
	console.log(err);
});

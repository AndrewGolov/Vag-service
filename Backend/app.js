require("dotenv").config();
const express = require('express')
const app = express();
const mongoose = require("mongoose");
const PORT = process.env.PORT || 3001;
const cookieParser = require("cookie-parser");
const routes = require("./routes")


app.use(express.json());
app.use(cookieParser())
app.use((req, res, next) => {
	console.log(req.url, req.method)
	next();
})
app.use('/api', routes)








const startServer = async () => {
	await mongoose.connect(process.env.MONGO_DB_URL)
	app.listen(PORT, () => {
		console.log(`Server started on port ${PORT}`)
	})
}
startServer().catch((err) => {
	console.log(err)
})

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://127.0.0.1:27017/library", {
    useNewUrlParser:true,
    useUnifiedTopology:true
})
.then(()=> console.log("MongoDB connected"))
.catch(err => console.log(err));

// routes
app.use("/api/books", require("./routes/books"));
app.use("/api/borrow", require("./routes/borrow"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`));
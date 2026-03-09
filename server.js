const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

const mongoose = require("mongoose");

mongoose.connect("mongodb+srv://yash_sharma:yash%402008@restaurent.i4kjj0i.mongodb.net/restaurantDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));
app.get("/", (req, res) => {
    res.send("Backend is running");
});

app.post('/reserve', (req, res) => {
    const { name, email, phone, date, time, guests } = req.body;

    console.log("===== New Reservation =====");
    console.log(`Name: ${name}`);
    console.log(`Email: ${email}`);
    console.log(`Phone: ${phone}`);
    console.log(`Date: ${date}`);
    console.log(`Time: ${time}`);
    console.log(`Guests: ${guests}`);
    console.log("============================");

    res.json({ 
        success: true, 
        message: `Thank you ${name}! Your table is booked for ${guests} guests on ${date} at ${time}.` 
    });
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);

});


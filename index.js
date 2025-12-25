const express = require("express");
const app = express();
const mongoose = require("mongoose");
//path is used to get the location of our current directory
const path = require("path");
const Chat = require("./models/chat.js");
const methodOverride = require("method-override");

//setting up static files available to all ejs files
app.use(express.static(path.join(__dirname, "public")));

//setting up ejs as view engine
app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

//to parse the data
app.use(express.urlencoded({ extended: true }));
//since we have only GET and POST methods in forms we use method override to declare other REST APIs 
app.use(methodOverride("_method"));

//setting up connection for mongoose
main()
    .then(() => {
        console.log("connection successfull");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

// //inserting values into model
// let chat1 = new Chat({
//     from: "Sagarika",
//     to: "Moukhi",
//     msg: "Can you please send me your notes?",
//     created_at: new Date() //default date is set by the sys (UTC format)
// });

// chat1.save().then(res => {
//     console.log(res);
// });

//index route
app.get("/chats", async(req, res) => {
    let chats = await Chat.find();
    console.log(chats);
    res.render("index.ejs", { chats });
});

//add new chat route
app.get("/chats/new", (req, res) => {
    res.render("newChat.ejs");
});

//redirect by creating new chat route
app.post("/chats/new", (req, res) => {
    let { from, to, msg } = req.body;
    let newChat = new Chat({
        from: from,
        to: to,
        msg: msg,
        created_at: new Date()
    });
    //if u use 'then' then no need to use 'await' and 'async'
    newChat.save()
        .then(() => {
            console.log("chat is saved");
            res.redirect("/chats");
        })
        .catch((err) => {
            console.log(err);
            res.send("Error saving chat");
        });
});

// Edit Route
app.get("/chats/:id/edit", async(req, res) => {
    let { id } = req.params;
    let chat = await Chat.findById(id);
    res.render("edit.ejs", { chat });
});

//Update Route
app.put("/chats/:id", async(req, res) => {
    let { id } = req.params;
    let { newMsg } = req.body;
    //if u use find and update then no need to save the chat explicitly 
    let updatedChat = await Chat.findByIdAndUpdate(id, { msg: newMsg }, { runValidators: true, new: true });
    res.redirect("/chats");
});

//Destroy Route
app.delete("/chats/:id", async(req, res) => {
    let { id } = req.params;
    let deletedChat = await Chat.findByIdAndDelete(id);
    res.redirect("/chats");
});

app.get("/", (req, res) => {
    res.render("home.ejs");
});

app.listen(8080, () => {
    console.log("server is listening on the port 8080");
});
const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
    .then(() => {
        console.log("connection successfull");
    })
    .catch(err => console.log(err));

async function main() {
    await mongoose.connect('mongodb://127.0.0.1:27017/whatsapp');
}

let allChats = [{
        from: "Manaswi",
        to: "Moukhika",
        msg: "Hey, did you complete the project?",
        created_at: new Date()
    },
    {
        from: "Moukhika",
        to: "Manaswi",
        msg: "Almost done, I’ll share it tonight.",
        created_at: new Date()
    },
    {
        from: "Manaswi",
        to: "Sagarika",
        msg: "Can we meet tomorrow for the dance practice?",
        created_at: new Date()
    },
    {
        from: "Sagarika",
        to: "Manaswi",
        msg: "Yes, let’s meet in the evening at college.",
        created_at: new Date()
    },
    {
        from: "Sagarika",
        to: "Moukhika",
        msg: "Don’t forget about the quiz prep.",
        created_at: new Date()
    },
    {
        from: "Moukhika",
        to: "Sagarika",
        msg: "Thanks for reminding, I’ll revise today.",
        created_at: new Date()
    },
    {
        from: "Sagarika",
        to: "Swaroop",
        msg: "Did you check the hackathon details?",
        created_at: new Date()
    },
    {
        from: "Swaroop",
        to: "Sagarika",
        msg: "Yes, looks interesting, let’s register!",
        created_at: new Date()
    }
];

Chat.insertMany(allChats);
const mongoose = require("mongoose");
/*no need to make a mongoose connection over here
since we will require this chat.js in index.js */

//defining schemas
const chatSchema = new mongoose.Schema({
    from: {
        type: String,
        required: true
    },
    to: {
        type: String,
        required: true
    },
    msg: {
        type: String,
        maxLength: 100
    },
}, {
    timestamps: { createdAt: "created_at", updatedAt: "updated_at" }
});

//creating a model
//chat -> chats in DB
const Chat = mongoose.model("Chat", chatSchema);

//export ur model
module.exports = Chat;
const mongoose = require("mongoose");
const Chat =require("./models/chat.js");
main()
  .then(() => {
    console.log("Connected successfully");
  })
  .catch((err) => {
    console.log("Connection error:", err);
  });

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/Whatsapp");
}
 let allChats = [
    {
  from :"neha",
  to:"priya",
  created_at: new Date(),
  msg:"What's App guys ",
    },
    {
  from :"chaman",
  to:"ramanta",
  created_at: new Date(),
  msg:"cricket tonight ",
    },{
  from :"ramesh",
  to:"suresh",
  created_at: new Date(),
  msg:"come in manali at 5pm",
    },{
  from :"rita",
  to:"sita",
  created_at: new Date(),
  msg:"hiiiiiiiiiii",
    },{
  from :"richa",
  to:"aditi",
  created_at: new Date(),
  msg:"order a pair of shoe",
    },{
  from :"kulesh",
  to:"sulesh",
  created_at: new Date(),
  msg:"petrol khtm",
    },
 ]

Chat.insertMany(allChats)

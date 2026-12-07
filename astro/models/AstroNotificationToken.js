const mongoose = require("mongoose");

const AstroNotificationToken = new mongoose.Schema({
  token: { type: String, required: true, unique: true },
  userId: { type: mongoose.Types.ObjectId },
  notificationSettings: [{ type: String }],
});

module.exports = mongoose.model("AEPNotificationToken", AstroNotificationToken);

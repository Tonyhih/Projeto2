// Modelo Utilizador
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "O nome é obrigatório"], trim: true, maxlength: 80 },
    birth_date: { type: Date },
    description: { type: String, trim: true, maxlength: 500, default: "" },
    type: { type: String, enum: ["user", "admin"], default: "user" },
    location: {
      city: { type: String, trim: true, default: "" },
      district: { type: String, trim: true, default: "" },
      country: { type: String, trim: true, default: "" },
    },
    auth: {
      username: {
        type: String,
        required: [true, "O username é obrigatório"],
        trim: true,
        lowercase: true,
        unique: true,
      },
      // A password (hash bcrypt) nunca é devolvida por omissão
      password: { type: String, required: true, select: false },
    },
    gamification: {
      points: { type: Number, default: 0, min: 0 },
      quiz: { type: Number, default: 0, min: 0 }, // nível do último quiz resolvido
    },
    active: { type: Boolean, default: true },
    registration_date: { type: Date, default: Date.now },
  },
  { versionKey: "__v" }
);

module.exports = mongoose.model("User", userSchema);

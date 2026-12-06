// Modelo Animal
const mongoose = require("mongoose");

const GROUPS = ["anfíbio", "ave", "mamífero", "peixe", "réptil", "invertebrado"];

const linkSchema = new mongoose.Schema({
  type: { type: String, enum: ["photo", "video", "sound"], required: true },
  url: { type: String, required: true, trim: true },
});

const commentSchema = new mongoose.Schema({
  body: { type: String, required: true, trim: true, maxlength: 500 },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  date: { type: Date, default: Date.now },
});

const animalSchema = new mongoose.Schema({
  name: { type: String, required: [true, "O nome é obrigatório"], trim: true, maxlength: 60 },
  group: { type: String, enum: GROUPS, required: [true, "O grupo é obrigatório"] },
  // Família taxonómica (p. ex. Felidae). Acrescentada para a especialidade dos Experts.
  family: { type: String, trim: true, default: "" },
  description: { type: String, trim: true, default: "" },
  level: { type: Number, min: 1, max: 5, default: 1 },
  links: [linkSchema],
  comments: [commentSchema],
  evaluation: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }], // "gostos"
  registration_date: { type: Date, default: Date.now },
});

animalSchema.statics.GROUPS = GROUPS;

module.exports = mongoose.model("Animal", animalSchema);

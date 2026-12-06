// Modelo Expert (especialista) — nova entidade (tarefa 3.1)
// Relação muitos-para-muitos com Animal através de "animais".
const mongoose = require("mongoose");

const TITULOS = ["Doutor(a)", "Mestre", "Licenciado(a)", "Professor(a)"];

const expertSchema = new mongoose.Schema(
  {
    titulo: { type: String, enum: { values: TITULOS, message: "Título inválido" }, required: [true, "O título é obrigatório"] },
    nome: {
      type: String,
      required: [true, "O nome é obrigatório"],
      trim: true,
      maxlength: [80, "O nome não pode ter mais de 80 carateres"],
    },
    instituicao: {
      type: String,
      required: [true, "A instituição é obrigatória"],
      trim: true,
      maxlength: [120, "A instituição não pode ter mais de 120 carateres"],
    },
    // Família (p. ex. Felidae) ou espécie (p. ex. Lince-ibérico)
    especialidade: { type: String, required: [true, "A especialidade é obrigatória"], trim: true },
    // Regra 1: pelo menos um animal
    animais: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Animal" }],
      validate: { validator: (v) => v.length >= 1, message: "Associa pelo menos um animal" },
    },
    email: {
      type: String,
      required: [true, "O email é obrigatório"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email inválido"],
    },
    orcid: { type: String, trim: true, default: "", match: [/^$|^\d{4}-\d{4}-\d{4}-\d{3}[\dX]$/, "ORCID inválido (0000-0000-0000-000X)"] },
    website: { type: String, trim: true, default: "", match: [/^$|^https?:\/\/\S+$/i, "Website inválido (usa http:// ou https://)"] },
    fotografia: { type: String, trim: true, default: "", match: [/^$|^https?:\/\/\S+$/i, "URL da fotografia inválido"] },
    pais: { type: String, trim: true, default: "" },
    biografia: { type: String, trim: true, default: "", maxlength: [600, "A biografia não pode ter mais de 600 carateres"] },
    disponivel: { type: Boolean, default: true },
  },
  { timestamps: true }
);

expertSchema.statics.TITULOS = TITULOS;
expertSchema.statics.PUBLIC_FIELDS = "titulo nome instituicao especialidade website fotografia pais biografia animais";

module.exports = mongoose.model("Expert", expertSchema);

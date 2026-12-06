// Modelo Sponsor (patrocinador) — nova entidade (tarefa 3.1)
// Relação muitos-para-muitos com Animal através de "animais".
const mongoose = require("mongoose");

const TIPOS = ["Empresa", "ONG", "Instituição", "Particular"];
const NIVEIS = ["Ouro", "Prata", "Bronze"];

const sponsorSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, "O nome é obrigatório"],
      trim: true,
      maxlength: [80, "O nome não pode ter mais de 80 carateres"],
    },
    tipo: { type: String, enum: { values: TIPOS, message: "Tipo inválido" }, required: [true, "O tipo é obrigatório"] },
    nivel: { type: String, enum: { values: NIVEIS, message: "Nível inválido" }, required: [true, "O nível é obrigatório"] },
    email: {
      type: String,
      required: [true, "O email é obrigatório"],
      trim: true,
      lowercase: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Email inválido"],
    },
    telefone: { type: String, trim: true, default: "", match: [/^$|^\+?[0-9 ]{9,15}$/, "Telefone inválido"] },
    website: { type: String, trim: true, default: "", match: [/^$|^https?:\/\/\S+$/i, "Website inválido (usa http:// ou https://)"] },
    logotipo: { type: String, trim: true, default: "", match: [/^$|^https?:\/\/\S+$/i, "URL do logótipo inválido"] },
    // Regra 1: pelo menos um animal
    animais: {
      type: [{ type: mongoose.Schema.Types.ObjectId, ref: "Animal" }],
      validate: { validator: (v) => v.length >= 1, message: "Associa pelo menos um animal" },
    },
    dataInicio: { type: Date, required: [true, "A data de início é obrigatória"] },
    // Regra 2: dataFim >= dataInicio (quando existe)
    dataFim: {
      type: Date,
      default: null,
      validate: {
        validator: function (v) {
          if (!v) return true;
          // os controllers usam doc.save(), por isso "this" é sempre o documento
          return !this.dataInicio || v >= this.dataInicio;
        },
        message: "A data de fim não pode ser anterior à data de início",
      },
    },
    // Regra 3: nunca é público (excluído nas rotas públicas)
    valorAnual: { type: Number, min: [0, "O valor anual não pode ser negativo"], default: null },
    ativo: { type: Boolean, default: true },
    mensagem: { type: String, trim: true, default: "", maxlength: [300, "A mensagem não pode ter mais de 300 carateres"] },
  },
  { timestamps: true }
);

sponsorSchema.statics.TIPOS = TIPOS;
sponsorSchema.statics.NIVEIS = NIVEIS;
sponsorSchema.statics.PUBLIC_FIELDS = "nome tipo nivel website logotipo mensagem animais";

module.exports = mongoose.model("Sponsor", sponsorSchema);

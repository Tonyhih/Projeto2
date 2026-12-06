// Controller do formulário de contactos: envia um email ao administrador
const fs = require("fs");
const path = require("path");
const Handlebars = require("handlebars");
const nodemailer = require("nodemailer");
const config = require("../config/config");
const messages = require("../messages/contact.messages");
const { send } = require("../messages/response");

const template = Handlebars.compile(
  fs.readFileSync(path.join(__dirname, "..", "views", "email", "contact.hbs"), "utf8")
);

// Sem SMTP configurado, usa um "transporte JSON" (não envia; regista na consola)
const transporter = config.email.host
  ? nodemailer.createTransport({
      host: config.email.host,
      port: config.email.port,
      auth: { user: config.email.user, pass: config.email.pass },
    })
  : nodemailer.createTransport({ jsonTransport: true });

// POST /contacts  { name, email, message }
exports.send = async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return send(res, messages.error.e0);
  }
  try {
    await transporter.sendMail({
      from: config.email.user || "noreply@animalec.pt",
      to: config.email.admin,
      replyTo: email,
      subject: `[Animalec] Mensagem de ${name}`,
      html: template({ name, email, message, date: new Date().toLocaleString("pt-PT") }),
    });
    if (!config.email.host) console.log(`[contactos] Mensagem de ${name} <${email}> registada (SMTP não configurado)`);
    return send(res, messages.success.s0);
  } catch (err) {
    console.error(err);
    return send(res, messages.error.e1);
  }
};

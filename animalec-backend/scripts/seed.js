// Povoa a base de dados com dados de teste.
// Uso: npm run seed   (APAGA as coleções users, animals, questions, quizzes, sponsors e experts)
const bcrypt = require("bcryptjs");
const mongoose = require("mongoose");
const config = require("../config/config");
const User = require("../models/user.model");
const Animal = require("../models/animal.model");
const Question = require("../models/question.model");
const Quiz = require("../models/quiz.model");
const Sponsor = require("../models/sponsor.model");
const Expert = require("../models/expert.model");

// Endereço público do back-end (as imagens de teste são servidas em /img)
const PUBLIC_URL = process.env.PUBLIC_URL || `http://localhost:${config.server.port}`;
const img = (file) => `${PUBLIC_URL}/img/animals/${file}`;

const hash = (p) => bcrypt.hashSync(p, config.auth.saltRounds);

const users = [
  {
    name: "Admin",
    type: "admin",
    description: "Administrador do Animalec",
    location: { city: "Porto", country: "Portugal" },
    auth: { username: "admin", password: hash("admin") },
  },
  {
    name: "Joana Lemos",
    birth_date: "2010-12-12",
    description: "Adoro aves e passo os fins de semana a observá-las.",
    location: { city: "Braga", country: "Portugal" },
    auth: { username: "joana", password: hash("1234") },
    gamification: { points: 221, quiz: 3 },
  },
  {
    name: "Tiago Silva",
    birth_date: "2011-04-02",
    description: "Sou um apaixonado por animais. Gosto de conhecer o seu habitat.",
    location: { city: "Águas Santas", country: "Portugal" },
    auth: { username: "tiago", password: hash("1234") },
    gamification: { points: 125, quiz: 2 },
  },
  {
    name: "Marta Costa",
    birth_date: "2012-09-20",
    description: "Quero ser bióloga marinha.",
    location: { city: "Lisboa", country: "Portugal" },
    auth: { username: "marta", password: hash("1234") },
    gamification: { points: 50, quiz: 1 },
  },
  {
    name: "Aluno Teste",
    description: "Conta de teste sem pontos.",
    location: { city: "Coimbra", country: "Portugal" },
    auth: { username: "aluno", password: hash("aluno") },
  },
];

const animals = [
  ["Leão", "mamífero", "Felidae", 1, "leao", "O leão vive em grupos chamados alcateias, nas savanas de África. Os machos têm uma juba que os torna fáceis de reconhecer."],
  ["Lobo-ibérico", "mamífero", "Canidae", 1, "lobo-iberico", "Subespécie de lobo que vive no norte de Portugal e de Espanha. Vive em alcateias e é uma espécie protegida."],
  ["Golfinho-roaz", "mamífero", "Delphinidae", 1, "golfinho-roaz", "Mamífero marinho muito inteligente. Há uma comunidade residente no estuário do Sado."],
  ["Coruja-das-torres", "ave", "Tytonidae", 1, "coruja-das-torres", "Ave noturna de cara branca em forma de coração. Caça ratos e outros pequenos animais."],
  ["Tigre", "mamífero", "Felidae", 2, "tigre", "O maior felino do mundo. As riscas de cada tigre são únicas, como uma impressão digital."],
  ["Lince-ibérico", "mamífero", "Felidae", 2, "lince-iberico", "O felino mais ameaçado do mundo. Alimenta-se sobretudo de coelhos e vive no Alentejo e na Andaluzia."],
  ["Gato-bravo", "mamífero", "Felidae", 2, "gato-bravo", "Parecido com um gato doméstico, mas maior e com a cauda grossa com anéis pretos. Vive em florestas."],
  ["Cavalo-marinho", "peixe", "Syngnathidae", 2, "cavalo-marinho", "Peixe que nada na vertical. É o macho que transporta os ovos numa bolsa até nascerem as crias."],
  ["Águia-real", "ave", "Accipitridae", 3, "aguia-real", "Uma das maiores aves de rapina. Faz o ninho em escarpas e pode voar a mais de 200 km/h em voo picado."],
  ["Tartaruga-comum", "réptil", "Cheloniidae", 3, "tartaruga-comum", "Tartaruga marinha que atravessa oceanos. Os plásticos no mar são uma das maiores ameaças."],
  ["Salamandra-de-pintas-amarelas", "anfíbio", "Salamandridae", 3, "salamandra", "Anfíbio de pele preta com manchas amarelas que avisam os predadores de que é tóxico."],
  ["Abetarda", "ave", "Otididae", 4, "abetarda", "Uma das aves voadoras mais pesadas do mundo. Vive nas planícies cerealíferas do Alentejo."],
].map(([name, group, family, level, file, description]) => ({
  name,
  group,
  family,
  level,
  description,
  links: [
    { type: "photo", url: img(`${file}.svg`) },
    { type: "photo", url: img(`${file}-habitat.svg`) },
  ],
}));

const questions = [
  // nível 1
  [1, "Qual destes animais não é um animal selvagem?", "<p>Escolhe o animal <strong>doméstico</strong>.</p>", ["Leão", "Lobo-ibérico", "Cão", "Golfinho-roaz"], 2],
  [1, "Onde vive o golfinho-roaz em Portugal?", "<p>Há uma comunidade residente num estuário.</p>", ["Estuário do Sado", "Serra da Estrela", "Rio Douro", "Lagoa de Óbidos"], 0],
  [1, "Que animal caça de noite e tem cara em forma de coração?", "", ["Águia-real", "Coruja-das-torres", "Abetarda", "Pardal"], 1],
  // nível 2
  [2, "De que se alimenta sobretudo o lince-ibérico?", "", ["Peixes", "Coelhos", "Frutos", "Insetos"], 1],
  [2, "No cavalo-marinho, quem transporta os ovos?", "", ["A fêmea", "O macho", "Ambos", "Nenhum"], 1],
  [2, "Qual é o maior felino do mundo?", "", ["Leão", "Lince-ibérico", "Tigre", "Gato-bravo"], 2],
  // nível 3
  [3, "Porque é que a salamandra tem manchas amarelas?", "", ["Para se esconder", "Para avisar que é tóxica", "Para atrair presas", "Por acaso"], 1],
  [3, "Qual é uma das maiores ameaças às tartarugas marinhas?", "", ["Plásticos no mar", "Frio", "Golfinhos", "Algas"], 0],
  [3, "Onde faz a águia-real o ninho?", "", ["No chão", "Em escarpas", "Em lagos", "Em grutas"], 1],
].map(([level, name, description, answers, correct]) => ({
  level,
  name,
  description,
  type: "multiple-choice",
  answers: answers.map((answer, i) => ({ answer, correct: i === correct })),
}));

async function seed() {
  await mongoose.connect(config.mongodb.uri);
  console.log(`A povoar ${mongoose.connection.name} em ${config.mongodb.uri.replace(/\/\/.*@/, "//***@")}`);

  await Promise.all([User, Animal, Question, Quiz, Sponsor, Expert].map((M) => M.deleteMany({})));

  const createdUsers = await User.insertMany(users);
  const createdAnimals = await Animal.insertMany(animals);
  const createdQuestions = await Question.insertMany(questions);

  const byName = Object.fromEntries(createdAnimals.map((a) => [a.name, a._id]));
  const byUser = Object.fromEntries(createdUsers.map((u) => [u.auth.username, u._id]));

  // Alguns gostos e comentários
  await Animal.updateOne(
    { _id: byName["Lince-ibérico"] },
    {
      evaluation: [byUser.joana, byUser.tiago],
      comments: [
        { body: "Vi um lince no Parque Natural do Vale do Guadiana!", user: byUser.joana, date: new Date("2026-10-02T10:20:00Z") },
        { body: "Quantos linces existem em Portugal?", user: byUser.tiago, date: new Date("2026-10-05T16:45:00Z") },
      ],
    }
  );
  await Animal.updateOne({ _id: byName["Leão"] }, { evaluation: [byUser.marta] });

  const quizzes = [1, 2, 3].map((level) => ({
    name: ["Animais de Portugal", "Felinos e companhia", "Natureza em perigo"][level - 1],
    level,
    points: [50, 75, 100][level - 1],
    questions: createdQuestions.filter((q) => q.level === level).map((q) => q._id),
  }));
  await Quiz.insertMany(quizzes);

  await Sponsor.insertMany([
    {
      nome: "EcoVale Energia", tipo: "Empresa", nivel: "Ouro", email: "patrocinios@ecovale.example",
      telefone: "+351 220 000 001", website: "https://ecovale.example",
      animais: [byName["Lince-ibérico"], byName["Lobo-ibérico"]],
      dataInicio: "2026-01-01", dataFim: "2026-12-31", valorAnual: 5000, ativo: true,
      mensagem: "A EcoVale apoia a conservação dos grandes predadores ibéricos.",
    },
    {
      nome: "Assoc. Amigos da Serra", tipo: "ONG", nivel: "Prata", email: "geral@amigosdaserra.example",
      animais: [byName["Lobo-ibérico"], byName["Águia-real"]],
      dataInicio: "2025-06-01", valorAnual: 1200, ativo: true,
      mensagem: "Protegemos a serra e quem lá vive.",
    },
    {
      nome: "Aquário Atlântico", tipo: "Instituição", nivel: "Ouro", email: "educacao@aquario.example",
      website: "https://aquario.example",
      animais: [byName["Golfinho-roaz"], byName["Tartaruga-comum"]],
      dataInicio: "2026-03-01", dataFim: "2027-02-28", valorAnual: 4000, ativo: true,
      mensagem: "Venha conhecer os nossos programas de educação ambiental.",
    },
    {
      nome: "Farmácia Natura", tipo: "Empresa", nivel: "Bronze", email: "loja@farmacianatura.example",
      animais: [byName["Coruja-das-torres"]],
      dataInicio: "2025-01-01", dataFim: "2025-12-31", valorAnual: 300, ativo: false,
    },
    {
      nome: "Marta Fernandes", tipo: "Particular", nivel: "Bronze", email: "marta.fernandes@mail.example",
      animais: [byName["Abetarda"]],
      dataInicio: "2026-09-15", valorAnual: 100, ativo: true,
      mensagem: "Pela abetarda e pelas planícies do Alentejo.",
    },
  ]);

  await Expert.insertMany([
    {
      titulo: "Doutor(a)", nome: "Ana Ribeiro", instituicao: "Instituto de Biologia da Conservação",
      especialidade: "Felidae", animais: [byName["Lince-ibérico"], byName["Gato-bravo"]],
      email: "ana.ribeiro@ibc.example", orcid: "0000-0002-1825-0097", pais: "Portugal",
      biografia: "Investiga a ecologia do lince-ibérico há 15 anos.", disponivel: true,
    },
    {
      titulo: "Mestre", nome: "Pedro Matos", instituicao: "Centro de Ciências do Mar",
      especialidade: "Delphinidae", animais: [byName["Golfinho-roaz"]],
      email: "pedro.matos@ccmar.example", pais: "Portugal",
      biografia: "Acompanha a comunidade de golfinhos do Sado.", disponivel: true,
    },
    {
      titulo: "Professor(a)", nome: "Carla Nunes", instituicao: "Faculdade de Ciências",
      especialidade: "Accipitridae", animais: [byName["Águia-real"]],
      email: "carla.nunes@fc.example", orcid: "0000-0001-5109-3700", pais: "Portugal",
      biografia: "Especialista em aves de rapina.", disponivel: false,
    },
    {
      titulo: "Licenciado(a)", nome: "Rui Almeida", instituicao: "Grupo Lobo",
      especialidade: "Lobo-ibérico", animais: [byName["Lobo-ibérico"]],
      email: "rui.almeida@grupolobo.example", pais: "Portugal", disponivel: true,
    },
  ]);

  console.log(
    `Criados: ${createdUsers.length} utilizadores, ${createdAnimals.length} animais, ` +
      `${createdQuestions.length} questões, ${quizzes.length} quizzes, 5 sponsors e 4 experts.`
  );
  console.log("Login de administrador: admin / admin");
  await mongoose.disconnect();
}

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});

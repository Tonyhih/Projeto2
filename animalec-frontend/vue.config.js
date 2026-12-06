// Configuração do Vue CLI
// O back-end usa a porta 8080, por isso o front-end corre na 8081.
const { defineConfig } = require("@vue/cli-service");

module.exports = defineConfig({
  transpileDependencies: false,
  lintOnSave: false,
  devServer: {
    port: 8081,
  },
});

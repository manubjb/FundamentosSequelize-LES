const { Sequelize, Model, DataTypes } = require("sequelize");

// Abrindo conexão
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: 'database.sqlite'
});

// Definindo as classes de modelo
class Caravana extends Model {
    static init(sequelize) {
        super.init({
            nome: DataTypes.STRING
        }, { sequelize, modelName: 'caravana', tableName: 'caravanas' })
    }
}

// Inicializando o modelo (CREATE TABLE)
Caravana.init(sequelize);

(async () => {
    await sequelize.sync({ force: true }); // Sincronizando automaticamente todos os modelos

    // Instanciando um objeto
    const caravana1 = Caravana.build({ nome: "Caravana IFES" });
    console.log(caravana1 instanceof Caravana); // true
    console.log(caravana1.nome); // "Caravana IFES"

    // Inserindo um objeto no banco de dados (primeira maneira)
    await caravana1.save();
    console.log('Caravana IFES foi salvo no banco de dados!\n\n');

    // Inserindo um objeto no banco de dados (segunda maneira)
    const caravana2 = await Caravana.create({ nome: "Caravana IPE" });
    const caravana3 = await Caravana.create({ nome: "Caravana UFF" });
    const caravana4 = await Caravana.create({ nome: "Caravana UFES" });
    console.log('Caravanas salvas no banco de dados!\n\n');

    // Atualizando um objeto
    caravana1.nome = "Caravana IFES - Campus Vitória";
    await caravana1.save();
    console.log('Caravana IFES - Campus Vitória atualizada no banco de dados!\n\n');

    // Deletando um objeto
    await caravana2.destroy();
    console.log('Caravana IPE (id:2) removida do banco de dados!\n\n');

    // findAll: listando todos
    const caravanas1 = await Caravana.findAll();
    console.log(caravanas1.every(caravana => caravana instanceof Caravana)); // true
    console.log("findAll(): \n", JSON.stringify(caravanas1, null, 2), "\n\n");

    // findAll: listando todos (especificando atributos para SELECT)
    const caravanas2 = await Caravana.findAll({ attributes: ['nome'] });
    console.log("findAll({ attributes: ['nome'] }): \n", JSON.stringify(caravanas2, null, 2), "\n\n");

    // findAll: listando todos (WHERE)
    const caravanas3 = await Caravana.findAll({ where: { id: 3 } });
    console.log("findAll({ where: {id: 3} }): \n", JSON.stringify(caravanas3, null, 2), "\n\n");

    // findByPk: listando por chave primária
    const caravanas4 = await Caravana.findByPk(3);
    console.log("findByPk(3): \n", JSON.stringify(caravanas4, null, 2), "\n\n");

    // findOne
    const caravanas5 = await Caravana.findOne({ where: { id: 3 } });
    console.log("findOne(3): \n", JSON.stringify(caravanas5, null, 2), "\n\n");

})();




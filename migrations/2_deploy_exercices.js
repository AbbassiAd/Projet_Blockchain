const Exercice1_Operations = artifacts.require("Exercice1_Operations");
const Exercice2_Convertisseur = artifacts.require("Exercice2_Convertisseur");
const GestionChaines = artifacts.require("GestionChaines");
const Exercice4_Positive = artifacts.require("Exercice4_Positive");
const Exercice5_Parite = artifacts.require("Exercice5_Parite");
const Exercice6_ListeNombres = artifacts.require("Exercice6_ListeNombres");
const Rectangle = artifacts.require("Rectangle");
const Payment = artifacts.require("Payment");

module.exports = async function (deployer, network, accounts) {
  await deployer.deploy(Exercice1_Operations, 4, 7);
  await deployer.deploy(Exercice2_Convertisseur);
  await deployer.deploy(GestionChaines);
  await deployer.deploy(Exercice4_Positive);
  await deployer.deploy(Exercice5_Parite);
  await deployer.deploy(Exercice6_ListeNombres, [1, 2, 3]);
  await deployer.deploy(Rectangle, 0, 0, 5, 3);
  await deployer.deploy(Payment, accounts[0]);
};

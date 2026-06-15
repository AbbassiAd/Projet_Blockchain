/**
 * Fonctions utilitaires pour gérer les erreurs Web3
 * et vérifier l'état des contrats / du wallet.
 */

// Traduit une erreur Web3 en texte lisible
export function messageErreur(err) {
  if (!err) return "Erreur inconnue.";
  if (err.code === 4001) return "Transaction rejetée par l'utilisateur.";
  if (err.data?.message) return err.data.message;
  if (err.message) return err.message;
  return String(err);
}

// Récupère un contrat par nom, ou affiche un message d'erreur
export function getContrat(contracts, nom, notify) {
  if (!contracts) {
    notify(
      "Contrats pas encore chargés. Vérifiez que Ganache tourne sur le port 7545.",
      "error"
    );
    return null;
  }

  if (contracts[nom]) return contracts[nom];

  const disponibles = Object.keys(contracts);
  if (disponibles.length === 0) {
    notify(
      "Aucun contrat chargé. Lancez : npm run deploy puis rechargez la page.",
      "error"
    );
  } else {
    notify(
      `Contrat "${nom}" introuvable. Disponibles : ${disponibles.join(", ")}`,
      "error"
    );
  }
  return null;
}

// Vérifie qu'un compte MetaMask est connecté
export function fautCompte(account, notify) {
  if (account) return true;
  notify("Connectez MetaMask avant de faire une transaction.", "error");
  return false;
}

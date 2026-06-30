export const UI_CONNECT_LABELS = {
    placeholder: 'Sélectionnez un service IA',
    succeeded: (name: string) => `Connexion à ${name}.`,
    failed: 'Connexion annulée ou échouée.'
};

export const UI_DISCONNECT_LABELS = {
    placeholder: 'Sélectionnez le service IA à déconnecter',
    noProvider: "Vous n'êtes connecté à aucun service IA",
    message: (name: string) => `Déconnecté de ${name}`
};

export const UI_ASK_API_KEY_LABELS = {
    title: (name: string) => `Configuration de la clé API pour ${name}`,
    message: (name: string) => `Une page vient de s'ouvrir dans votre navigateur pour ${name}.\n` +
        'Si vous n\'êtes pas déjà connecté, connectez-vous d\'abord à votre compte.\n' +
        'Cherchez ensuite l\'option permettant de générer une nouvelle clé API, créez-la, puis copiez-la intégralement.\n\n' +
        'Une fois la clé copiée dans votre presse-papiers, revenez sur cette fenêtre et cliquez sur "OK" pour pouvoir la coller dans le champ qui s\'affichera.',
    okLabel: 'Ok',
    prompt: 'Collez la clé API récupérée sur le site',
    placeholder: 'clé API'
};

export const UI_CALL_AI_LABELS = {
    noProvider: 'Vous n\'êtes connecté à aucun service IA. Veuillez en sélectionner un.',
    placeholder: 'Sélectionnez le service IA que vous souhaitez utiliser',
    invalidData: 'Aucune donnée exploitable pour le service IA',
    prompt: (research: string, definitions: string) => 'Génère ta réponse directement en texte Markdown brut (titres, listes, gras, ..., blocs de code si pertinent).\n' +
        "INTERDICTION : N'enveloppe JAMAIS ta réponse dans un bloc de code Markdown. Commence directement par le contenu.\n\n" +
        `Que peux-tu dire sur "${research}" dont la/les définition(s) est/sont :\n${definitions}`,
    waiting: (name: string) => `Requête en cours vers ${name}...`,
    responseFrom: (name: string) => `\n\n---\n*✨ Réponse générée par **${name}***`
};
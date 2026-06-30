export const HTTP_STATUS_LABELS = {
    401: 'Clé API ou token invalide.',
    429: 'Quota dépassé — vérifiez votre plan.',
    503: 'Le service est temporairement indisponible.',
    default: (status: number) => `Erreur HTTP ${status}`
};
// Tiny shared registry. Keep the detailed content in its separate lazy chunk.
const detailedIdentities=new Set(['person-step-9a228b4f1e01022d029b8489'])
export const hasEntityDossier=id=>detailedIdentities.has(id)

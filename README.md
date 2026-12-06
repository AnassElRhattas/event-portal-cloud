# Evently — Event Portal Cloud

Mini-projet n°7 : publier un portail d'événements avec une chaîne CI/CD (Azure Static Web Apps Free et GitHub Actions).

## Portail

Application statique React/Vite : catalogue de démonstration, recherche par titre, ville ou catégorie, filtres combinés (catégorie, ville), tri par date ou prix, favoris locaux persistants, détails accessibles au clavier et simulation d'inscription. Les favoris sont stockés uniquement dans localStorage du navigateur. Les inscriptions de démonstration restent en mémoire pendant la session. Aucun paiement, backend, compte utilisateur ou réservation réelle. Les données sont dans `frontend/src/data/events.js`.

Production (URL relevée dans les journaux Azure du 2 décembre 2026) : https://purple-water-06f1ea910.3.azurestaticapps.net

## Démarrage local

Prérequis : Git et Node.js 24.

```powershell
git clone https://github.com/AnassElRhattas/event-portal-cloud.git
cd event-portal-cloud/frontend
npm ci
npm run dev
```

Contrôles avant publication :

```powershell
npm run lint
npm run test:run
npm run build
npm run preview
```

## Chaîne CI/CD

```mermaid
flowchart TD
  A[Push main/dev ou Pull Request] --> B[Frontend Validation]
  B --> C[npm ci puis ESLint puis Vitest]
  C -->|Échec| D[Build et déploiement bloqués]
  C -->|Succès| E[Build Vite et artefact evently-dist]
  E -->|PR interne vers dev/main| F[Azure Preview]
  E -->|Push sur main| G[Azure Production]
  F --> H[Fusion après validation]
  H -->|Merge vers main| B
```

Le workflow valide et compile le code une seule fois par exécution. Azure reçoit uniquement l'artefact `evently-dist`, grâce à `skip_app_build: true`. Le job Azure Deployment dépend du job Frontend Validation. Le pied de page affiche l'environnement (Preview / Production / Local development) et le SHA court du commit compilé. Les images externes indisponibles sont remplacées par une illustration locale. Les PR issues de forks sont testées mais ne reçoivent pas les secrets de déploiement. Une PR fermée supprime sa prévisualisation. Les branches feature sont validées automatiquement à l'ouverture et à chaque mise à jour de leur PR (pas de second workflow sur le push). Les pushes sur dev sont validés sans publication ; seuls les pushes sur main publient en production. Cette configuration évite qu'une exécution annulée sur une branche de démonstration bloque une autre PR partageant le même commit.

## Configuration GitHub et Azure

- Azure Static Web Apps : vérifier que le plan est Free et que la branche de production est main.
- Conserver le secret GitHub existant `AZURE_STATIC_WEB_APPS_API_TOKEN_PURPLE_WATER_06F1EA910`. Ne jamais copier sa valeur dans le code.
- Dans Settings > Rules > Rulesets, protéger **dev et main** : Require a pull request before merging, Require status checks to pass (Frontend Validation, GitHub Actions), Block force pushes, Restrict deletions. Pour main, activer également la mise à jour obligatoire avec la branche cible si possible. Vérifier qu'aucun contournement non prévu n'est autorisé.
- La règle Protect dev existait déjà lors de l'audit ; main n'était pas protégée. Seul un administrateur du dépôt peut modifier ces règles.
- Si une PR vers main depuis dev est ouverte alors que dev est en retard, synchroniser dev avec main par PR et éviter les fusions croisées simultanées.

## Soutenance

Voir [le scénario de démonstration](docs/DEMONSTRATION.md). Les preuves historiques ne remplacent pas une nouvelle validation de cette version.

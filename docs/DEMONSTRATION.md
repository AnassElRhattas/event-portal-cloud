# Démonstration du mini-projet n°7

## Préparation

- Vérifier dans Azure Portal le plan Free, la branche main, l'URL de production et la page Environments.
- Vérifier la protection des deux branches, et le secret de déploiement sans afficher sa valeur.
- Intégrer la branche d'amélioration via PR après réussite des contrôles.
- Ouvrir GitHub Actions, le site de production et un terminal PowerShell.

## 1. Prévisualisation

Depuis une copie locale à jour :

```powershell
git switch dev
git pull --ff-only origin dev
git switch -c feature/demo-exam
```

Modifier un texte visible dans le portail, par exemple le slogan de la section About, sans modifier les titres attendus par les tests. Montrer également le tri, les filtres combinés et les favoris locaux. Puis :

```powershell
git add frontend
git commit -m "demo: update event portal"
git push -u origin feature/demo-exam
```

Ouvrir une PR vers dev. Les pushes sur une branche feature seule ne déclenchent pas la CI ; la PR déclenche la validation, puis chaque nouveau commit relance automatiquement les contrôles. Dans Actions, montrer Frontend Validation en vert, puis Azure Deployment en vert. Ouvrir l'URL affichée dans le résumé ou les logs, et comparer la modification et le numéro de build avec la production, qui reste inchangée.

## 2. Échec volontaire

Dans la même branche, créer un test temporaire :

```powershell
@'
import { test, expect } from "vitest";
test("demonstration intentional failure", () => {
  expect(1).toBe(2);
});
'@ | Set-Content -Encoding utf8 frontend/src/demo-failure.test.js
git add frontend/src/demo-failure.test.js
git commit -m "test: demonstrate blocked publication"
git push
```

Montrer le test en rouge, Build validated frontend non exécuté, Azure Deployment ignoré et fusion bloquée sur dev. L'ancienne prévisualisation peut rester visible : elle ne doit pas recevoir le commit invalide. La production doit rester inchangée.

Corriger en retirant uniquement le test volontaire :

```powershell
git rm frontend/src/demo-failure.test.js
git commit -m "fix: restore passing validation"
git push
```

Montrer le retour au vert et la prévisualisation mise à jour.

## 3. Déploiement de production

Fusionner la PR dans dev après validation. Ouvrir une PR dev vers main (vérifier auparavant que les branches sont synchronisées). Montrer les contrôles et fusionner seulement après leur réussite. Le push sur main déclenche une nouvelle validation et le déploiement de production. Vérifier l'URL stable, le texte modifié et le SHA court dans le pied de page. La fermeture des PR doit nettoyer leurs environnements temporaires.

## Preuves historiques (2 décembre 2026)

- [Échec volontaire de Vitest](https://github.com/AnassElRhattas/event-portal-cloud/actions/runs/46775476695) : étape de tests échouée, compilation ignorée.
- [Protection dev](https://github.com/AnassElRhattas/event-portal-cloud/rules/28525960) : Frontend Validation obligatoire.
- [Prévisualisation PR 34](https://github.com/AnassElRhattas/event-portal-cloud/actions/runs/46785836699) : URL relevée dans les logs https://purple-water-06f1ea910-34.centralus.3.azurestaticapps.net (historique, environnement possiblement supprimé).
- [Fusion PR 35](https://github.com/AnassElRhattas/event-portal-cloud/pull/35) puis [déploiement de production](https://github.com/AnassElRhattas/event-portal-cloud/actions/runs/46786494851).

Les preuves historiques concernent l'ancienne version. Pour la soutenance, conserver les nouvelles preuves : capture du plan Free, règle de protection dev/main, URL de preview, test rouge et déploiement ignoré, merge et production verte, version publiée. Ne pas présenter une réservation simulée comme un service réel.

# Propheties Technologies — Site web

## Structure
- index.html          -> le site public
- admin.html           -> l'espace admin (back-office)
- data.js               -> contenu de secours (si Supabase indisponible)
- supabase-config.js  -> à remplir avec tes clés Supabase (Project URL + anon key)
- assets/               -> logo

## Avant de déployer
1. Exécuter supabase-schema.sql dans Supabase (SQL Editor) — voir le fichier fourni séparément par Claude.
2. Créer ton compte admin dans Supabase (Authentication > Users > Add user).
3. Désactiver "Allow new users to sign up" dans Authentication > Settings.
4. Remplir supabase-config.js avec ton Project URL et ta clé anon public.

## Déploiement sur Vercel
1. Pousser ce dossier sur un dépôt GitHub.
2. Sur vercel.com : New Project > Importer le dépôt > Deploy (aucune configuration nécessaire, c'est un site statique).

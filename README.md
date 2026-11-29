# Steam Family : projet à héberger
Fichiers : index.html (site), config.js (2 valeurs publiques Supabase), adapter.js (connexion Discord + base),
supabase/schema.sql + sync.sql + seed.sql, sync/sync-steam.mjs, .github/workflows/sync.yml (synchro toutes les 1 h 30).
Pseudos, couleurs, liens Steam et version : en haut du script de index.html.
Ordre : schema.sql, sync.sql, seed.sql (SQL Editor) > Discord > config.js > dépôt GitHub PUBLIC > hébergeur >
URL du site dans Supabase (Authentication > URL Configuration) > connexion > admin :
  update public.profiles set admin = true where member = 3;   (0 Calulu, 1 Yuko, 2 Midas, 3 no3.png, 4 Mathricce, 5 Ishii)
Secrets GitHub (Settings > Secrets and variables > Actions) : STEAM_KEY, SUPABASE_URL, SUPABASE_SERVICE_KEY.
Ne jamais mettre ces secrets dans un fichier. Quand les 6 membres sont entrés : désactiver les inscriptions dans Supabase.

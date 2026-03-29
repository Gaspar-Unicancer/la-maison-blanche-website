# La Maison Blanche — Site Web

## Projet
- Commerce : La Maison Blanche (bistrot, Brest)
- Stack : Next.js 15 + TypeScript + Tailwind CSS v4 + Supabase
- Brief créatif : ../CLIENT_BRIEF.md (lire avant tout travail de design)

## Identité visuelle
- DA inspirée du menu hebdomadaire : fond quasi-noir (#111), grandes illustrations outline blanches en coins (poisson, crabe, coquille Saint-Jacques)
- Logo : badge circulaire noir/blanc avec phare — "Bistrot de la Rade"
- Prototype de référence : ../prototype-pattern.html
- Palette : fond #111111, blanc #ffffff, accent à définir dans CLIENT_BRIEF.md

## Conventions
- Indentation : 2 espaces
- Commits : `feat:` / `fix:` / `style:` / `refactor:`
- Images : toujours via `next/image`, format WebP, lazy loading activé
- Toujours tester responsive (mobile-first)
- Ne jamais committer `.env.local`

## Structure
- `src/app/page.tsx` → Page d'accueil
- `src/app/admin/` → Interface admin (si activée)
- `src/components/` → Composants réutilisables
- `src/lib/supabase.ts` → Client Supabase

## Supabase
- Project ID : pqlczonwjkgmqejeqaem
- URL : https://pqlczonwjkgmqejeqaem.supabase.co

## GitHub
- Repo : https://github.com/Gaspar-Unicancer/la-maison-blanche-website

## Workflow
- `npm run dev` pour le développement local
- `npm run build` pour vérifier avant commit
- Photos sources dans `../photos/`

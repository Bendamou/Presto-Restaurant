This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Publication automatique après une modification dans l'admin

La page d'accueil est générée au moment du build. Après une modification réussie du menu, des catégories ou des vidéos Instagram, l'admin appelle `/api/admin/deploy`, qui déclenche un nouveau build Vercel. Les visiteurs ne consultent toujours pas Supabase à chaque visite.

1. Dans Vercel, ouvrir le projet, puis **Settings > Git > Deploy Hooks**. Créer un hook pour la branche de production (`main`).
2. Dans **Settings > Environment Variables**, ajouter `VERCEL_DEPLOY_HOOK_URL` (URL du hook) et `ADMIN_EMAIL` (adresse utilisée pour se connecter à l'admin), pour l'environnement **Production**. Ne pas utiliser le préfixe `NEXT_PUBLIC_` et ne pas committer l'URL du hook.
3. Déployer une fois le code mis à jour. Ensuite, les sauvegardes réussies depuis l'admin lanceront automatiquement les builds suivants.

Le message dans l'admin confirme uniquement que le build a été **lancé**, pas qu'il est terminé. En cas d'échec de lancement, la modification reste dans Supabase et un message d'erreur apparaît ; vérifier alors les variables et les déploiements Vercel.

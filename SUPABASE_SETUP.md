# Configuration de Supabase pour MIEZAN

Ce document explique comment connecter votre base de données Supabase au site web de MIEZAN.

## Étape 1 : Créer le projet Supabase
1. Allez sur [Supabase](https://supabase.com/).
2. Connectez-vous et cliquez sur **New Project**.
3. Remplissez les informations et attendez que la base de données soit prête.

## Étape 2 : Configurer les identifiants
Dans Supabase, allez dans **Project Settings > API** pour obtenir votre `Project URL` et votre `anon public key`.

Ouvrez le fichier `js/supabase.js` dans le code du site web et remplacez les valeurs :
```javascript
const SUPABASE_URL = 'VOTRE_URL_SUPABASE';
const SUPABASE_KEY = 'VOTRE_CLE_ANON_SUPABASE';
```

## Étape 3 : Créer la table des produits (SQL)
Dans votre tableau de bord Supabase, allez dans la section **SQL Editor** et exécutez le code suivant pour créer la table et insérer quelques produits de test (si vous n'en avez pas déjà) :

```sql
-- Création de la table products
CREATE TABLE IF NOT EXISTS public.products (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    price INTEGER NOT NULL,
    image TEXT NOT NULL,
    category TEXT
);

-- Insertion de données de démonstration
INSERT INTO public.products (title, price, image, category) VALUES
('Sac à Main Signature', 150000, 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1000', 'Sacs'),
('Robe de Soirée Émeraude', 85000, 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000', 'Vêtements'),
('Montre Or & Noir', 210000, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000', 'Accessoires'),
('Lunettes de Soleil Vintage', 45000, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=1000', 'Accessoires');
```

## Étape 4 : Activer le RLS (Row Level Security)
Toujours dans le SQL Editor, autorisez la lecture publique de la table :
```sql
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access" 
ON public.products 
FOR SELECT USING (true);
```

Dès que vous avez configuré le fichier `js/supabase.js` et créé la table, le site affichera automatiquement les produits depuis votre base de données Supabase !

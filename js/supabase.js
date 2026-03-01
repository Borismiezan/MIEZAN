// CONFIGURATION SUPABASE
// Remplacez ces valeurs par celles de votre projet Supabase (Settings > API)
const SUPABASE_URL = 'VOTRE_URL_SUPABASE';
const SUPABASE_KEY = 'VOTRE_CLE_ANON_SUPABASE';

let supabaseClient = null;

// Initialisation uniquement si les identifiants ont été modifiés
if (SUPABASE_URL !== 'VOTRE_URL_SUPABASE' && SUPABASE_KEY !== 'VOTRE_CLE_ANON_SUPABASE') {
    supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);
    console.log('Supabase initialisé !');
} else {
    console.warn("⚠️ Supabase n'est pas configuré. Veuillez ajouter vos identifiants dans js/supabase.js");
}

/**
 * Récupère les produits depuis la base de données Supabase.
 * Retourne null si non configuré ou en cas d'erreur.
 */
async function fetchProductsFromDatabase() {
    if (!supabaseClient) return null;

    try {
        const { data, error } = await supabaseClient
            .from('products')
            .select('*')
            .order('id', { ascending: true });

        if (error) throw error;

        return data; // Tableau des produits de la BDD
    } catch (error) {
        console.error("Erreur lors de la récupération des produits :", error.message);
        return null;
    }
}

<?php
/**
 * Thème Square — fonctions principales.
 */

defined('ABSPATH') || exit;

define('SQUARE_VERSION', '1.0.2');

/*
 * Un autre thème nommé « Square » existe sur wordpress.org : sans ce garde-fou, WordPress proposerait
 * de « mettre à jour » ce thème en le remplaçant par celui-là. Les mises à jour viennent du dépôt Git.
 */
add_filter('site_transient_update_themes', function ($transient) {
    if (is_object($transient) && isset($transient->response['square'])) {
        unset($transient->response['square']);
    }
    return $transient;
});
add_filter('auto_update_theme', fn($update, $item) => (($item->theme ?? '') === 'square') ? false : $update, 10, 2);
add_filter('http_request_args', function ($args, $url) {
    // N'envoie pas le thème Square à wordpress.org lors de la vérification des mises à jour
    if (str_contains($url, 'api.wordpress.org/themes/update-check') && !empty($args['body']['themes'])) {
        $themes = json_decode($args['body']['themes'], true);
        unset($themes['themes']['square']);
        $args['body']['themes'] = wp_json_encode($themes);
    }
    return $args;
}, 10, 2);

require_once __DIR__ . '/inc/rappel.php';
require_once __DIR__ . '/inc/setup-content.php';

add_action('after_setup_theme', function () {
    add_theme_support('title-tag');
    add_theme_support('responsive-embeds');
    // L'éditeur de pages affiche le même style que le site (couleurs, police, mise en page)
    add_theme_support('editor-styles');
    add_editor_style(['assets/css/main.css', 'assets/css/editor.css']);
    register_nav_menus(['primary' => __('Menu principal', 'square')]);
});

add_action('init', function () {
    // Style « Bleu nuit » proposé pour le bloc Bouton (en plus de l'orange par défaut)
    register_block_style('core/button', ['name' => 'navy', 'label' => 'Bleu nuit']);
});

add_action('wp_enqueue_scripts', function () {
    $uri = get_template_directory_uri();
    wp_enqueue_style('square', $uri . '/assets/css/main.css', [], SQUARE_VERSION);
    wp_enqueue_script('square', $uri . '/assets/js/main.js', [], SQUARE_VERSION, ['in_footer' => true, 'strategy' => 'defer']);
    // Les styles de blocs par défaut de WordPress ne servent pas : le thème a les siens.
    wp_dequeue_style('wp-block-library-theme');
});

add_action('wp_head', function () {
    $uri = get_template_directory_uri();
    echo '<meta name="theme-color" content="#131422" />' . "\n";
    echo '<link rel="icon" type="image/png" href="' . esc_url($uri . '/assets/images/favicon.png') . '" />' . "\n";
    // Classe « js » : les animations d'apparition ne masquent rien si JavaScript est désactivé.
    echo "<script>document.documentElement.classList.add('js')</script>\n";
    // Description pour les moteurs de recherche : l'extrait de la page (modifiable dans l'éditeur)
    if (is_singular() && has_excerpt()) {
        echo '<meta name="description" content="' . esc_attr(wp_strip_all_tags(get_the_excerpt())) . '" />' . "\n";
    }
}, 1);

// Les pages ont un extrait (utilisé comme description pour les moteurs de recherche)
add_post_type_support('page', 'excerpt');

/** Lien interne vers une page du site, quelle que soit l'adresse d'installation. */
function square_url(string $path = '/'): string
{
    return esc_url(home_url($path));
}

/** Rubrique du menu à mettre en avant pour la page affichée (VM, LXC, …). */
function square_nav_key(): string
{
    if (!is_page()) {
        return '';
    }
    $key = get_post_meta(get_the_ID(), '_square_nav', true);
    return is_string($key) ? $key : '';
}

/** Menu de secours tant qu'aucun menu n'est attribué à l'emplacement « Menu principal ». */
function square_default_menu(): void
{
    $items = [
        'vm' => 'VM', 'lxc' => 'LXC', 'site-web' => 'Site web',
        'mails' => 'Mails', 'domaines' => 'Domaines', 'support' => 'Support technique',
    ];
    $active = square_nav_key();
    echo '<ul class="site-nav__links">';
    foreach ($items as $slug => $label) {
        $current = $active === $slug ? ' aria-current="page"' : '';
        $gap = $slug === 'support' ? ' class="site-nav__gap"' : '';
        printf('<li%s><a href="%s"%s>%s</a></li>', $gap, square_url("/$slug/"), $current, esc_html($label));
    }
    echo '</ul>';
}

/** Les rubriques LXC, VM… restent en avant sur les sous-pages (MICRO1G → LXC, comparatif → VM). */
add_filter('nav_menu_link_attributes', function ($atts, $item, $args) {
    if (($args->theme_location ?? '') !== 'primary') {
        return $atts;
    }
    $key = square_nav_key();
    if ($key && isset($atts['href']) && untrailingslashit(wp_parse_url($atts['href'], PHP_URL_PATH) ?? '') === '/' . $key) {
        $atts['aria-current'] = 'page';
    }
    return $atts;
}, 10, 3);

/** Dernier élément du menu (Support technique) un peu détaché, comme dans la maquette. */
add_filter('nav_menu_css_class', function ($classes, $item, $args) {
    if (($args->theme_location ?? '') === 'primary' && untrailingslashit(wp_parse_url($item->url, PHP_URL_PATH) ?? '') === '/support') {
        $classes[] = 'site-nav__gap';
    }
    return $classes;
}, 10, 3);

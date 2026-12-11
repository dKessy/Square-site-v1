<?php
/**
 * À l'activation du thème : crée les pages du site (si elles n'existent pas déjà),
 * le menu principal, la page d'accueil et des adresses lisibles (/lxc/, /contact/…).
 * Les pages déjà présentes ne sont jamais écrasées : vos modifications sont conservées.
 */

defined('ABSPATH') || exit;

add_action('after_switch_theme', 'square_install_content');

function square_install_content(): void
{
    $dir = get_template_directory() . '/content';
    $list = json_decode((string) file_get_contents($dir . '/pages.json'), true);
    if (!is_array($list)) {
        return;
    }
    $theme_path = wp_make_link_relative(get_template_directory_uri());
    $created = 0;
    $ids = [];

    foreach ($list as $i => $page) {
        $existing = get_page_by_path($page['slug'], OBJECT, 'page');
        if ($existing) {
            $ids[$page['slug']] = $existing->ID;
            continue;
        }
        $content = (string) file_get_contents($dir . '/' . $page['slug'] . '.html');
        $content = str_replace('{{theme}}', $theme_path, $content);
        $id = wp_insert_post([
            'post_type' => 'page',
            'post_status' => 'publish',
            'post_title' => $page['title'],
            'post_name' => $page['slug'],
            'post_content' => wp_slash($content),
            'post_excerpt' => $page['description'] ?? '',
            'menu_order' => $i,
            'meta_input' => array_filter(['_square_nav' => $page['nav'] ?? '']),
        ], true);
        if (!is_wp_error($id)) {
            $ids[$page['slug']] = $id;
            $created++;
        }
    }

    // Page d'accueil
    if (!empty($ids['accueil'])) {
        update_option('show_on_front', 'page');
        update_option('page_on_front', $ids['accueil']);
    }

    // Adresses lisibles : /lxc/ plutôt que /?page_id=12
    global $wp_rewrite;
    if (!get_option('permalink_structure')) {
        $wp_rewrite->set_permalink_structure('/%postname%/');
    }
    // Écrit aussi le fichier .htaccess d'Apache (nécessaire pour les adresses lisibles)
    require_once ABSPATH . 'wp-admin/includes/misc.php';
    require_once ABSPATH . 'wp-admin/includes/file.php';
    flush_rewrite_rules(true);

    // Menu principal
    $locations = get_theme_mod('nav_menu_locations', []);
    if (empty($locations['primary'])) {
        $menu_id = wp_create_nav_menu('Menu principal');
        if (!is_wp_error($menu_id)) {
            foreach (['vm' => 'VM', 'lxc' => 'LXC', 'site-web' => 'Site web', 'mails' => 'Mails', 'domaines' => 'Domaines', 'support' => 'Support technique'] as $slug => $label) {
                if (!empty($ids[$slug])) {
                    wp_update_nav_menu_item($menu_id, 0, [
                        'menu-item-title' => $label,
                        'menu-item-object' => 'page',
                        'menu-item-object-id' => $ids[$slug],
                        'menu-item-type' => 'post_type',
                        'menu-item-status' => 'publish',
                    ]);
                }
            }
            $locations['primary'] = $menu_id;
            set_theme_mod('nav_menu_locations', $locations);
        }
    }

    set_transient('square_install_notice', $created, 60);
}

add_action('admin_notices', function () {
    $created = get_transient('square_install_notice');
    if ($created === false) {
        return;
    }
    delete_transient('square_install_notice');
    printf(
        '<div class="notice notice-success is-dismissible"><p><strong>Thème Square activé.</strong> %s <a href="%s">Voir le site</a> · <a href="%s">Modifier les pages</a></p></div>',
        $created ? esc_html(sprintf('%d pages ont été créées, avec le menu et la page d’accueil.', $created)) : 'Les pages existaient déjà : elles n’ont pas été modifiées.',
        esc_url(home_url('/')),
        esc_url(admin_url('edit.php?post_type=page'))
    );
});

<?php
/**
 * Formulaire « Être rappelé » :
 *  - bloc court [square_rappel] à placer dans une page ;
 *  - envoi vers /wp-json/square/v1/rappel ;
 *  - chaque demande est enregistrée dans l'admin (menu « Demandes de rappel ») et envoyée par e-mail.
 */

defined('ABSPATH') || exit;

add_action('init', function () {
    register_post_type('square_rappel', [
        'labels' => [
            'name' => 'Demandes de rappel',
            'singular_name' => 'Demande de rappel',
            'menu_name' => 'Demandes de rappel',
            'all_items' => 'Toutes les demandes',
            'edit_item' => 'Demande de rappel',
            'search_items' => 'Rechercher une demande',
            'not_found' => 'Aucune demande pour le moment.',
        ],
        'public' => false,
        'show_ui' => true,
        'menu_icon' => 'dashicons-phone',
        'menu_position' => 25,
        'supports' => ['title'],
        'capability_type' => 'post',
        'capabilities' => ['create_posts' => 'do_not_allow'],
        'map_meta_cap' => true,
    ]);
});

/** Colonnes de la liste des demandes dans l'admin. */
add_filter('manage_square_rappel_posts_columns', fn() => [
    'cb' => '<input type="checkbox" />',
    'title' => 'Nom ou société',
    'telephone' => 'Téléphone',
    'sujet' => 'Sujet',
    'date' => 'Date',
]);
add_action('manage_square_rappel_posts_custom_column', function ($column, $post_id) {
    if ($column === 'telephone') {
        $tel = get_post_meta($post_id, 'telephone', true);
        printf('<a href="tel:%s">%s</a>', esc_attr(preg_replace('/[^\d+]/', '', $tel)), esc_html($tel));
    } elseif ($column === 'sujet') {
        echo esc_html(get_post_meta($post_id, 'sujet', true) ?: '—');
    }
}, 10, 2);

/** Détail d'une demande (lecture seule). */
add_action('add_meta_boxes_square_rappel', function () {
    add_meta_box('square_rappel_details', 'Coordonnées', function ($post) {
        printf('<p><strong>Téléphone :</strong> %s</p>', esc_html(get_post_meta($post->ID, 'telephone', true)));
        printf('<p><strong>Sujet :</strong> %s</p>', esc_html(get_post_meta($post->ID, 'sujet', true) ?: '—'));
        printf('<p><strong>Reçue le :</strong> %s</p>', esc_html(get_the_date('j F Y à H:i', $post)));
    }, 'square_rappel', 'normal', 'high');
});

add_action('rest_api_init', function () {
    register_rest_route('square/v1', '/rappel', [
        'methods' => 'POST',
        'permission_callback' => '__return_true',
        'callback' => 'square_rappel_submit',
    ]);
});

function square_rappel_submit(WP_REST_Request $request): WP_REST_Response
{
    $nom = trim(sanitize_text_field((string) $request->get_param('nom')));
    $telephone = trim(sanitize_text_field((string) $request->get_param('telephone')));
    $sujet = trim(sanitize_text_field((string) $request->get_param('sujet')));

    // Champ piège invisible : rempli uniquement par les robots.
    if ((string) $request->get_param('site') !== '') {
        return new WP_REST_Response(['ok' => true], 201);
    }

    $errors = [];
    if (mb_strlen($nom) < 2 || mb_strlen($nom) > 120) {
        $errors['nom'] = 'Indiquez votre nom ou celui de votre société.';
    }
    if (!preg_match('/^\+?[\d\s.-]{6,20}$/', $telephone)) {
        $errors['telephone'] = 'Indiquez un numéro de téléphone valide.';
    }
    if ($errors) {
        return new WP_REST_Response(['ok' => false, 'errors' => $errors], 422);
    }

    // Limite simple : 5 demandes par adresse IP et par heure.
    $key = 'square_rappel_' . md5($_SERVER['REMOTE_ADDR'] ?? '');
    $count = (int) get_transient($key);
    if ($count >= 5) {
        return new WP_REST_Response(['ok' => false, 'message' => 'Trop de demandes. Appelez-nous au 27 08 02.'], 429);
    }
    set_transient($key, $count + 1, HOUR_IN_SECONDS);

    $id = wp_insert_post([
        'post_type' => 'square_rappel',
        'post_status' => 'publish',
        'post_title' => $nom,
        'meta_input' => ['telephone' => $telephone, 'sujet' => mb_substr($sujet, 0, 120)],
    ], true);
    if (is_wp_error($id)) {
        return new WP_REST_Response(['ok' => false, 'message' => 'Envoi impossible pour le moment. Appelez-nous au 27 08 02.'], 500);
    }

    wp_mail(
        get_option('admin_email'),
        '[Square] Demande de rappel : ' . $nom,
        "Nom ou société : $nom\nTéléphone : $telephone\nSujet : " . ($sujet ?: '—') . "\n\nToutes les demandes : " . admin_url('edit.php?post_type=square_rappel')
    );

    return new WP_REST_Response(['ok' => true], 201);
}

add_shortcode('square_rappel', function () {
    ob_start();
    get_template_part('parts/rappel');
    return ob_get_clean();
});

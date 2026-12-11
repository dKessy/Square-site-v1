<!doctype html>
<html <?php language_attributes(); ?>>
<head>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <?php wp_head(); ?>
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>
<a class="skip-link" href="#contenu">Aller au contenu</a>
<header class="site-header" data-header>
  <div class="container site-header__inner">
    <a class="brand" href="<?php echo square_url('/'); ?>" aria-label="Square — accueil">
      <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/images/logo-square.png'); ?>" alt="Square" width="165" height="32" />
    </a>

    <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="menu-principal" data-nav-toggle>
      <span class="nav-toggle__bar"></span>
      <span class="nav-toggle__bar"></span>
      <span class="sr-only">Ouvrir le menu</span>
    </button>

    <nav class="site-nav" id="menu-principal" aria-label="Navigation principale" data-nav>
      <?php
      wp_nav_menu([
          'theme_location' => 'primary',
          'container' => false,
          'menu_class' => 'site-nav__links',
          'depth' => 1,
          'fallback_cb' => 'square_default_menu',
      ]);
      ?>
      <div class="site-nav__actions">
        <a class="link-external" href="<?php echo square_url('/squarecloud/'); ?>"<?php echo square_nav_key() === 'squarecloud' ? ' aria-current="page"' : ''; ?>>SQUARECLOUD <span aria-hidden="true">↗</span></a>
        <a class="btn btn--orange" href="<?php echo square_url('/rappel/'); ?>">Être rappelé</a>
      </div>
    </nav>
  </div>
</header>

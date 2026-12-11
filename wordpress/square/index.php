<?php
// Articles, archives, recherche : liste simple dans la mise en page du site.
get_header(); ?>
<main id="contenu" class="square-content">
  <section class="page-hero page-hero--inner section--dark"><div class="container">
    <p class="page-hero__eyebrow"><?php echo is_search() ? 'RECHERCHE' : 'LE FIL SQUARE'; ?></p>
    <h1 class="page-hero__title"><?php echo esc_html(is_home() ? 'Actualités' : wp_strip_all_tags(get_the_archive_title() ?: get_search_query())); ?></h1>
  </div></section>
  <div class="info-body"><div class="container">
    <?php if (have_posts()) : ?>
      <div class="info-cards">
        <?php while (have_posts()) : the_post(); ?>
          <article class="info-card">
            <h2 class="info-card__title"><a href="<?php the_permalink(); ?>"><?php the_title(); ?></a></h2>
            <div class="info-card__text"><?php the_excerpt(); ?></div>
            <div class="wp-block-button"><a class="wp-block-button__link" href="<?php the_permalink(); ?>">Lire <span aria-hidden="true">→</span></a></div>
          </article>
        <?php endwhile; ?>
      </div>
      <?php the_posts_pagination(); ?>
    <?php else : ?>
      <p class="info-block__text">Aucun contenu pour le moment.</p>
    <?php endif; ?>
  </div></div>
  <?php get_template_part('parts/accompagnement'); ?>
</main>
<?php get_footer(); ?>

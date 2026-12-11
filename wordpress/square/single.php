<?php get_header(); ?>
<main id="contenu" class="square-content">
  <?php while (have_posts()) : the_post(); ?>
    <section class="page-hero page-hero--inner section--dark"><div class="container">
      <p class="page-hero__back"><a href="<?php echo square_url('/'); ?>"><span aria-hidden="true">←</span> Accueil</a></p>
      <p class="page-hero__eyebrow"><?php echo esc_html(get_the_date()); ?></p>
      <h1 class="page-hero__title"><?php the_title(); ?></h1>
    </div></section>
    <div class="info-body"><div class="container entry-content"><?php the_content(); ?></div></div>
  <?php endwhile; ?>
  <?php get_template_part('parts/accompagnement'); ?>
</main>
<?php get_footer(); ?>

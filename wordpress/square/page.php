<?php get_header(); ?>
<main id="contenu" class="square-content">
  <?php while (have_posts()) : the_post(); the_content(); endwhile; ?>
  <?php get_template_part('parts/accompagnement'); ?>
</main>
<?php get_footer(); ?>

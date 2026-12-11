<?php get_header(); ?>
<main id="contenu" class="square-content">
  <?php while (have_posts()) : the_post(); the_content(); endwhile; ?>
</main>
<?php get_footer(); ?>

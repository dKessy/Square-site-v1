<?php get_header(); ?>
<main id="contenu" class="square-content">
  <section class="page-hero page-hero--full section--dark" aria-labelledby="page-titre">
    <div class="container">
      <p class="pill">Erreur 404</p>
      <h1 class="page-hero__title" id="page-titre">Cette page s’est perdue<br />dans le nuage.</h1>
      <p class="page-hero__lead">Elle a peut-être été déplacée, ou l’adresse contient une erreur.</p>
      <div class="hero__actions">
        <a class="btn btn--orange btn--lg" href="<?php echo square_url('/'); ?>">Retour à l’accueil <span aria-hidden="true">→</span></a>
        <a class="btn btn--navy btn--lg" href="<?php echo square_url('/support/'); ?>">Contacter le support</a>
      </div>
    </div>
  </section>
</main>
<?php get_footer(); ?>

<?php
// Bandeau jaune commun à toutes les pages intérieures (« Accompagnement » dans la maquette).
$title = get_post_field('post_name') === 'simulation' ? 'Continuer la visite' : 'Un doute ? Parlons-en.';
?>
<section class="accompagnement" aria-labelledby="accompagnement-titre">
  <div class="container">
    <h2 class="accompagnement__title" id="accompagnement-titre"><?php echo esc_html($title); ?></h2>
    <p class="accompagnement__text">Square · <a href="tel:+687270802">+687 27 08 02</a> · <a href="mailto:info@square.nc">info@square.nc</a><br />Lundi–vendredi : 7 h 45–12 h et 13 h–16 h 45 · Nouméa</p>
    <div class="accompagnement__actions">
      <a class="btn btn--orange btn--lg" href="<?php echo square_url('/contact/'); ?>">Nous contacter <span aria-hidden="true">→</span></a>
      <a class="btn btn--navy btn--lg" href="<?php echo square_url('/choisir/'); ?>">Choisir une solution</a>
    </div>
  </div>
</section>

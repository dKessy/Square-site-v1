<?php // Section « Faites-vous rappeler » (bloc court [square_rappel]). ?>
<section class="section rappel" id="rappel" aria-labelledby="rappel-titre">
  <div class="container rappel__inner">
    <div class="rappel__content reveal">
      <p class="eyebrow">On en parle&nbsp;?</p>
      <h2 class="section-title section-title--xl" id="rappel-titre">Votre projet mérite<br />le bon hébergement.</h2>
      <p class="rappel__lead">Laissez vos coordonnées. Un technico-commercial<br />vous rappelle pour trouver la formule qui vous convient.</p>
      <p class="rappel__contact"><a href="tel:+687270802">27 08 02</a> <span aria-hidden="true">·</span> <a href="mailto:info@square.nc">info@square.nc</a></p>
      <p class="rappel__address">5 rue du Maréchal Leclerc<br />Quartier Latin · Nouméa</p>
    </div>

    <form class="callback-form reveal" action="<?php echo esc_url(rest_url('square/v1/rappel')); ?>" method="post" novalidate data-callback-form>
      <h3 class="callback-form__title">Faites-vous rappeler</h3>
      <p class="callback-form__subject" data-subject-label hidden></p>
      <input type="hidden" name="sujet" value="" />
      <p class="sr-only" aria-hidden="true"><label>Ne pas remplir <input type="text" name="site" tabindex="-1" autocomplete="off" /></label></p>

      <div class="field">
        <label for="rappel-nom">Nom ou société</label>
        <input id="rappel-nom" name="nom" type="text" autocomplete="organization" placeholder="Votre nom" required minlength="2" maxlength="120" />
        <p class="field__error" data-error-for="nom" aria-live="polite"></p>
      </div>
      <div class="field">
        <label for="rappel-tel">Téléphone</label>
        <input id="rappel-tel" name="telephone" type="tel" autocomplete="tel" placeholder="Votre numéro de téléphone" required inputmode="tel" maxlength="30" />
        <p class="field__error" data-error-for="telephone" aria-live="polite"></p>
      </div>

      <button class="btn btn--orange btn--block btn--lg" type="submit">Demander un rappel <span aria-hidden="true">→</span></button>
      <p class="callback-form__status" role="status" aria-live="polite" data-form-status></p>
      <p class="callback-form__privacy">Vos coordonnées servent uniquement à vous recontacter.</p>
    </form>
  </div>
</section>

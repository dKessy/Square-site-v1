<footer class="site-footer">
  <div class="container">
    <div class="site-footer__grid">
      <div class="site-footer__brand">
        <a class="site-footer__name" href="<?php echo square_url('/'); ?>">SQUARE</a>
        <p class="site-footer__slogan">Carrément Cloud !</p>
        <p class="site-footer__since">Le cloud calédonien, avec vous depuis 1999.</p>
      </div>
      <div>
        <h2 class="site-footer__title">Héberger</h2>
        <ul class="site-footer__links">
          <li><a href="<?php echo square_url('/lxc/'); ?>">VPS LXC</a></li>
          <li><a href="<?php echo square_url('/site-web/'); ?>">WordPress / PHP</a></li>
          <li><a href="<?php echo square_url('/vm/'); ?>">VPS complet</a></li>
          <li><a href="<?php echo square_url('/sur-mesure/'); ?>">Offre Square sur mesure</a></li>
          <li class="site-footer__extra"><a href="<?php echo square_url('/sources/'); ?>">Sources et conditions</a></li>
        </ul>
      </div>
      <div>
        <h2 class="site-footer__title">Au quotidien</h2>
        <ul class="site-footer__links">
          <li><a href="<?php echo square_url('/mails/'); ?>">E-mails professionnels</a></li>
          <li><a href="<?php echo square_url('/domaines/'); ?>">Noms de domaine</a></li>
          <li><a href="<?php echo square_url('/support/'); ?>">Support technique</a></li>
          <li><a href="<?php echo square_url('/squarecloud/'); ?>">SQUARECLOUD <span aria-hidden="true">↗</span></a></li>
        </ul>
      </div>
      <div>
        <h2 class="site-footer__title"><a href="<?php echo square_url('/contact/'); ?>">Nous contacter</a></h2>
        <ul class="site-footer__links">
          <li><a href="tel:+687270802">27 08 02</a></li>
          <li><a href="mailto:info@square.nc">info@square.nc</a></li>
          <li><a href="<?php echo square_url('/contact/'); ?>">Quartier Latin, Nouméa</a></li>
        </ul>
      </div>
    </div>
    <div class="site-footer__legal">
      <p>© Square · Nouvelle-Calédonie</p>
      <p><a href="<?php echo square_url('/mentions/'); ?>">Mentions légales</a><span aria-hidden="true">·</span><a href="<?php echo square_url('/confidentialite/'); ?>">Politique de confidentialité</a></p>
    </div>
  </div>
</footer>
<?php wp_footer(); ?>
</body>
</html>

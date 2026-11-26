import '@fontsource-variable/inter';
import './styles/main.css';

const page = document.body.dataset.page;

/* ---------- Navigation : lien actif ---------- */
document.querySelectorAll('[data-nav-page]').forEach((link) => {
  if (link.dataset.navPage === page && !link.hash) link.setAttribute('aria-current', 'page');
});
document.querySelectorAll(`[data-hide-on="${page}"]`).forEach((el) => el.remove());

/* ---------- En-tête : ombre au défilement ---------- */
const header = document.querySelector('[data-header]');
const onScroll = () => header?.classList.toggle('is-scrolled', window.scrollY > 8);
onScroll();
window.addEventListener('scroll', onScroll, { passive: true });

/* ---------- Menu mobile ---------- */
const toggle = document.querySelector('[data-nav-toggle]');
const nav = document.querySelector('[data-nav]');
const setMenu = (open) => {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.querySelector('.sr-only').textContent = open ? 'Fermer le menu' : 'Ouvrir le menu';
  nav.classList.toggle('is-open', open);
  document.body.classList.toggle('nav-open', open);
};
toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav?.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
});
window.matchMedia('(min-width: 1025px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

/* ---------- Apparition des blocs au défilement ---------- */
const reveals = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  // Décalage léger entre les éléments d'une même rangée (cartes, offres…)
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    el.style.setProperty('--reveal-delay', `${Math.min(siblings.indexOf(el), 4) * 90}ms`);
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add('is-visible'));
}

/* ---------- Lien SQUARECLOUD (adresse à renseigner) ---------- */
const SQUARECLOUD_URL = ''; // ex. 'https://…' — laissé vide tant que l'adresse n'est pas connue
document.querySelectorAll('[data-squarecloud]').forEach((link) => {
  if (SQUARECLOUD_URL) {
    link.href = SQUARECLOUD_URL;
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    link.href = '/support.html?sujet=Espace%20client%20SQUARECLOUD#rappel';
  }
});

/* ---------- Formulaire de rappel ---------- */
const form = document.querySelector('[data-callback-form]');
if (form) {
  const subjectInput = form.querySelector('input[name="sujet"]');
  const subjectLabel = form.querySelector('[data-subject-label]');
  const status = form.querySelector('[data-form-status]');
  const submit = form.querySelector('button[type="submit"]');

  const setSubject = (value) => {
    if (!value) return;
    subjectInput.value = value;
    subjectLabel.textContent = `Sujet : ${value}`;
    subjectLabel.hidden = false;
  };

  // Sujet transmis par l'adresse (?offre=MICRO2G, ?sujet=Mails…)
  const params = new URLSearchParams(window.location.search);
  setSubject(params.get('offre') ? `Offre ${params.get('offre')}` : params.get('sujet'));

  // Boutons « Déployer un serveur » de la même page : pas de rechargement
  document.querySelectorAll('[data-offre]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      setSubject(`Offre ${btn.dataset.offre}`);
      form.closest('section').scrollIntoView({ behavior: 'smooth' });
      setTimeout(() => form.querySelector('input[name="nom"]').focus({ preventScroll: true }), 500);
    });
  });

  const showErrors = (errors = {}) => {
    form.querySelectorAll('[data-error-for]').forEach((el) => {
      const name = el.dataset.errorFor;
      const input = form.elements[name];
      el.textContent = errors[name] || '';
      input.setAttribute('aria-invalid', errors[name] ? 'true' : 'false');
      if (errors[name]) input.setAttribute('aria-describedby', el.id || (el.id = `erreur-${name}`));
      else input.removeAttribute('aria-describedby');
    });
  };

  const validate = (data) => {
    const errors = {};
    if (data.nom.trim().length < 2) errors.nom = 'Indiquez votre nom ou celui de votre société.';
    if (!/^\+?[\d\s.-]{6,20}$/.test(data.telephone.trim())) errors.telephone = 'Indiquez un numéro de téléphone valide.';
    return errors;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    status.textContent = '';
    status.className = 'callback-form__status';
    const data = Object.fromEntries(new FormData(form));
    const errors = validate(data);
    showErrors(errors);
    if (Object.keys(errors).length) {
      form.elements[Object.keys(errors)[0]].focus();
      return;
    }

    submit.disabled = true;
    try {
      const res = await fetch(form.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) {
        form.reset();
        subjectInput.value = data.sujet || '';
        status.textContent = 'Merci ! Un technico-commercial vous rappelle très vite.';
        status.classList.add('is-success');
      } else if (res.status === 422) {
        showErrors(body.errors);
      } else {
        throw new Error(body.message);
      }
    } catch (err) {
      status.textContent = err?.message || 'Envoi impossible pour le moment. Appelez-nous au 27 08 02.';
      status.classList.add('is-error');
    } finally {
      submit.disabled = false;
    }
  });
}

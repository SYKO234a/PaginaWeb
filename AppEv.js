const navToggle = document.getElementById('navToggle');
const mainNav = document.getElementById('mainNav');

if (navToggle && mainNav) {
    navToggle.addEventListener('click', () => {
        mainNav.classList.toggle('show');
    });
}

const darkBtn = document.getElementById('darkModeBtn');
if (darkBtn) {
    darkBtn.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const status = document.body.classList.contains('dark-mode') ? 'on' : 'off';
        localStorage.setItem('darkmode', status);
        darkBtn.setAttribute('aria-pressed', document.body.classList.contains('dark-mode'));
    });
}
if (localStorage.getItem('darkmode') === 'on') {
    document.body.classList.add('dark-mode');
    if (darkBtn) darkBtn.setAttribute('aria-pressed', true);
}

let registros = JSON.parse(localStorage.getItem('registros_v1')) || [];
const formRegistro = document.getElementById('formRegistro');
const recordsList = document.getElementById('recordsList');
const formMessage = document.getElementById('formMessage');
const btnClear = document.getElementById('btn-clear');

function mostrarRegistros() {
    if (!recordsList) return;
    recordsList.innerHTML = '';
    registros.forEach((r, i) => {
        const card = document.createElement('div'); card.className = 'card';
        card.innerHTML = `<h3>${escapeHtml(r.nombre)}</h3>
      <p><strong>Email:</strong> ${escapeHtml(r.email)}</p>
      <p><strong>Tel:</strong> ${escapeHtml(r.telefono)}</p>
      <p>${escapeHtml(r.nota)}</p>
      <div style="margin-top:8px"><button class="btn secondary" data-i="${i}">Eliminar</button></div>`;
        recordsList.appendChild(card);
    });


    document.querySelectorAll('[data-i]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idx = Number(e.currentTarget.getAttribute('data-i'));
            registros.splice(idx, 1);
            localStorage.setItem('registros_v1', JSON.stringify(registros));
            mostrarRegistros();
        });
    });
}

function escapeHtml(text = '') { return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])); }

if (formRegistro) {
    formRegistro.addEventListener('submit', e => {
        e.preventDefault();
        const nombre = (formRegistro.nombre?.value || '').trim();
        const email = (formRegistro.email?.value || '').trim();
        const telefono = (formRegistro.telefono?.value || '').trim();
        const nota = (formRegistro.nota?.value || '').trim();

        if (nombre.length < 3) {
            formMessage.textContent = 'El nombre es muy corto.';
            formMessage.style.color = '#ff8b8b';
            return;
        }
        if (!email.includes('@')) {
            formMessage.textContent = 'Correo inválido.';
            formMessage.style.color = '#ff8b8b';
            return;
        }

   
        registros.push({ nombre, email, telefono, nota });
        localStorage.setItem('registros_v1', JSON.stringify(registros));
        formMessage.textContent = 'Usuario registrado correctamente ✔';
        formMessage.style.color = '#a6f6c6';
        formRegistro.reset();
        mostrarRegistros();
    });
}

if (btnClear) {
    btnClear.addEventListener('click', () => {
        if (!confirm('¿Borrar todos los registros?')) return;
        registros = [];
        localStorage.setItem('registros_v1', JSON.stringify(registros));
        mostrarRegistros();
        if (formMessage) { formMessage.textContent = 'Lista limpiada.'; formMessage.style.color = '#ffd58b'; }
    });
}

mostrarRegistros();

document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.addEventListener('click', () => {
        const f = btn.dataset.filter;
        document.querySelectorAll('#thumbs img').forEach(img => {
            img.style.display = (f === 'all' || img.dataset.cat === f) ? 'block' : 'none';
        });
    });
});

(function () {
    const track = document.getElementById('carouselTrack');
    if (!track) return;
    const slides = Array.from(track.children);
    const prev = document.querySelector('.carousel-btn.prev');
    const next = document.querySelector('.carousel-btn.next');
    let current = 0;

    function update() {
        const w = track.parentElement.offsetWidth;
        track.style.transform = `translateX(-${current * w}px)`;
    }


    window.addEventListener('resize', update);

    if (next) next.addEventListener('click', () => { current = (current + 1) % slides.length; update(); });
    if (prev) prev.addEventListener('click', () => { current = (current - 1 + slides.length) % slides.length; update(); });


    document.querySelectorAll('#thumbs img').forEach((t, i) => {
        t.addEventListener('click', () => { current = i; update(); });
    });

  
    update();
})();

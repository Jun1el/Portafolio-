(function () {
    function getTheme() {
        var stored = localStorage.getItem('theme');
        if (stored === 'light' || stored === 'dark') return stored;
        return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }

    function applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
    }

    document.addEventListener('DOMContentLoaded', function () {
        applyTheme(getTheme());

        var toggle = document.querySelector('[data-theme-toggle]');
        if (toggle) {
            toggle.addEventListener('click', function () {
                var current = document.documentElement.getAttribute('data-theme') || 'dark';
                var next = current === 'dark' ? 'light' : 'dark';
                applyTheme(next);
            });
        }

        var form = document.getElementById('contacto-form');
        if (form) {
            form.addEventListener('submit', function () {
                var btn = form.querySelector('button[type="submit"]');
                btn.disabled = true;
                btn.classList.add('btn-loading');
                btn.textContent = 'Enviando...';
            });

            var inputs = form.querySelectorAll('.form-control');
            inputs.forEach(function (input) {
                input.addEventListener('blur', function () {
                    if (input.validity.valid && input.value.trim() !== '') {
                        input.classList.add('is-valid');
                        input.classList.remove('is-invalid');
                    } else if (input.value.trim() !== '' && !input.validity.valid) {
                        input.classList.add('is-invalid');
                        input.classList.remove('is-valid');
                    }
                });
            });
        }

        var reveals = document.querySelectorAll('.reveal');
        if (reveals.length > 0 && 'IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('revealed');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -40px 0px'
            });

            reveals.forEach(function (el) {
                observer.observe(el);
            });
        } else {
            reveals.forEach(function (el) {
                el.classList.add('revealed');
            });
        }
    });
})();
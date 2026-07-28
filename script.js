document.addEventListener('DOMContentLoaded', () => {
    // Like
    document.querySelectorAll('.btn-like').forEach(btn => {
        btn.addEventListener('click', () => {
            const span = btn.querySelector('span');
            span.textContent = (parseInt(span.textContent) || 0) + 1;
            btn.style.color = '#ef4444';
            btn.style.transform = 'scale(1.1)';
            setTimeout(() => btn.style.transform = 'scale(1)', 200);
        });
    });

    // Útil
    document.querySelectorAll('.btn-useful').forEach(btn => {
        btn.addEventListener('click', () => {
            const span = btn.querySelector('span');
            span.textContent = (parseInt(span.textContent) || 0) + 1;
            btn.style.color = '#3b82f6';
            btn.style.transform = 'scale(1.1)';
            setTimeout(() => btn.style.transform = 'scale(1)', 200);
        });
    });

    // Tema claro / escuro
    const toggle = document.getElementById('theme-toggle');
    toggle.addEventListener('click', () => {
        document.body.classList.toggle('dark');
        toggle.textContent = document.body.classList.contains('dark') ? '◑' : '◐';
    });
});
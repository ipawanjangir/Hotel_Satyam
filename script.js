
        // Preloader
        window.addEventListener('load', () => {
            setTimeout(() => document.getElementById('preloader').classList.add('hidden'), 1600);
        });

        // Scroll progress
        window.addEventListener('scroll', () => {
            const h = document.documentElement.scrollHeight - window.innerHeight;
            const p = (window.scrollY / h) * 100;
            document.getElementById('scrollProgress').style.width = p + '%';
        });

        // Reveal on scroll
        const revealObserver = new IntersectionObserver((entries) => {
            entries.forEach(e => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    revealObserver.unobserve(e.target);
                }
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

        // Gallery filter
        function filterGallery(cat, btn) {
            document.querySelectorAll('.gallery-tabs button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            document.querySelectorAll('.gallery-item').forEach(item => {
                item.style.display = (cat === 'all' || item.dataset.cat === cat) ? '' : 'none';
            });
        }

        // Lightbox
        document.querySelectorAll('.gallery-item img').forEach(img => {
            img.addEventListener('click', () => {
                document.getElementById('lightboxImg').src = img.src;
                document.getElementById('lightbox').classList.add('open');
            });
        });
        function closeLightbox() { document.getElementById('lightbox').classList.remove('open'); }
        document.getElementById('lightbox').addEventListener('click', e => { if (e.target.id === 'lightbox') closeLightbox(); });

        // Booking → WhatsApp
        function sendBooking(e) {
            e.preventDefault();
            const ci = document.getElementById('checkin').value;
            const co = document.getElementById('checkout').value;
            const g = document.getElementById('guests').value;
            const r = document.getElementById('roomtype').value;
            const msg = `Hello Hotel Satyam, I want to book:%0A%0ARoom: ${r}%0ACheck-in: ${ci}%0ACheck-out: ${co}%0AGuests: ${g}%0A%0APlease confirm availability and direct-booking price.`;
            window.open(`https://wa.me/919826273072?text=${msg}`, '_blank');
            return false;
        }
        function sendContact(e) {
            e.preventDefault();
            const n = document.getElementById('cname').value;
            const p = document.getElementById('cphone').value;
            const d = document.getElementById('cdate').value;
            const m = document.getElementById('cmsg').value;
            const msg = `Hello Hotel Satyam,%0A%0AName: ${n}%0APhone: ${p}%0ACheck-in: ${d}%0AMessage: ${m}`;
            window.open(`https://wa.me/919826273072?text=${msg}`, '_blank');
            return false;
        }
  
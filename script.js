$(function () {

    /* ---------- Active sidebar link ---------- */
    var page = location.pathname.split('/').pop() || 'index.html';
    $('.sidebar .nav-link').each(function () {
        if ($(this).attr('href') === page) $(this).addClass('active');
    });

    /* ---------- Sidebar toggle (mobile) ---------- */
    function closeMenu() {
        $('.sidebar').removeClass('open');
        $('.overlay').removeClass('show');
        $('.menu-btn i').attr('class', 'bi bi-list');
    }
    $('.menu-btn').on('click', function () {
        $('.sidebar').toggleClass('open');
        $('.overlay').toggleClass('show');
        $(this).find('i').attr('class', $('.sidebar').hasClass('open') ? 'bi bi-x-lg' : 'bi bi-list');
    });
    $('.overlay').on('click', closeMenu);

    /* ---------- Page transition ---------- */
    $('a[href$=".html"]').on('click', function (e) {
        var href = $(this).attr('href');
        if (href === page) { e.preventDefault(); closeMenu(); return; }
        e.preventDefault();
        $('body').addClass('leaving');
        setTimeout(function () { window.location.href = href; }, 350);
    });
    $(window).on('pageshow', function () { $('body').removeClass('leaving'); });

    /* ---------- Typing effect ---------- */
    if ($('#typed').length) {
        var words = ['Web Developer', 'Software Engineer', 'UI Designer', 'Freelancer'];
        var w = 0, c = 0, deleting = false;
        (function type() {
            var word = words[w];
            $('#typed').text(word.substring(0, c));
            if (!deleting && c < word.length) { c++; setTimeout(type, 110); }
            else if (!deleting) { deleting = true; setTimeout(type, 1300); }
            else if (c > 0) { c--; setTimeout(type, 55); }
            else { deleting = false; w = (w + 1) % words.length; setTimeout(type, 300); }
        })();
    }

    /* ---------- Scroll reveal + skill bars + counters ---------- */
    function animateCounter($el) {
        var target = +$el.data('count');
        $({ n: 0 }).animate({ n: target }, {
            duration: 2000,
            step: function () { $el.text(Math.floor(this.n)); },
            complete: function () { $el.text(target); }
        });
    }

    var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var $el = $(entry.target);
            $el.addClass('show');
            $el.find('.bar div').each(function () { $(this).css('width', $(this).data('width') + '%'); });
            $el.find('[data-count]').each(function () { animateCounter($(this)); });
            if ($el.is('[data-count]')) animateCounter($el);
            io.unobserve(entry.target);
        });
    }, { threshold: 0.15 });

    $('.reveal').each(function () { io.observe(this); });

    /* ---------- Back to top ---------- */
    $(window).on('scroll', function () {
        $('.to-top').toggleClass('show', $(this).scrollTop() > 400);
    });
    $('.to-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 700);
    });

    /* ---------- Portfolio filter ---------- */
    $('.filters button').on('click', function () {
        $('.filters button').removeClass('active');
        $(this).addClass('active');
        var cat = $(this).data('filter');
        $('.p-item').each(function () {
            var show = cat === 'all' || $(this).data('cat') === cat;
            $(this).stop(true, true)[show ? 'fadeIn' : 'fadeOut'](350);
        });
    });

    /* ---------- Contact form ---------- */
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        var valid = true;
        $(this).find('.form-control').each(function () {
            var val = $.trim($(this).val());
            var bad = !val || ($(this).attr('type') === 'email' && !/^\S+@\S+\.\S+$/.test(val));
            $(this).toggleClass('error', bad);
            if (bad) valid = false;
        });
        if (valid) {
            this.reset();
            $('#formMsg').slideDown(400).delay(4000).slideUp(400);
        }
    });
    $('.form-control').on('input', function () { $(this).removeClass('error'); });
});
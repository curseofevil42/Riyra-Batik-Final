// animasi muncul saat digulir (dilewati kalau browser tidak mendukung)
if ('IntersectionObserver' in window) {
    var pengamat = new IntersectionObserver(function (daftar) {
        daftar.forEach(function (d) {
            if (d.isIntersecting) {
                d.target.classList.add('reveal_in');
                pengamat.unobserve(d.target);
            }
        });
    }, { threshold: 0.12 });
    document.querySelectorAll('.heading_container, .offer_section .box, .food_section .box, .about_section .video_box, .about_section .detail-box, .filo_section .filo_quote, .filo_section .filo_card, .book_section .form_container, .book_section .map_container').forEach(function (el) {
        el.classList.add('reveal');
        pengamat.observe(el);
    });
}

// ukuran busana di kartu katalog: pilihan ikut masuk ke pesan WhatsApp
document.querySelectorAll('.size_options').forEach(function (grup) {
    var link = grup.parentNode.querySelector('.options a');
    var asli = link.getAttribute('href');
    var tombol = grup.querySelectorAll('button');
    tombol.forEach(function (b) {
        b.addEventListener('click', function () {
            tombol.forEach(function (t) { t.setAttribute('aria-pressed', t === b ? 'true' : 'false'); });
            link.setAttribute('href', asli + encodeURIComponent(', ukuran ' + b.textContent));
        });
    });
});

// ukuran di form pesan hanya muncul untuk busana
$('.order_form [name="produk"]').on('change', function () {
    var field = this.form.querySelector('.size_field');
    field.hidden = this.value.indexOf('Busana') !== 0;
});

// form pesan: isi form dikirim lewat WhatsApp
document.querySelectorAll('.order_form').forEach(function (form) {
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        var baris = ['Halo Riyra Batik & Boutique, saya ingin memesan.'];
        [['nama', 'Nama'], ['wa', 'No. WhatsApp'], ['email', 'Email'], ['produk', 'Produk'], ['ukuran', 'Ukuran'], ['tanggal', 'Tanggal']].forEach(function (f) {
            var el = form.elements[f[0]];
            if (el && el.value && !el.closest('[hidden]')) baris.push(f[1] + ': ' + el.value);
        });
        window.location.href = 'https://wa.me/6281809397750?text=' + encodeURIComponent(baris.join('\n'));
    });
});

// to get current year
function getYear() {
    var currentDate = new Date();
    var currentYear = currentDate.getFullYear();
    document.querySelector("#displayYear").innerHTML = currentYear;
}

getYear();


// isotope js
$(window).on('load', function () {
    $('.filters_menu li').click(function () {
        $('.filters_menu li').removeClass('active');
        $(this).addClass('active');

        var data = $(this).attr('data-filter');
        $grid.isotope({
            filter: data
        })
    });

    var $grid = $(".grid").isotope({
        itemSelector: ".all",
        percentPosition: false,
        masonry: {
            columnWidth: ".all"
        }
    })
});

// nice select
$(document).ready(function() {
    $('select').niceSelect();
  });


// client section owl carousel
$(".client_owl-carousel").owlCarousel({
    loop: true,
    margin: 0,
    dots: false,
    nav: true,
    navText: [],
    autoplay: true,
    autoplayHoverPause: true,
    navText: [
        '<i class="fa fa-angle-left" aria-hidden="true"></i>',
        '<i class="fa fa-angle-right" aria-hidden="true"></i>'
    ],
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});

// welcome popup: muncul sekali per kunjungan
$(window).on('load', function () {
    var show = function () { $('#welcomeModal').modal('show'); };
    try {
        if (!sessionStorage.getItem('welcomeShown')) {
            sessionStorage.setItem('welcomeShown', '1');
            setTimeout(show, 800);
        }
    } catch (e) {
        setTimeout(show, 800);
    }
});

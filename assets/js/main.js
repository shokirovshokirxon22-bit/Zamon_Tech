// ZamonTech - sayt skripti

document.addEventListener('DOMContentLoaded', function () {

    // ---------- Navbar va "tepaga" tugmasi ----------
    var menyu = document.querySelector('.menyu-panel');
    var tepagaTugma = document.getElementById('tepagaTugma');

    function skrollniTekshir() {
        var joy = window.scrollY;

        if (menyu) {
            menyu.classList.toggle('soyali', joy > 10);
        }

        if (tepagaTugma) {
            tepagaTugma.classList.toggle('korinadi', joy > 400);
        }
    }

    window.addEventListener('scroll', skrollniTekshir);
    skrollniTekshir();

    if (tepagaTugma) {
        tepagaTugma.addEventListener('click', function () {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }


    // ---------- Slaydlar o'zi aylanib turadi ----------
    var boshSlayd = document.getElementById('boshSlayd');

    if (boshSlayd) {
        var slaydShou = new bootstrap.Carousel(boshSlayd, {
            interval: 4500,
            pause: false,
            ride: 'carousel',
            wrap: true
        });
        slaydShou.cycle();
    }

    var fikrSlayder = document.getElementById('fikrSlayder');

    if (fikrSlayder) {
        var fikrlar = new bootstrap.Carousel(fikrSlayder, {
            interval: 6000,
            pause: 'hover',
            ride: 'carousel',
            wrap: true
        });
        fikrlar.cycle();
    }


    // ---------- Elementlar ekranga kirganda silliq chiqadi ----------
    var elementlar = document.querySelectorAll('.paydo');

    if ('IntersectionObserver' in window) {
        var kuzatuvchi = new IntersectionObserver(function (royxat) {
            royxat.forEach(function (yozuv) {
                if (yozuv.isIntersecting) {
                    yozuv.target.classList.add('korindi');
                    kuzatuvchi.unobserve(yozuv.target);
                }
            });
        }, { threshold: 0.12 });

        elementlar.forEach(function (el) {
            kuzatuvchi.observe(el);
        });
    } else {
        elementlar.forEach(function (el) {
            el.classList.add('korindi');
        });
    }


    // ---------- Raqamlar sanab chiqadi (60+, 35, 5 yil) ----------
    var raqamlar = document.querySelectorAll('[data-son]');

    if (raqamlar.length && 'IntersectionObserver' in window) {
        var sanagich = new IntersectionObserver(function (royxat) {
            royxat.forEach(function (yozuv) {
                if (!yozuv.isIntersecting) {
                    return;
                }

                var el = yozuv.target;
                var oxiri = parseInt(el.dataset.son, 10);
                var belgi = el.dataset.belgi || '';
                var boshi = null;

                function qadam(vaqt) {
                    if (!boshi) {
                        boshi = vaqt;
                    }

                    var nisbat = Math.min((vaqt - boshi) / 1400, 1);
                    el.textContent = Math.floor(oxiri * nisbat) + belgi;

                    if (nisbat < 1) {
                        requestAnimationFrame(qadam);
                    }
                }

                requestAnimationFrame(qadam);
                sanagich.unobserve(el);
            });
        }, { threshold: 0.6 });

        raqamlar.forEach(function (r) {
            sanagich.observe(r);
        });
    }


    // ---------- Qilingan ishlar: filtr ----------
    var filtrTugmalar = document.querySelectorAll('[data-filtr]');

    filtrTugmalar.forEach(function (tugma) {
        tugma.addEventListener('click', function () {
            filtrTugmalar.forEach(function (t) {
                t.classList.remove('active');
            });

            tugma.classList.add('active');
            var tanlangan = tugma.dataset.filtr;

            document.querySelectorAll('.ish-element').forEach(function (element) {
                var korsatish = tanlangan === 'all' || element.dataset.turi === tanlangan;
                element.classList.toggle('d-none', !korsatish);
            });
        });
    });


    // ---------- Qilingan ishlar: modal oyna ----------
    var ishOyna = document.getElementById('ishOyna');

    if (ishOyna) {
        ishOyna.addEventListener('show.bs.modal', function (hodisa) {
            var malumot = hodisa.relatedTarget.dataset;

            ishOyna.querySelector('.modal-title').textContent = malumot.nom;
            ishOyna.querySelector('.modal-rasm').src = malumot.rasm;
            ishOyna.querySelector('.modal-rasm').alt = malumot.nom;
            ishOyna.querySelector('.modal-turi').textContent = malumot.turi;
            ishOyna.querySelector('.modal-tavsif').textContent = malumot.tavsif;
            ishOyna.querySelector('.modal-texnologiya').textContent = malumot.texnologiya;
            ishOyna.querySelector('.modal-muddat').textContent = malumot.muddat;
        });
    }


    // ---------- Formalar: tekshirish va xabar chiqarish ----------
    var xabar = document.getElementById('muvaffaqiyatXabar');

    function formaniYubor(forma) {
        if (!forma) {
            return;
        }

        forma.addEventListener('submit', function (hodisa) {
            hodisa.preventDefault();

            if (!forma.checkValidity()) {
                hodisa.stopPropagation();
                forma.classList.add('was-validated');
                return;
            }

            if (xabar) {
                bootstrap.Toast.getOrCreateInstance(xabar, { delay: 5000 }).show();
            }

            forma.reset();
            forma.classList.remove('was-validated');
        });
    }

    formaniYubor(document.getElementById('buyurtmaForma'));
    formaniYubor(document.getElementById('aloqaForma'));


    // ---------- Telefon raqami +998 formatida yoziladi ----------
    var telefon = document.getElementById('tel');

    if (telefon) {
        telefon.addEventListener('input', function () {
            var raqam = telefon.value.replace(/\D/g, '');

            if (raqam.indexOf('998') === 0) {
                raqam = raqam.slice(3);
            }

            raqam = raqam.slice(0, 9);
            var natija = '+998';

            if (raqam.length > 0) {
                natija += ' ' + raqam.slice(0, 2);
            }
            if (raqam.length > 2) {
                natija += ' ' + raqam.slice(2, 5);
            }
            if (raqam.length > 5) {
                natija += ' ' + raqam.slice(5, 7);
            }
            if (raqam.length > 7) {
                natija += ' ' + raqam.slice(7, 9);
            }

            telefon.value = raqam.length ? natija : '';
        });
    }
});

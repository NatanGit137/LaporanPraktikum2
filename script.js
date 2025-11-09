// 1) Toggle jawaban per soal saat judul diklik (pakai class 'hidden')
var judulSoal = document.querySelectorAll(".soal-title");
for (var i = 0; i < judulSoal.length; i++) {
    judulSoal[i].addEventListener("click", function() {
        var jaw = this.nextElementSibling;
        // konfirmasi sederahana, seperti instruksi
        var pilih = confirm("Apakah kamu ingin menyembunyikan teks di bawahnya?");
        if (pilih) {
            // sembunyikan dengan menambahkan class hidden
            if (!jaw.classList.contains("hidden")) {
                jaw.classList.add("hidden");
            }
        } else {
            // jika tidak, pastikan tampil
            if (jaw.classList.contains("hidden")) {
                jaw.classList.remove("hidden");
            }
        }
    });
}

// 2) Tombol: Sembunyikan Atau Tampilkan semua jawaban sekaligus
var toggleAllBtn = document.getElementById("toggleAllBtn");
toggleAllBtn.addEventListener("click", function() {
    var semuaJawab = document.querySelectorAll(".jawaban");
    // cek apakah ada yang masih terlihat
    var adaTerlihat = false;
    for (var j = 0; j < semuaJawab.length; j++) {
        if (!semuaJawab[j].classList.contains("hidden")) {
            adaTerlihat = true;
            break;
        }
    }

    if (adaTerlihat) {
        // sembunyikan semua
        for (var k = 0; k < semuaJawab.length; k++) {
            semuaJawab[k].classList.add("hidden");
        }
        toggleAllBtn.textContent = "Tampilkan Semua Jawaban";
    } else {
        // tampilkan semua
        for (var k2 = 0; k2 < semuaJawab.length; k2++) {
            semuaJawab[k2].classList.remove("hidden");
        }
        toggleAllBtn.textContent = "Sembunyikan Semua Jawaban";
    }
});

// 3) Tombol ubah mode tampilan
var modeBtn = document.getElementById("modeBtn");
modeBtn.addEventListener("click", function() {
    var b = document.body;
    if (b.classList.contains("mode-berantakan")) {
        b.classList.remove("mode-berantakan");
        modeBtn.textContent = "Ubah ke Mode Berantakan";
    } else {
        b.classList.add("mode-berantakan");
        modeBtn.textContent = "Ubah ke Mode Rapi";
    }
});

function submitMain() {
    const nama = document.getElementById('nama-main').value.trim();
    const email = document.getElementById('email-main').value.trim();
    const pesan = document.getElementById('pesan-main').value.trim();

    alert(`Nama: ${nama}\nEmail: ${email}\nPesan: ${pesan}`);
    return false;
}

function submitBiodata() {
    const nama = document.getElementById('nama').value.trim();
    const alamat = document.getElementById('alamat').value.trim();
    const jk = document.querySelector('input[name="jk"]:checked');
    const jenisKelamin = jk ? jk.value : 'Belum dipilih';

    alert(`Nama: ${nama}\nAlamat: ${alamat}\nJenis Kelamin: ${jenisKelamin}`);
    return false;
}

function submitAbout() {
    const nama = document.getElementById('nama-about').value.trim();
    const pesan = document.getElementById('pesan-about').value.trim();

    alert(`Nama: ${nama}\nPesan: ${pesan}`);
    return false;
}

function submitHobby() {
    const pilihan = Array.from(document.querySelectorAll('input[name="hobi"]:checked')).map(input => input.value);
    const hasil = pilihan.length > 0 ? pilihan.join(', ') : 'Tidak ada hobi yang dipilih.';

    alert(`Hobi yang dipilih:\n${hasil}`);
    return false;
}

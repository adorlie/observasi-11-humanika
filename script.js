function login() {
    const nama = document.getElementById("namaSiswa").value;
    const foto = document.getElementById("fotoSiswa").files[0];

    if (nama === "" || !foto) {
        alert("Nama dan foto wajib diisi!");
        return;
    }

    const reader = new FileReader();
    reader.onload = function () {
        document.getElementById("tampilNama").innerText = "Nama: " + nama;
        document.getElementById("tampilFoto").src = reader.result;

        document.getElementById("loginPage").style.display = "none";
        document.getElementById("mainPage").style.display = "block";
    };
    reader.readAsDataURL(foto);
}

function logout() {
    document.getElementById("mainPage").style.display = "none";
    document.getElementById("logoutPage").style.display = "flex";
}

function kembaliLogin() {
    document.getElementById("logoutPage").style.display = "none";
    document.getElementById("loginPage").style.display = "flex";
}

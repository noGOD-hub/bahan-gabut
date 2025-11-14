const cube = document.getElementById('myCube');
const resetButton = document.getElementById('resetButton');

let isDragging = false;
let startX, startY;
let currentRotX = 0; 
let currentRotY = 0; 

// Fungsi inti untuk menerapkan transformasi CSS
function updateCubeRotation() {
    // Menggunakan template string untuk menyusun properti CSS transform
    cube.style.transform = `rotateX(${currentRotX}deg) rotateY(${currentRotY}deg)`;
}

// 1. Mouse Down (Awal menarik)
cube.addEventListener('mousedown', (e) => {
    isDragging = true;
    cube.classList.add('grabbing');
    startX = e.clientX;
    startY = e.clientY;
    e.preventDefault(); 
});

// 2. Mouse Move (Sedang menarik)
document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;

    const deltaX = e.clientX - startX;
    const deltaY = e.clientY - startY;

    // Menghitung rotasi baru
    currentRotY += deltaX * 0.5; // Rotasi sumbu Y (horizontal)
    currentRotX -= deltaY * 0.5; // Rotasi sumbu X (vertikal)

    startX = e.clientX;
    startY = e.clientY;

    updateCubeRotation();
});

// 3. Mouse Up (Melepas tarikan)
document.addEventListener('mouseup', () => {
    isDragging = false;
    cube.classList.remove('grabbing');
});

// Event Listener untuk Tombol Reset
resetButton.addEventListener('click', () => {
    currentRotX = 0;
    currentRotY = 0;
    updateCubeRotation();
});

// Atur posisi awal saat halaman dimuat
updateCubeRotation();
// ... KODE LAMA JavaScript di bagian atas ...

// Mengambil elemen tombol baru
const randomButton = document.getElementById('randomButton'); // BARIS KODE BARU

// Fungsi untuk menghasilkan angka acak antara min dan max
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Fungsi untuk memutar kubus ke posisi acak
function rotateRandomly() {
    // Menghasilkan rotasi acak antara -1800 derajat hingga 1800 derajat (5 putaran penuh)
    currentRotX = getRandomInt(-1800, 1800);
    currentRotY = getRandomInt(-1800, 1800);
    
    // Perubahan: Menambahkan transisi yang lebih panjang dan mulus untuk efek putaran acak
    cube.style.transition = 'transform 2s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    
    updateCubeRotation();
    
    // Setelah animasi selesai, kembalikan transisi ke nilai cepat untuk drag mouse
    setTimeout(() => {
        cube.style.transition = 'transform 0.1s ease-out';
    }, 2000);
}

// Event Listener untuk Tombol Random
randomButton.addEventListener('click', rotateRandomly); // BARIS KODE BARU

// ... KODE LAMA JavaScript di bagian bawah ...
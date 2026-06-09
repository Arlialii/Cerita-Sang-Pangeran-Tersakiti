// State / Status Awal Game
let currentPartNumber = 1; // Dimulai dari Part 1
let currentSceneIndex = 0; // Dimulai dari Scene 1 (index 0)
let playerLives = 3;       // Total nyawa pangeran

// Mengambil Elemen DOM HTML
const sceneImage = document.getElementById("scene-image");
const storyText = document.getElementById("story-text");
const quizOptionsContainer = document.getElementById("quiz-options");
const btnNext = document.getElementById("btn-next");
const livesDisplay = document.getElementById("nyawa");
const chapterTitleDisplay = document.getElementById("chapter-title");

// Fungsi Otomatis yang Berjalan saat Halaman Selesai Dimuat
window.onload = () => {
    loadScene();
};

// Fungsi Utama Memuat Gambar dan Teks Adegan
function loadScene() {
    const currentPartKey = "part" + currentPartNumber;
    const partData = storyData[currentPartKey];
    const sceneData = partData[currentSceneIndex];

    // Update Judul Bab di Atas
    if (chapterTitleDisplay) {
        chapterTitleDisplay.textContent = `Bagian ${currentPartNumber} - Adegan ${currentSceneIndex + 1}`;
    }

    // Efek Suara Klik (Aman dari Crash)
    const audioClick = document.getElementById("audio-click");
    if (audioClick) {
        audioClick.play().catch(() => console.log("Audio klik menunggu interaksi user"));
    }

    // Update Konten Visual & Narasi Cerita
    if (sceneImage) sceneImage.src = sceneData.image;
    if (storyText) storyText.textContent = sceneData.text;

    // Trigger Animasi Lembaran Buku Kuno (Fade In)
    if (sceneImage && storyText) {
        sceneImage.classList.remove("fade-in");
        storyText.classList.remove("fade-in");
        void sceneImage.offsetWidth; // Mengulang render animasi
        sceneImage.classList.add("fade-in");
        storyText.classList.add("fade-in");
    }

    // Cek Apakah Adegan Ini Berupa Cerita Biasa atau Kuis Pilihan Ganda
    if (sceneData.type === "quiz") {
        setupQuiz(sceneData);
    } else {
        setupStory();
    }
}

// Pengaturan Tampilan Adegan Cerita Biasa
function setupStory() {
    if (quizOptionsContainer) quizOptionsContainer.classList.add("hidden");
    if (btnNext) btnNext.classList.remove("hidden");
}

// Pengaturan Tampilan Adegan Kuis
function setupQuiz(sceneData) {
    if (btnNext) btnNext.classList.add("hidden"); // Sembunyikan tombol 'Lanjut'
    if (quizOptionsContainer) {
        quizOptionsContainer.classList.remove("hidden");
        quizOptionsContainer.innerHTML = ""; // Bersihkan tombol kuis sebelumnya
    }
    
    // Membuat Tombol Pilihan Secara Dinamis
    sceneData.options.forEach((option, index) => {
        const btn = document.createElement("button");
        btn.className = "quiz-btn";
        btn.textContent = option;
        btn.onclick = () => onSelectAnswer(index, sceneData.correctAnswer);
        quizOptionsContainer.appendChild(btn);
    });
}

// Logika Ketika User Memilih Jawaban Kuis
function onSelectAnswer(selectedIndex, correctIndex) {
    const isCorrect = checkAnswer(selectedIndex, correctIndex);
    const canProceed = handleQuizConsequence(isCorrect);

    if (canProceed) {
        nextScene(); // Jika benar, otomatis lanjut ke adegan berikutnya
    } else {
        // Jika salah, kurangi nyawa pangeran
        playerLives--;
        if (livesDisplay) livesDisplay.textContent = playerLives;
        
        // Logika Game Over jika nyawa habis
        if (playerLives <= 0) {
            alert("GAME OVER! Pangeran gugur dalam tugas. Mengulang perjalanan dari awal istana...");
            playerLives = 3;
            currentPartNumber = 1;
            currentSceneIndex = 0;
            if (livesDisplay) livesDisplay.textContent = playerLives;
            loadScene();
        }
    }
}

// Logika Perpindahan Adegan & Perpindahan Part Otomatis
function nextScene() {
    const currentPartKey = "part" + currentPartNumber;
    const partData = storyData[currentPartKey];
    
    // Jika masih ada scene tersisa di part yang sama
    if (currentSceneIndex < partData.length - 1) {
        currentSceneIndex++;
        loadScene();
    // ... kode sebelumnya ...

    } else {
        // Jika scene sudah habis (Mencapai Scene 4), naikkan ke Part berikutnya
        if (currentPartNumber < 6) {
            alert(`Selamat! Sayang berhasil menyelesaikan Bagian ${currentPartNumber} 🥰. Baca terus yah chapter selanjutnya sayang bela ❤️`);
            currentPartNumber++; // Naik ke part selanjutnya (Misal dari 1 ke 2, dst)
            currentSceneIndex = 0; // Reset ke scene 1
            loadScene();
        } else {
            // --- KODE BARU UNTUK MEMUTAR VICTORY.MP3 ---
            const audioVictory = document.getElementById("audio-victory");
            if (audioVictory) {
                // Set volume jika perlu (opsional), 1.0 adalah maksimal
                audioVictory.volume = 1.0; 
                audioVictory.play().catch(() => console.log("Audio victory diblokir browser"));
            }
            // -------------------------------------------
            
            // Jika sudah menyelesaikan Part 6 Scene 4
            alert("Yeayy dah Tamat sayanggg! Makasih sayang udah baca cerita ini sampai habis, Cinta bgt sama bini aku Bella. Love you sayang ❤️😍.");
            // Opsional: Anda bisa mengarahkan user kembali ke menu utama di sini
        }
    }
}

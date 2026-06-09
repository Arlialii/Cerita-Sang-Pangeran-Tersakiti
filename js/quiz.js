// Mengecek apakah jawaban yang dipilih benar
function checkAnswer(selectedIndex, correctIndex) {
    return selectedIndex === correctIndex;
}

function handleQuizConsequence(isCorrect) {
    if (isCorrect) {
        document.getElementById("audio-success").play();
        alert("Jawaban Sayang Benar ❤️😍.");
        return true; // Boleh lanjut ke scene berikutnya
    } else {
        document.getElementById("audio-wrong").play();
        alert("Jawaban Sayang Salah! Pasti gk sayang ali 🥺😕");
        return false; // Tidak lanjut/kurangi nyawa
    }
}
// Database Cerita Lengkap (Part 1 - Part 6)
const storyData = {
    part1: [
        {
            type: "story",
            image: "images/part1/scene1.png",
            text: "Seorang Pangeran bernama ALI mendapati kabar bahwa sang Ratu yang ia cintai bernama Bella disandra di sebuah kastilyang di jaga oleh seekor naga Kuno yang sangat berbahaya."
        },
        {
            type: "story",
            image: "images/part1/scene2.png",
            text: "Pangeran bersiap meninggalkan istana emasnya. Dengan pedang leluhur di genggamannya, ia bersumpah tidak akan kembali sebelum berhasil menemukan Ratu Bella."
        },
        {
            type: "story",
            image: "images/part1/scene3.png",
            text: "Dengan iring-iringan rakyat, sang pangeran dengan kuda kesayangannya pergi keluar istananya untuk masuk ke dalam Hutan Terlarang yang gelap dan dipenuhi kabut tebal beracun."
        },
        {
            type: "quiz",
            image: "images/part1/scene4.png",
            text: "Di dalam perjalanannya, Pangeran Ali terus melangkah maju memasuki hutan kabut yang menyeramkan itu. Dengan tekad dan cinta yang begitu besar, pangeran Ali sudah siap mengorbankan nyawanya demi Putri Bella. QUIZ : 'Siapa nama pangeran yang rela berkorban untuk Putri Bella?'",
            options: ["Mantan mu", "Ali", "Cowok mu"],
            correctAnswer: 1 // Indeks 1 melambangkan "Sungai" (selalu mengalir/berjalan)
        }
    ],
    part2: [
        {
            type: "story",
            image: "images/part2/scene1.png",
            text: "Pangeran Ali menemukan sebuah arsitektur batu yang aneh karena berbentuk seperti isi Hati Bella yang rumit. Namun karena sudah terbiasa melihat tingkah Ratu bela jadi pangeran Ali bisa melewati teka-teki tersebut."
        },
        {
            type: "story",
            image: "images/part2/scene2.png",
            text: "Tak jauh dari teka-teki gerbang sebelumya pangeran ali bertemu peri kecil yang bernama rara. peri kecil tersebut memiliki kompas ajaib yang bisa mengetahui lokasi putri bela dan apakah bela suka atau tidak sama pangeran ALI. Namun pangeran harus menjawab pertanyaan dari peri dan akhirnya dapat dijawab oleh pangeran."
        },
        {
            type: "story",
            image: "images/part2/scene3.png",
            text: "Setelah menjawab teka-teki dari peri rara, pangeran ali kecewa melihat bella yang ternyata sudah memiliki pacar dan putri bela sangat mencintai pacarnya. Namun pangeran ali heran mengapa putri bela terus memberi harapan pada dirinya."
        },
        {
            type: "quiz",
            image: "images/part2/scene4.png",
            text: "Namun karena rasa cintanya yang begitu besar, pangeran Ali pun tetap melanjutkan perjalanannya untuk menyelamatkan putri bela dan mendapatkan hatinya untuk dirinya sendiri. QUIZ : 'Seberapa besar cinta pangeran ali untuk putri bela?'",
            options: ["Sebesar Dunia", "Sebesar Semesta", "Tak Terhingga besarnya"],
            correctAnswer: 2 // Jawaban benar: 5 Tetes
        }
    ],
    part3: [
        {
            type: "story",
            image: "images/part3/scene1.png",
            text: "Karena masih kecewa dengan sifat putri Bela yang suka selingkuh dan mempermainkan hati Pria, pangeran ali terus berjalan dan tanpa sadar memasuki Lembah keputusasaan."
        },
        {
            type: "story",
            image: "images/part3/scene2.png",
            text: "Setelah lama menyusuri lembah, pangeran Ali mendengar suara seseorang memanggil yang ternyata itu adalah penyihir legendaris yang bernama penyihir Wahyu atau biasa di panggil Penyihiw W yang memanggilnya ke tempat persembunyiannya."
        },
        {
            type: "story",
            image: "images/part3/scene3.png",
            text: "Setelah bertemu sang penyihir agung, ali bercerita kejadian awal dia ingin menyelamatkan sang putri bela dan juga sedikit curhat tentang perasaan kecewa sang pangeran terhadap putri bela yang seperti diketahui sebelumnya. penyihiw W pun memberi sedikit saran kepadanya agar menyemangati Pangeran Ali."
        },
        {
            type: "quiz",
            image: "images/part3/scene4.png",
            text: "Penyihir W pun sedikit tersentuh atas kisah Pilu sang pangeran setia yang malangnya harus kecintaan dengan sang putri bela dan kemudian menghadiahkan ramuan pemain agar dia kebal dari sakit hati. QUIZ : 'Mengapa Pangeran Ali Tidak Menyerah Saja?'",
            options: ["Karena bodoh", "Karena cinta sejati tidak mengenal kata menyerah", "Karena Dia main main"],
            correctAnswer: 1 // Jawaban benar: Simbol Bulan Sabit
        }
    ],
    part4: [
        {
            type: "story",
            image: "images/part4/scene1.png",
            text: "Pangeran tiba di gerbang luar kastil tua milik sang naga. Tempat ini dijaga ketat oleh monster-monster kecil anak buah naga. Namun dengan tekad dan cintanya kepada Bela pangeran Ali berhasil melaluinya."
        },
        {
            type: "story",
            image: "images/part4/scene2.png",
            text: "Pangeran Ali pun mendapati bahwa pintu tergembok oleh gembok sihir dan pangeran berusaha untuk membuka gembok tersebut."
        },
        {
            type: "story",
            image: "images/part4/scene3.png",
            text: "Dengan cekatan pangeran ali pun bergegas membuka kode tersebut dengan fokus yang luar biasa dan pengetahuan yang di miliknya."
        },
        {
            type: "quiz",
            image: "images/part4/scene4.png",
            text: "Dan tiba pada bagian akhir dari jawaban kode tersebut, pangeran ali agak kesulitan menjawabnya. QUIZ : 'Untuk membantu pangeran Ali silahkan jawab : Apa Tipe perempuan kesukaan pangeran Ali'",
            options: ["Dilihat dari badannya", "Dilihat dari hatinya", "Dilihat dari wajahnya"],
            correctAnswer: 1 // Jawaban benar: Elemen Cahaya Murni
        }
    ],
    part5: [
        {
            type: "story",
            image: "images/part5/scene1.png",
            text: "GERBANG TERBUKA! Naga raksasa penguasa kegelapan bangkit dari tidurnya dan langsung mengaum keras menatap tajam ke arah Pangeran!"
        },
        {
            type: "story",
            image: "images/part5/scene2.png",
            text: "Naga tersebut menyemburkan kobaran api yang dahsyat! Berkat Ramuan Pelindung Api, Pangeran mampu menembus kobaran api tersebut tanpa terluka."
        },
        {
            type: "story",
            image: "images/part5/scene3.png",
            text: "Pertempuran berlangsung sangat epik! Pangeran melompat tinggi memijat reruntuhan batu, bersiap menghujamkan pedangnya ke dada sang naga."
        },
        {
            type: "quiz",
            image: "images/part5/scene4.png",
            text: "Naga membuka mulutnya untuk semburan kedua. Di manakah titik kelemahan fatal naga yang harus ditebas Pangeran sekarang juga?",
            options: ["...", "Dimana aja boleh asal bela yang pilih", "..."],
            correctAnswer: 1 // Jawaban benar: Sisik Merah di Jantungnya
        }
    ],
    part6: [
        {
            type: "story",
            image: "images/part6/scene1.png",
            text: "Naga itu mengerang keras lalu tumbang menjadi abu. Di balik reruntuhan singgasana, Pangeran akhirnya menemukan Ratu Bella yang anggun dan berwajah sangat cantik."
        },
        {
            type: "story",
            image: "images/part6/scene2.png",
            text: "Mereka kembali ke kerajaan dengan kemenangan besar. Upacara pernikahan yang sangat megah digelar, menyatukan cinta Pangeran dan Ratu Bella."
        },
        {
            type: "story",
            image: "images/part6/scene3.png",
            text: "Waktu berlalu, kebahagiaan mereka semakin lengkap saat mereka dikaruniai seorang anak yang lucu sebagai penerus takhta kerajaan."
        },
        {
            type: "story",
            image: "images/part6/scene4.png",
            text: "Kini, Pangeran dan Ratu Bella bersama-sama memimpin kerajaan dengan penuh kebijaksanaan, membawa kedamaian dan kebahagiaan abadi bagi seluruh rakyat."
        }
    ]
};
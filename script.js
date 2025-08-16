document.addEventListener('DOMContentLoaded', () => {
    const songList = document.getElementById('song-list');
    const audioPlayer = document.getElementById('audio-player');
    const currentSongTitle = document.getElementById('current-song-title');

    const songs = [
        { title: 'La Cinta Rosa', artist: 'Lucio Battisti', src: 'music/La Cinta Rosa _ Lucio Battisti - Letra 🍁 - Amantes Music.mp3' },
        { title: 'URUS BLUE', artist: 'BLESSD', src: 'music/URUS BLUE  🔵    BLESSD ( TRINIDAD BENDITA ) - BLESSD EL BENDITO 💙.mp3' },
        { title: 'ELECTROLIBONBON', artist: 'Kris R.', src: 'music/KRIS R - ELECTROLIBONBON 🍭 (VIDEO OFICIAL) - Kris R..mp3' },
        { title: 'SISAS NADA REMIX', artist: 'TURY, Ryan Castro, Blessd, Kris R', src: 'music/TURY, Ryan Castro, Blessd, Kris R - SISAS NADA REMIX (Video Oficial) - Ryan Castro.mp3' },
        { title: 'BALCONCITO', artist: 'Blessd', src: 'music/BALCONCITO - Blessd.mp3' },
        { title: 'Mi Estilo De Vida 2', artist: 'Nejo Ft. Myke Towers, Kenai, Rauw Alejandro, Arcangel, Nengo Flow y Miky Woodz', src: 'music/Nejo Ft. Myke Towers Kenai Rauw Alejandro Arcangel Nengo Flow y Miky Woodz - Mi Estilo De Vida 2 - TRAP Al DIA 2020.mp3' },
        { title: 'JOKER', artist: 'BLESSD ❌ KRIS R', src: 'music/JOKER  BLESSD ❌ KRIS R  ( TRINIDAD BENDITA ) - BLESSD EL BENDITO 💙.mp3' },
        { title: 'MUÑECA DE URBA', artist: 'KRIS R ❌ DEI V', src: 'music/KRIS R ❌ DEI V - MUÑECA DE URBA 🍓(VIDEO OFICIAL) - Kris R..mp3' },
        { title: 'COSITAS', artist: 'KRIS R ❌ BLESSD', src: 'music/KRIS R ❌ BLESSD - COSITAS 🍬 - Kris R..mp3' },
        { title: 'NEW YORK', artist: 'BLESSD', src: 'music/NEW YORK 🗽  BLESSD  ( TRINIDAD BENDITA ) - BLESSD EL BENDITO 💙.mp3' }
    ];

    songs.forEach((song, index) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${song.title} - ${song.artist}`;
        listItem.addEventListener('click', () => {
            playSong(song);
        });
        songList.appendChild(listItem);
    });

    function playSong(song) {
        audioPlayer.src = song.src;
        currentSongTitle.textContent = `${song.title} - ${song.artist}`;
        audioPlayer.play();
    }
});
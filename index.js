const songsArray = [
    {
        "id": "trk_01",
        "name": "Death Bed",
        "artist": "Powfu",
        "album": "POEMS OF THE PAST",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/death-bed.jpg",
        "genre": "Lo-Fi Hip Hop",
        "year": 2020,
        "audioUrl": "https://samplesongs.netlify.app/Death%20Bed.mp3"
    },
    {
        "id": "trk_02",
        "name": "Bad Liar",
        "artist": "Imagine Dragons",
        "album": "Origins",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/bad-liar.jpg",
        "genre": "Alternative Pop",
        "year": 2018,
        "audioUrl": "https://samplesongs.netlify.app/Bad%20Liar.mp3"
    },
    {
        "id": "trk_03",
        "name": "Faded",
        "artist": "Alan Walker",
        "album": "Different World",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/faded.jpg",
        "genre": "Electronic",
        "year": 2015,
        "audioUrl": "https://samplesongs.netlify.app/Faded.mp3"
    },
    {
        "id": "trk_04",
        "name": "Hate Me",
        "artist": "Ellie Goulding",
        "album": "Brightest Blue",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/hate-me.jpg",
        "genre": "Pop",
        "year": 2019,
        "audioUrl": "https://samplesongs.netlify.app/Hate%20Me.mp3"
    },
    {
        "id": "trk_05",
        "name": "Solo",
        "artist": "Clean Bandit",
        "album": "What Is Love?",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/solo.jpg",
        "genre": "Dance Pop",
        "year": 2018,
        "audioUrl": "https://samplesongs.netlify.app/Solo.mp3"
    },
    {
        "id": "trk_06",
        "name": "Without Me",
        "artist": "Halsey",
        "album": "Manic",
        "coverUrl": "https://samplesongs.netlify.app/album-arts/without-me.jpg",
        "genre": "Pop",
        "year": 2018,
        "audioUrl": "https://samplesongs.netlify.app/Without%20Me.mp3"
    },
    {
        "id": "trk_07",
        "name": "Blinding Lights",
        "artist": "The Weeknd",
        "album": "After Hours",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWd2P_wWTjzt-29vrCKwWECho46k0f8hdUnt-4aI91IQ&s",
        "genre": "Synth-Pop",
        "year": 2020,
        "audioUrl": "https://samplesongs.netlify.app/Death%20Bed.mp3"
    },
    {
        "id": "trk_08",
        "name": "Watermelon Sugar",
        "artist": "Harry Styles",
        "album": "Fine Line",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOjVrJDzEGcKZElQ_ssjYGZwUEnRp-KFqN9r6f6Cu8vg&s=10",
        "genre": "Pop Rock",
        "year": 2020,
        "audioUrl": "https://samplesongs.netlify.app/Bad%20Liar.mp3"
    },
    {
        "id": "trk_09",
        "name": "Dynamite",
        "artist": "BTS",
        "album": "BE",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSATPtiupqqPBLuP3ta6rUWFmddmAsk80vBGdf8G-NWLg&s=10",
        "genre": "K-Pop",
        "year": 2020,
        "audioUrl": "https://samplesongs.netlify.app/Faded.mp3"
    },
    {
        "id": "trk_10",
        "name": "Levitating",
        "artist": "Dua Lipa",
        "album": "Future Nostalgia",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTjh9lpPgPlWGsgs6drkove05u6ILcmKBSVMgmmzA5Vg&s=10",
        "genre": "Disco Pop",
        "year": 2021,
        "audioUrl": "https://samplesongs.netlify.app/Hate%20Me.mp3"
    },
    {
        "id": "trk_11",
        "name": "Good 4 U",
        "artist": "Olivia Rodrigo",
        "album": "SOUR",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7PeBQh-X-N9784pdTIhttKxXZMtQcK6L0MwmAJnioJg&s=10",
        "genre": "Pop Punk",
        "year": 2021,
        "audioUrl": "https://samplesongs.netlify.app/Solo.mp3"
    },
    {
        "id": "trk_12",
        "name": "Save Your Tears",
        "artist": "The Weeknd & Ariana Grande",
        "album": "After Hours (Deluxe)",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTXkE1q1qpd4wBXtvlnrlkAXTDfeSJyYvmVvETRlI84-A&s=10",
        "genre": "Synth-Pop",
        "year": 2021,
        "audioUrl": "https://samplesongs.netlify.app/Without%20Me.mp3"
    },
    {
        "id": "trk_13",
        "name": "Leave the Door Open",
        "artist": "Silk Sonic",
        "album": "An Evening with Silk Sonic",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQg1j6jxGBtPrxdzE7VNdAa05Df85souwdrKEJOHMwYFw&s=10",
        "genre": "R&B",
        "year": 2021,
        "audioUrl": "https://samplesongs.netlify.app/Death%20Bed.mp3"
    },
    {
        "id": "trk_14",
        "name": "As It Was",
        "artist": "Harry Styles",
        "album": "Harry's House",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTewxS8vPgIGmW8I9BR2XnT9uE19Yz1DUMfV0OOo50yzw&s=10",
        "genre": "Pop",
        "year": 2022,
        "audioUrl": "https://samplesongs.netlify.app/Bad%20Liar.mp3"
    },
    {
        "id": "trk_15",
        "name": "Heat Waves",
        "artist": "Glass Animals",
        "album": "Dreamland",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8S_IPWZMbWWjFUnxphnmBcDTQ7U_yzcX9xnzAJj3hdQ&s=10",
        "genre": "Indie Pop",
        "year": 2022,
        "audioUrl": "https://samplesongs.netlify.app/Faded.mp3"
    },
    {
        "id": "trk_16",
        "name": "Anti-Hero",
        "artist": "Taylor Swift",
        "album": "Midnights",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-u_5uHyqMcqe8v8VRA0SgwHq9cyDheXHjilorRnAalg&s=10",
        "genre": "Pop",
        "year": 2022,
        "audioUrl": "https://samplesongs.netlify.app/Hate%20Me.mp3"
    },
    {
        "id": "trk_17",
        "name": "Flowers",
        "artist": "Miley Cyrus",
        "album": "Endless Summer Vacation",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT5O1bbnA0q5kVJ1T6bhhfB9hfYHY5c0fvpTqcxTQbdJA&s=10",
        "genre": "Pop",
        "year": 2023,
        "audioUrl": "https://samplesongs.netlify.app/Solo.mp3"
    },
    {
        "id": "trk_18",
        "name": "Kill Bill",
        "artist": "SZA",
        "album": "SOS",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRnJDZEbH_q6noTjfb_x0_FIU7u8WRMr_t334wZJ68PtQ&s=10",
        "genre": "R&B",
        "year": 2023,
        "audioUrl": "https://samplesongs.netlify.app/Without%20Me.mp3"
    },
    {
        "id": "trk_19",
        "name": "Cruel Summer",
        "artist": "Taylor Swift",
        "album": "Lover",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7B_xBA9MAP97kUpjnVV6tqxQ8JTxTDre4lp25UMI-7Q&s=10",
        "genre": "Synth-Pop",
        "year": 2023,
        "audioUrl": "https://samplesongs.netlify.app/Death%20Bed.mp3"
    },
    {
        "id": "trk_20",
        "name": "Espresso",
        "artist": "Sabrina Carpenter",
        "album": "Short n' Sweet",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvwtBxg9RFvi9niXI4fySAr-RpBbw3Kb8-VrcVLzpyIA&s=10",
        "genre": "Pop",
        "year": 2024,
        "audioUrl": "https://samplesongs.netlify.app/Bad%20Liar.mp3"
    },
    {
        "id": "trk_21",
        "name": "Too Sweet",
        "artist": "Hozier",
        "album": "Unreal Unearth: Unending",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPqmWp9ehCR4RjtrIIvEM-sWw7E2dwQvZIqIMH0oJVUg&s=10",
        "genre": "Indie Rock",
        "year": 2024,
        "audioUrl": "https://samplesongs.netlify.app/Faded.mp3"
    },
    {
        "id": "trk_22",
        "name": "Birds of a Feather",
        "artist": "Billie Eilish",
        "album": "HIT ME HARD AND SOFT",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWtdi5k27gXCXFrQBFf0rzj2IcPOzLDPy_Wn-dGTIhQg&s=10",
        "genre": "Alternative Pop",
        "year": 2024,
        "audioUrl": "https://samplesongs.netlify.app/Hate%20Me.mp3"
    },
    {
        "id": "trk_23",
        "name": "Die With a Smile",
        "artist": "Lady Gaga & Bruno Mars",
        "album": "Mayhem",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQyL31cjMRZHdW7P8FuiA8iRFyVXfgsMuUW2ArHQsKRQw&s=10",
        "genre": "Soul Pop",
        "year": 2025,
        "audioUrl": "https://samplesongs.netlify.app/Solo.mp3"
    },
    {
        "id": "trk_24",
        "name": "APT.",
        "artist": "ROSÉ & Bruno Mars",
        "album": "rosie",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfI_tdNi4wcNO6Ul340M5MpnErWeq5tL0VMc2lF15XKQ&s=10",
        "genre": "Pop Rock",
        "year": 2025,
        "audioUrl": "https://samplesongs.netlify.app/Without%20Me.mp3"
    },
    {
        "id": "trk_25",
        "name": "Lose Control",
        "artist": "Teddy Swims",
        "album": "I've Tried Everything But Therapy (Part 1)",
        "coverUrl": "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR-RpyTCXgRSV2EyCr6ti296FQP2ULQH_ioFGVBCu0bvQ&s=10",
        "genre": "Soul",
        "year": 2025,
        "audioUrl": "https://samplesongs.netlify.app/Death%20Bed.mp3"
    }
]



// elements declared in const variables
const songListDiv = document.getElementById('songList');
const musicGenreDropdown = document.getElementById('musicGenre');
const nextButton = document.getElementById('nextButton');
const prevButton = document.getElementById('prevButton');
const playlistListDiv = document.getElementById('playlistList');
const root = document.documentElement;
const addSongButton = document.getElementById('addToPlaylist');
const playButton = document.getElementById('playButton');
const pauseButton = document.getElementById('pauseButton');
const audio = document.querySelector('audio');
const seekBar = document.getElementById('seekBar');
const currentTimeEl = document.getElementById('currentTime');
const totalTimeEl = document.getElementById('totalTime');
const searchPlaylist = document.getElementById('searchPlaylist');
const searchSong = document.getElementById('searchSong');


// declaring global variables
const genreSet = new Set;
const playlistArray = [];
let playlistActiveId = null;
let playlistCounter = 0;
let searchPlaylistKeyword = '';
let searchSongKeyword = '';



// ***** header *****
// toggle theme
root.setAttribute('data-theme', 'light');
function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
}



// ***** left aside code *****
// genre list filling
songsArray.forEach(song => genreSet.add(song.genre))
genreSet.forEach(genre => {
    const genreOption = document.createElement('option');
    genreOption.textContent = genre;
    genreOption.setAttribute('value', genre.toLowerCase());
    
    musicGenreDropdown.appendChild(genreOption);
})

// listing songs
window.addEventListener('load', () => createSongListDiv());

// creating song list div
function createSongListDiv() {
    songListDiv.innerHTML = '';

    if(searchSongKeyword === '')
        songsArray.forEach(song => {
            const songDiv = createSongDiv(song, 'all songs');
            songListDiv.appendChild(songDiv);
        });
    else
        songsArray.forEach(song => {
            if(song.name.toLowerCase().includes(searchSongKeyword.trim().toLowerCase())) {
                const songDiv = createSongDiv(song, 'all songs');
                songListDiv.appendChild(songDiv);
            }
        });
}

// dropdown filter event listener
musicGenreDropdown.addEventListener('change', (event) => {
    showSongs(event.target.value)
})

// render list of songs depending on selected genre
function showSongs(genre) {
    const filteredGenreSongs = songsArray.filter(song => song.genre.toLowerCase() === genre);
    songListDiv.textContent = '';
    if(genre !== 'all') 
        filteredGenreSongs.forEach(song => {
            const songDiv = createSongDiv(song, 'all songs');
            songListDiv.appendChild(songDiv);
        });
    else
        songsArray.forEach(song => {
            const songDiv = createSongDiv(song, 'all songs');
            songListDiv.appendChild(songDiv);
        });
}

// creating song div
function createSongDiv(song, listType) {
    const songDiv = document.createElement('div');
    listType === 'all songs' ? 
        songDiv.classList.add('song-div-default') :
        songDiv.classList.add('playlist-song');
    if(listType === 'all songs') {
        songDiv.classList.add(
            document.querySelector('.song-info').getAttribute('track-id') === song.id ?
                'song-render' : 'song-unrender'
        )
    }
    if(listType === 'playlist song') {
        if(document.querySelector('.song-info').getAttribute('track-id') === song.id)
            songDiv.classList.add('playlist-song-render');
    }
    songDiv.setAttribute('track-id', song.id);

    const songInfo = document.createElement('div');

    const songImage = document.createElement('div');
    songImage.className = 'img-div';
    songImage.innerHTML = `<img src="${song.coverUrl}" alt="${song.album} album cover" class="song-image-default" />`;

    const songName = document.createElement('div');
    songName.textContent = song.name;

    const songArtist = document.createElement('div');
    songArtist.textContent = song.artist;

    let songDelete;
    if(listType === 'playlist song') {
        songDelete = document.createElement('div');
        songDelete.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        songDelete.className = 'del-button';
    }

    if(listType === 'all songs')
        songDiv.addEventListener('click', () => {
            renderCurrentSong(song);
            songDiv.classList.remove('song-unrender');
            songDiv.classList.add('song-render');
        });
    else
        songDelete.addEventListener('click', () => {
            const activePlaylistIndex = playlistArray.findIndex(playlist => playlist.id === playlistActiveId);
            const foundIndex = playlistArray[activePlaylistIndex].songs.findIndex(sSong => sSong.id === song.id);
            playlistArray[activePlaylistIndex].songs.splice(foundIndex, 1);
            displayPlaylists();
        });

    songInfo.append(songName, songArtist);
    songDiv.append(songImage, songInfo);
    if(songDelete)
        songDiv.append(songDelete);

    return songDiv;
}

// search song in songs
searchSong.addEventListener('input', (event) => {
    searchSongKeyword = event.target.value;
    createSongListDiv();
})



// ***** main section *****
// pre-filling data for initial load
document.querySelector('#songCover img').setAttribute('src', songsArray[0].coverUrl);
document.getElementById('songName').innerText = songsArray[0].name;
document.getElementById('songArtist').innerText = songsArray[0].artist;
document.getElementById('songAlbum').innerText = songsArray[0].album;
document.getElementById('songYear').innerText = songsArray[0].year; 
document.querySelector('audio').setAttribute('src', songsArray[0].audioUrl);
document.querySelector('.song-info').setAttribute('track-id', songsArray[0].id);

// data filling for selected song
function renderCurrentSong(song) {
    document.querySelector('#songCover img').setAttribute('src', song.coverUrl);
    document.getElementById('songName').innerText = song.name;
    document.getElementById('songArtist').innerText = song.artist;
    document.getElementById('songAlbum').innerText = song.album;
    document.getElementById('songYear').innerText = song.year; 
    document.querySelector('.song-info').setAttribute('track-id', song.id);

    audio.setAttribute('src', song.audioUrl);
    audio.play();
    syncButtons();

    const songDiv = document.querySelector('.song-div-default.song-render');
    if(songDiv) {
        songDiv.classList.remove('song-render');
        songDiv.classList.add('song-unrender');
    }

    displayPlaylists();
}

// switching to previous song
prevButton.addEventListener('click', () => {
    const trackId = document.querySelector('.song-info').getAttribute('track-id');
    const foundIndex = songsArray.findIndex(song => song.id === trackId);
    foundIndex === 0 ?
        renderCurrentSong(songsArray[songsArray.length - 1]) :
        renderCurrentSong(songsArray[foundIndex - 1]);
    
    const foundTrackId = foundIndex === 0 ?
        songsArray[songsArray.length - 1].id :
        songsArray[foundIndex - 1].id;

    const foundSong = document.querySelector(`.song-div-default[track-id="${foundTrackId}"]`);
    foundSong.classList.remove('song-unrender');
    foundSong.classList.add('song-render');
})

// switching to next song
nextButton.addEventListener('click', () => {
    const trackId = document.querySelector('.song-info').getAttribute('track-id');
    const foundIndex = songsArray.findIndex(song => song.id === trackId);
    foundIndex === songsArray.length - 1 ?
        renderCurrentSong(songsArray[0]) :
        renderCurrentSong(songsArray[foundIndex + 1]);
    
    const foundTrackId = foundIndex === songsArray.length - 1 ?
        songsArray[0].id :
        songsArray[foundIndex + 1].id;

    const foundSong = document.querySelector(`[track-id="${foundTrackId}"]`);
    foundSong.classList.remove('song-unrender');
    foundSong.classList.add('song-render');
})

// add button event listener
addSongButton.addEventListener('click', () => {
    const trackId = document.querySelector('.song-info').getAttribute('track-id');
    const foundSong = songsArray.find(song => song.id === trackId);
    addToPlaylist(foundSong)
})

// add song to active playlist
function addToPlaylist(song) {
    let isPresent = false;

    const activePlaylistIndex = playlistArray.findIndex(playlist => playlist.id === playlistActiveId);
    playlistArray[activePlaylistIndex].songs.forEach(sSong => {
        if(sSong.id === song.id) 
            isPresent = true;
    })

    if(!isPresent)
        playlistArray[activePlaylistIndex].songs.push({
            'id': song.id,
            'name': song.name,
            'artist': song.artist,
            'coverUrl': song.coverUrl
        });
    displayPlaylists();
}

// play current song
pauseButton.addEventListener('click', () => {
    audio.pause();
    syncButtons();
})

// pause current song
playButton.addEventListener('click', () => {
    audio.play();
    syncButtons();
})

// for syncing buttons
function syncButtons() {
    const isPaused = audio.paused;
    playButton.classList.toggle('hidden', !isPaused);
    pauseButton.classList.toggle('hidden', isPaused);
}

// time formatting
function formatTime(sec) {
    if (!Number.isFinite(sec)) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, '0')}`;
}

// get total time of song
audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audio.duration);
})

// update running time
audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    seekBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
})

// update time at which user moves the seek bar
seekBar.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (seekBar.value / 100) * audio.duration;
})

// play next song after current one ends
audio.addEventListener('ended', () => nextButton.click())



// ***** right aside *****
// form submission
document.getElementById('playlistForm').addEventListener('submit', (event) => {
    event.preventDefault();
    createPlaylist();
    displayPlaylists();
})

// creating playlist
function createPlaylist() {
    const playlistName = document.getElementById('playlistInput');
    playlistArray.push({
        'id': playlistCounter, 'name': playlistName.value.trim(), 'songs': []
    })

    playlistName.value = '';
    playlistCounter++;
}

// display playlists
function displayPlaylists() {
    playlistListDiv.innerHTML = '';

    if(searchPlaylistKeyword === '')
        playlistArray.forEach(playlist => createPlaylistDiv(playlist));
    else
        playlistArray.forEach(playlist => {
            if(playlist.name.toLowerCase().includes(searchPlaylistKeyword.trim().toLowerCase()))
                createPlaylistDiv(playlist);
        });
}

// create playlist div
function createPlaylistDiv(playlist) {
    const isActive = playlist.id === playlistActiveId;

        const playlistDiv = document.createElement('div');
        playlistDiv.classList.add('playlist-item');
        if(isActive)
            playlistDiv.classList.add('active');
        playlistDiv.setAttribute('id', playlist.id);

        const playlistHeader = document.createElement('div');
        playlistHeader.classList.add('playlist-header');
        playlistHeader.addEventListener('click', () => {
            renderPlaylistSong(playlist.id);
        })

        const playlistName = document.createElement('div');
        playlistName.textContent = `${playlist.name} (${playlist.songs.length})`;

        const playlistDelete = document.createElement('div');
        playlistDelete.innerHTML = `<i class="fa-solid fa-trash"></i>`;
        playlistDelete.className = 'del-button';
        playlistDelete.addEventListener('click', (event) => {
            const foundPlaylistDivId = event.currentTarget.closest('.playlist-item').getAttribute('id');
            const foundIndex = playlistArray.findIndex(playlist => playlist.id === Number(foundPlaylistDivId));
            playlistArray.splice(foundIndex, 1);
            displayPlaylists();
        })

        const songsBox = document.createElement('div');
        songsBox.classList.add('playlist-songs');

        playlist.songs.forEach(song => {
            const songRow = createSongDiv(song, 'playlist song');
            songsBox.append(songRow);
        })

        playlistHeader.append(playlistName, playlistDelete);
        playlistDiv.append(playlistHeader, songsBox);
        playlistListDiv.append(playlistDiv);
}

// render all songs of the selected playlist
function renderPlaylistSong(pId) {
    playlistActiveId = pId;
    displayPlaylists();
}

// search playlist in playlists
searchPlaylist.addEventListener('input', (event) => {
    searchPlaylistKeyword = event.target.value;
    displayPlaylists();
})
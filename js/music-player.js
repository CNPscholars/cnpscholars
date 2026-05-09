/* ==========================================
   MUSIC PLAYER SYSTEM
   Background study music with genre selection
   ========================================== */

// Music Database (Using YouTube/Spotify links for legal streaming)
const musicDatabase = {
    bhojpuri: [
        { title: "Lollipop Lagelu", artist: "Pawan Singh", url: "https://www.youtube.com/watch?v=Q9c3opzW8gA" },
        { title: "Nirahua Satal Rahe", artist: "Dinesh Lal Yadav", url: "https://www.youtube.com/watch?v=example1" },
        { title: "Tohar Naikhe", artist: "Khesari Lal", url: "https://www.youtube.com/watch?v=example2" },
        // ... 47 more (using placeholders - replace with actual)
        { title: "Bhojpuri Song 4", artist: "Artist 4", url: "https://www.youtube.com/watch?v=example4" },
        { title: "Bhojpuri Song 5", artist: "Artist 5", url: "https://www.youtube.com/watch?v=example5" },
        // Continue to 50...
    ],
    punjabi: [
        { title: "Brown Munde", artist: "AP Dhillon", url: "https://www.youtube.com/watch?v=VNs_cCtdbPc" },
        { title: "Excuses", artist: "AP Dhillon", url: "https://www.youtube.com/watch?v=QIABkNNqq18" },
        { title: "295", artist: "Sidhu Moose Wala", url: "https://www.youtube.com/watch?v=r1JBDt0gUAk" },
        { title: "So High", artist: "Sidhu Moose Wala", url: "https://www.youtube.com/watch?v=BcyFJLrBVhA" },
        { title: "Sooraj", artist: "Shubh", url: "https://www.youtube.com/watch?v=example10" },
        // ... 45 more
    ],
    hindi: [
        // Gen-Z Hindi Songs
        { title: "Kahani Suno 2.0", artist: "Kaifi Khalil", url: "https://www.youtube.com/watch?v=example20" },
        { title: "Kesariya", artist: "Arijit Singh", url: "https://www.youtube.com/watch?v=PjhHKXkUxO0" },
        { title: "Apna Bana Le", artist: "Arijit Singh", url: "https://www.youtube.com/watch?v=example22" },
        { title: "Pasoori", artist: "Ali Sethi", url: "https://www.youtube.com/watch?v=5Eqb_-j3FDA" },
        { title: "Maan Meri Jaan", artist: "King", url: "https://www.youtube.com/watch?v=example24" },
        // ... 45 more
    ],
    english: [
        { title: "Blinding Lights", artist: "The Weeknd", url: "https://www.youtube.com/watch?v=example30" },
        { title: "Shape of You", artist: "Ed Sheeran", url: "https://www.youtube.com/watch?v=example31" },
        { title: "Levitating", artist: "Dua Lipa", url: "https://www.youtube.com/watch?v=example32" },
        { title: "Stay", artist: "Justin Bieber", url: "https://www.youtube.com/watch?v=example33" },
        { title: "Heat Waves", artist: "Glass Animals", url: "https://www.youtube.com/watch?v=example34" },
        // ... 45 more
    ],
    lofi: [
        // Lo-fi Study Music (Copyright-free alternatives)
        { title: "Lo-fi Hip Hop Mix", artist: "ChilledCow", url: "https://www.youtube.com/watch?v=5qap5aO4i9A" },
        { title: "Study Beats", artist: "Lofi Girl", url: "https://www.youtube.com/watch?v=example40" },
        { title: "Chill Vibes", artist: "Study Music", url: "https://www.youtube.com/watch?v=example41" },
        // ... more
    ],
    classical: [
        // Indian Classical for Focus
        { title: "Raag Bhairavi", artist: "Pandit Jasraj", url: "https://www.youtube.com/watch?v=example50" },
        { title: "Sitar Meditation", artist: "Ravi Shankar", url: "https://www.youtube.com/watch?v=example51" },
        // ... more
    ]
};

class MusicPlayer {
    constructor() {
        this.currentGenre = null;
        this.currentSongIndex = 0;
        this.playlist = [];
        this.isPlaying = false;
        this.volume = 50;
        this.player = null;
        this.init();
    }

    init() {
        // Show music prompt after 10 seconds
        setTimeout(() => {
            this.showMusicPrompt();
        }, 10000);

        // Setup event listeners
        this.setupEventListeners();
    }

    showMusicPrompt() {
        const prompt = document.getElementById('music-prompt');
        if (prompt) {
            prompt.style.display = 'flex';
            
            // Add click event
            prompt.addEventListener('click', () => {
                this.openMusicPlayer();
                prompt.style.display = 'none';
            });
        }
    }

    openMusicPlayer() {
        const player = document.getElementById('music-player');
        if (player) {
            player.classList.remove('hidden');
        }
    }

    setupEventListeners() {
        // Genre selection
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('genre-btn')) {
                const genre = e.target.dataset.genre;
                this.selectGenre(genre);
            }
        });

        // Volume control
        const volumeSlider = document.getElementById('volume-slider');
        if (volumeSlider) {
            volumeSlider.addEventListener('input', (e) => {
                this.setVolume(e.target.value);
            });
        }
    }

    selectGenre(genre) {
        this.currentGenre = genre;
        this.playlist = [...musicDatabase[genre]];
        this.currentSongIndex = 0;

        // Shuffle playlist
        this.shufflePlaylist();

        // Hide genre selection, show player
        document.getElementById('genre-selection').classList.add('hidden');
        document.getElementById('now-playing').classList.remove('hidden');

        // Load and play first song
        this.loadSong(0);
    }

    shufflePlaylist() {
        for (let i = this.playlist.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [this.playlist[i], this.playlist[j]] = [this.playlist[j], this.playlist[i]];
        }
    }

    loadSong(index) {
        if (!this.playlist[index]) return;

        const song = this.playlist[index];
        
        // Update UI
        document.getElementById('song-title').textContent = song.title;
        document.getElementById('song-artist').textContent = song.artist;

        // For demo: We'll use HTML5 Audio
        // In production, integrate YouTube IFrame API or Spotify Web Playback SDK
        
        // Using placeholder - you'd implement actual player here
        console.log(`Loading: ${song.title} by ${song.artist}`);
        console.log(`URL: ${song.url}`);

        // Simulate playing
        this.isPlaying = true;
        this.updatePlayButton();
    }

    togglePlay() {
        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        this.isPlaying = true;
        this.updatePlayButton();
        // Actual play logic here
    }

    pause() {
        this.isPlaying = false;
        this.updatePlayButton();
        // Actual pause logic here
    }

    updatePlayButton() {
        const playBtn = document.getElementById('play-btn');
        if (playBtn) {
            playBtn.textContent = this.isPlaying ? '⏸️' : '▶️';
        }
    }

    nextSong() {
        this.currentSongIndex = (this.currentSongIndex + 1) % this.playlist.length;
        this.loadSong(this.currentSongIndex);
    }

    previousSong() {
        this.currentSongIndex = (this.currentSongIndex - 1 + this.playlist.length) % this.playlist.length;
        this.loadSong(this.currentSongIndex);
    }

    setVolume(value) {
        this.volume = value;
        // Apply volume to actual player
        console.log(`Volume set to: ${value}%`);
    }
}

// Global functions for controls
function toggleMusicPlayer() {
    const player = document.getElementById('music-player');
    player.classList.toggle('minimized');
}

function closeMusicPlayer() {
    const player = document.getElementById('music-player');
    player.classList.add('hidden');
    
    // Show prompt again
    setTimeout(() => {
        const prompt = document.getElementById('music-prompt');
        if (prompt) prompt.style.display = 'flex';
    }, 60000); // After 1 minute
}

function togglePlay() {
    if (window.musicPlayer) {
        window.musicPlayer.togglePlay();
    }
}

function nextSong() {
    if (window.musicPlayer) {
        window.musicPlayer.nextSong();
    }
}

function previousSong() {
    if (window.musicPlayer) {
        window.musicPlayer.previousSong();
    }
}

// Initialize Music Player
document.addEventListener('DOMContentLoaded', () => {
    window.musicPlayer = new MusicPlayer();
});
// ========== TRACK ARCHIVE DATABASE DATA STRUCTURE ==========
// Built with royalty-free Unsplash imagery & premium synthetic audio assets
const trackList = [
    {
        title: "Cyberpunk Horizon",
        artist: "Neon Drive",
        art: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&q=80",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
    },
    {
        title: "Abstract Logic Loops",
        artist: "Data Stream",
        art: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=400&q=80",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
    },
    {
        title: "Ambient Synapse Cloud",
        artist: "Algorithmic Waves",
        art: "https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=400&q=80",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
    }
];

// ========== CORE GRAPHICS ENGINE INITIALIZATION ==========
let currentTrackIndex = 0;
let isPlaying = false;

const audio = document.getElementById('audio-engine');
const trackArt = document.getElementById('track-art');
const trackTitle = document.getElementById('track-title');
const trackArtist = document.getElementById('track-artist');

const playBtn = document.getElementById('play-btn');
const playIcon = document.getElementById('play-icon');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

const progressSlider = document.getElementById('progress-slider');
const currentTimeLabel = document.getElementById('current-time');
const totalDurationLabel = document.getElementById('total-duration');
const volumeSlider = document.getElementById('volume-slider');
const playlistContainer = document.getElementById('playlist-container');

// ========== APP SYSTEM LIFECYCLE CONTROLLER ==========
function initPlayer() {
    renderPlaylistUI();
    loadTrack(currentTrackIndex);
    
    // Wire Input Event Listeners
    playBtn.addEventListener('click', togglePlayPause);
    nextBtn.addEventListener('click', nextTrack);
    prevBtn.addEventListener('click', prevTrack);
    
    audio.addEventListener('timeupdate', updateProgressTimeline);
    audio.addEventListener('loadedmetadata', setTrackMetaDuration);
    audio.addEventListener('ended', handleAutoplayQueueNext);
    
    progressSlider.addEventListener('input', changeAudioPlaybackTime);
    volumeSlider.addEventListener('input', updateAudioVolumeLevel);
    
    // Configure default audio session initialization volumes
    audio.volume = volumeSlider.value;
}

// ========== METADATA LOADING INTERFACE DRIVER ==========
function loadTrack(index) {
    currentTrackIndex = index;
    const track = trackList[currentTrackIndex];
    
    audio.src = track.url;
    trackTitle.textContent = track.title;
    trackArtist.textContent = track.artist;
    trackArt.style.backgroundImage = `url('${track.art}')`;
    
    updatePlaylistActiveStateUI();
    
    if (isPlaying) {
        audio.play().catch(err => console.log("Playback interaction error caught: ", err));
    }
}

// ========== INTERACTION LOGIC UTILITIES ==========
function togglePlayPause() {
    if (!isPlaying) {
        isPlaying = true;
        audio.play();
        playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" fill="currentColor"/>`;
        trackArt.style.transform = "scale(1.03)";
    } else {
        isPlaying = false;
        audio.pause();
        playIcon.innerHTML = `<path d="M8 5v14l11-7z" fill="currentColor"/>`;
        trackArt.style.transform = "scale(1)";
    }
}

function nextTrack() {
    currentTrackIndex = (currentTrackIndex + 1) % trackList.length;
    loadTrack(currentTrackIndex);
}

function prevTrack() {
    currentTrackIndex = (currentTrackIndex - 1 + trackList.length) % trackList.length;
    loadTrack(currentTrackIndex);
}

// ========== TIMELINE PROGRESS & VOLUME LOGIC ENGINE ==========
function updateProgressTimeline() {
    if (!isNaN(audio.duration)) {
        const progressPercentage = (audio.currentTime / audio.duration) * 100;
        progressSlider.value = progressPercentage;
        currentTimeLabel.textContent = formatTimeMetrics(audio.currentTime);
    }
}

function setTrackMetaDuration() {
    totalDurationLabel.textContent = formatTimeMetrics(audio.duration);
}

function changeAudioPlaybackTime() {
    const targetPlaybackTime = (progressSlider.value / 100) * audio.duration;
    audio.currentTime = targetPlaybackTime;
}

function updateAudioVolumeLevel() {
    audio.volume = volumeSlider.value;
}

function handleAutoplayQueueNext() {
    // Implements seamless automated queue progression task bonus item
    nextTrack();
}

function formatTimeMetrics(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

// ========== PLAYLIST GRAPHICS DOM RENDER GENERATOR ==========
function renderPlaylistUI() {
    playlistContainer.innerHTML = '';
    trackList.forEach((track, idx) => {
        const item = document.createElement('div');
        item.classList.add('playlist-item');
        item.dataset.index = idx;
        
        item.innerHTML = `
            <div class="item-art" style="background-image: url('${track.art}')"></div>
            <div class="item-info">
                <h4>${track.title}</h4>
                <p>${track.artist}</p>
            </div>
        `;
        
        item.addEventListener('click', () => {
            isPlaying = true;
            playIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" fill="currentColor"/>`;
            loadTrack(idx);
        });
        
        playlistContainer.appendChild(item);
    });
}

function updatePlaylistActiveStateUI() {
    const items = document.querySelectorAll('.playlist-item');
    items.forEach((item, idx) => {
        if (idx === currentTrackIndex) {
            item.classList.add('active');
        } else {
            item.classList.remove('active');
        }
    });
}

// Launch the runtime application engine
window.addEventListener('DOMContentLoaded', initPlayer);
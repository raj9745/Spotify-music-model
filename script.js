console.log("Welcome to Spotify");
 
// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('songs/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songItems = Array.from(document.getElementsByClassName('songItem'));
let songItemPlays = Array.from(document.getElementsByClassName('songItemPlay'));
let previous = document.querySelector('.previous');
let masterSong = document.getElementById('masterSong');
let next = document.querySelector('.next');
let songs  = [ 
    { songName: 'salam-e-ishq', filePath: 'songs/1.mp3', coverPath: 'covers/1.jpg' },
    { songName: 'Cielo- Huma-Huma', filePath: 'songs/2.mp3', coverPath: 'covers/2.jpg' },
    { songName: 'DEAF KEV ', filePath: 'songs/3.mp3', coverPath: 'covers/3.jpg' },
    { songName: 'different heaven & EHIDE', filePath: 'songs/4.mp3', coverPath: 'covers/4.jpg' },
    { songName: 'Janji-Heroes-Tonight', filePath: 'songs/5.mp3', coverPath: 'covers/5.jpg' },
    { songName: 'Rabba-tere-isqme', filePath: 'songs/6.mp3', coverPath: 'covers/6.jpg' },
    { songName: 'tune mujko paya', filePath: 'songs/7.mp3', coverPath: 'covers/7.jpg' },
    { songName: 'tere-bin', filePath: 'songs/8.mp3', coverPath: 'covers/8.jpg' }
]
songItems.forEach((element,i) => {
    // console.log(element,i)
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songName')[0].innerText = songs[i].songName;
});
//it makes changes on buttons of songs when we click on them if one is playing all others are paused
const makeAllPlays = (e)=>{
     songItemPlays.forEach((element)=>{
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
     }) 
}
// iterate over all the play buttons and add event listeners to them
songItemPlays.forEach((element)=>{
    element.addEventListener('click',(e)=>{
        let clickedIndex = parseInt(e.target.id,7);
        if (songIndex === clickedIndex && !audioElement.paused){
            audioElement.pause();
            e.target.classList.remove('fa-pause-circle');
            e.target.classList.add('fa-play-circle');
            masterPlay.classList.remove('fa-pause-circle');
            masterPlay.classList.add('fa-play-circle');
            gif.style.opacity =0;
            return;
        }

        // console.log(e);
        makeAllPlays();
        
        songIndex = parseInt(e.target.id, 10);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        // e.change(filePath)
        audioElement.src = `songs/${songIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play()
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity =1;
    })

})
 //
//  handle play/pause click
 masterPlay.addEventListener('click',()=>{
    if(audioElement.paused ||audioElement.currentTime<=0){
         audioElement.play()
         masterPlay.classList.remove('fa-play-circle');
         masterPlay.classList.add('fa-pause-circle');
         gif.style.opacity =1;


    }
    else{
         audioElement.pause()
         masterPlay.classList.remove('fa-pause-circle');
         masterPlay.classList.add('fa-play-circle');
          gif.style.opacity =0;
    }
 })
// Listen to Events  
audioElement.addEventListener('timeupdate',()=>{
    // console.log('timeupdate');
    // update seekbar
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    // console.log(progress);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change',()=>{
    audioElement.currentTime =  (myProgressBar.value*audioElement.duration)/100;

})



next.addEventListener('click',()=>{
    if(songIndex >= songs.length - 1){
        songIndex = 0;
    }
    else{
        songIndex += 1;
    }
        audioElement.src = `songs/${songIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play()
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        masterSong.innerText = songs[songIndex].songName;
})
previous.addEventListener('click',()=>{
    if(songIndex <= 0){
        songIndex = songs.length - 1;
    }
    else{
        songIndex -= 1;
    }
        audioElement.src = `songs/${songIndex + 1}.mp3`;
        audioElement.currentTime = 0;
        audioElement.play()
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        masterSong.innerText = songs[songIndex].songName;
})
const playPauseBtn = document.getElementById("playPauseBtn");

let isPlaying = false;

playPauseBtn.addEventListener("click", () => {

    const icon = playPauseBtn.querySelector("i");

    if(isPlaying){

        icon.classList.remove("fa-pause");
        icon.classList.add("fa-play");

        isPlaying = false;

    }else{

        icon.classList.remove("fa-play");
        icon.classList.add("fa-pause");

        isPlaying = true;
    }

});


// Fake Progress Animation

const progressBar = document.getElementById("progressBar");

let progress = 0;

setInterval(() => {

    if(isPlaying){

        progress++;

        if(progress > 100){
            progress = 0;
        }

        progressBar.style.width = progress + "%";
    }

}, 200);
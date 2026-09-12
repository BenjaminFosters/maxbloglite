var IS_NYAN_MAX_RUNNING = false

function callNyanMax() {
    // TODO: Potential meme is to make nyanmax explode if touched, but too lazy rn
    var nyanMax = document.getElementById("nyan-max");
    if (IS_NYAN_MAX_RUNNING) {
        return;
    }

    IS_NYAN_MAX_RUNNING = true;

    nyanMax.style.display = "block";
    var progress = -65;
    var timer = setInterval(() => {
        nyanMax.style.left = `${progress}px`;
        progress += 5;

        if (progress >= window.innerWidth) {
            clearInterval(timer);
            nyanMax.style.display = "none";
            nyanMax.style.left = "-65px";
            IS_NYAN_MAX_RUNNING = false;
        }
    }, 50);
}

document.addEventListener('DOMContentLoaded', () => {
    document.getElementById("welcome-tags").addEventListener("click", callNyanMax);
});

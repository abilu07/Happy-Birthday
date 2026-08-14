// ==========================
// Piano Journey Script
// ==========================

// Get all keys
const keys = document.querySelectorAll(".key");

// --------------------------
// First Time Setup
// --------------------------

if (!localStorage.getItem("journey")) {
    localStorage.setItem("journey", "1");
}

// --------------------------
// Read Unlock Level
// --------------------------

const level = Number(localStorage.getItem("journey"));

// Lock all keys first
keys.forEach((key) => {
    key.classList.add("locked");
    key.classList.remove("active");
});

// Unlock completed keys
for (let i = 0; i < level; i++) {
    keys[i].classList.remove("locked");
}

// Highlight current key
if (level <= keys.length) {
    keys[level - 1].classList.add("active");
}

// --------------------------
// Piano Key Animation
// --------------------------

keys.forEach((key) => {

    key.addEventListener("click", function(e){

        // Stop locked keys
        if(key.classList.contains("locked")){
            e.preventDefault();
            return;
        }

        // Press Animation
        key.style.transform="translateY(10px)";
        key.style.boxShadow="0 0 30px gold";

        // Piano Sound
        const sound=document.getElementById("pianoSound");
        if(sound){
            sound.currentTime=0;
            sound.play();
        }

        setTimeout(()=>{
            key.style.transform="translateY(0)";
            key.style.boxShadow="";
        },180);

    });

});
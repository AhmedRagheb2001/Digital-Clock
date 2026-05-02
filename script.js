//Code of Digital Clock

function updateTime()
{
    const now = new Date();
    // console.log(now)
    const hours= now.getHours().toString().padStart(2,'0');
    const minutes = now.getMinutes().toString().padStart(2,'0');
    const seconds = now.getSeconds().toString().padStart(2,'0');
    document.getElementById("clock").textContent=`${hours}:${minutes}:${seconds}`;
}

updateTime();
setInterval(updateTime,1000) 

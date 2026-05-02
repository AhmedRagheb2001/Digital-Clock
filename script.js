//Code of Digital Clock

function updateTime()
{
    const now = new Date();
    // console.log(now)
    let hours= now.getHours();
    const meridiem = hours>=12 ? 'PM' : 'AM';
    hours = hours%12 ||12;
    hours = hours.toString().padStart(2,0);
    const minutes = now.getMinutes().toString().padStart(2,'0');
    const seconds = now.getSeconds().toString().padStart(2,'0');
    document.getElementById("clock").textContent=`${hours}:${minutes}:${seconds} ${meridiem}`;
}

updateTime();
setInterval(updateTime,1000) 

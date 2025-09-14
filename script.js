







function update(){
     let d = new Date();
      let hr = d.getHours();
      let min = d.getMinutes();
      let sec = d.getSeconds();
      let ampm = hr >= 12 ? "PM" : "AM";

      hr = hr % 12;
      hr = hr ? hr :12;

      hr = hr < 10? "0"+ hr:hr;
      min = min < 10? "0"+ min:min;
      sec = sec < 10? "0"+ sec:sec;
  
      document.getElementById("digi").textContent = `${hr}:${min}:${sec}`;
      document.getElementById("ampm").innerText = ampm;
    
};

update();
setInterval(update,1000);

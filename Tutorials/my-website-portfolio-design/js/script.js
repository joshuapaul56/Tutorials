function updateclock() {
     const now = new Date();

    //Get the current date and time 
    const  date= now.toLocaleDateString("en-US",{
          weekday: "long",
        month: "long",
         day: "numeric",
        year: "numeric"
 } );

  const  time= now.toLocaleTimeString("en-US",{
         hour: "2-digit",
         minute: "2-digit",
         second: "2-digit",
         hour12: true
 } );
 document.getElementById("date").textContent = date;
 document.getElementById("clock").textContent = time;


}
updateclock();

setInterval(updateclock, 1000);

function cameraShot(){
    const camera = document.createElement("input");
    camera.type = "file";
    camera.accept = "image/*";
    camera.capture = "environment";

    camera.click();
    
    camera.addEventListener("change", function(){
        const photo = camera.files[0];
        if(photo){
            const imageURL = URL.createObjectURL(photo);
            window.open(imageURL);
        }
    });

}

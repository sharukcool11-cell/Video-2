const video = document.getElementById("videoPlayer");
const watermark = document.getElementById("watermark");

/* Watermark with time */
setInterval(()=>{
const time = new Date().toLocaleTimeString();
watermark.innerText = "UserID:1023 | " + time;
},1000);

/* Disable right click */
document.addEventListener("contextmenu",function(e){
e.preventDefault();
});

/* Pause video if tab changes */
document.addEventListener("visibilitychange",function(){

if(document.hidden){
video.pause();
alert("Screen recording or tab switching detected");
}

});

/* Prevent drag download */
video.addEventListener("dragstart",function(e){
e.preventDefault();
});

/* Block keyboard save shortcuts */
document.addEventListener("keydown",function(e){

if(e.ctrlKey && (e.key==="s" || e.key==="u")){
e.preventDefault();
}

});


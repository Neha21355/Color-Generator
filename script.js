const color=["Red","Blue","Green","lavender","teal","magenta","brown","purple"];
var index = 0;



function changeColor(){
    document.querySelector(".wrapper").style.backgroundColor=color[index];

    document.querySelector("#hex-val").style.color=color[index];

    index++;
     if(index === color.length){
        index=0;
     }
}


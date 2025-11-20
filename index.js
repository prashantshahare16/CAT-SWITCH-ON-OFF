
let bulbImgEl= document.getElementById("bulbImg");
let catImgEl= document.getElementById("catImg") ;
let switchStatusEl=document.getElementById("switchStatus");
let buttonOffEl=document.getElementById("buttonOff");
let buttonOnEl=document.getElementById("buttonOn");

function onHideCat(){
  bulbImgEl.src ="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-off-img.png";


  catImgEl.src="https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/cat-eyes-img.png";
  switchStatusEl.textContent="switch-off";
  buttonOffEl.style.backgroundColor="rgba(231, 13, 224, 0.8)";
  buttonOnEl.style.backgroundColor="orange"; 
}


function onShowCat(){
  bulbImgEl.src = "https://d2clawv67efefq.cloudfront.net/ccbp-dynamic-webapps/bulb-go-on-img.png";

 catImgEl.src="cat.png";
   switchStatusEl.textContent="switch-on";
    buttonOffEl.style.backgroundColor="rgba(12, 159, 149, 0.76)";
  buttonOnEl.style.backgroundColor="rgba(32, 16, 42, 0.83)"; 
}
  
   
   

var intervalidID = 0;
/* this allows us to stop the animation later*/
var startTop = 300;
/* This is the starting position, vertical/y-axis*/
var startLeft = 10;
/* This is the starting position, horizontal/x-axis*/
var dleft = 20;
var dtop = 20;
/* var dtop and dleft show what amount Kirby moves by for each frame, I set 20 so he is a bit faster than the in class example*/

function startInterval()
/* function that is called once Move button is clicked*/
{
    intervalidID = setInterval(moveIT, 50);
}
/*This function sets a timer to run moveIT, I set it to 50ms which speeds up Kirby's bouncing*/

function moveIT()
/* function that is used to move Kirby*/
{
    var Kirby = document.getElementById("Kirby");
    /* Gets Kirby.png from the HTML*/
     Kirby.style.top = startTop + "px";
     /*Kirby's vertical position once the animation begins*/
     Kirby.style.left = startLeft + "px";
     /*Kirby's horizontal position once the animation begins*/
    

     document.getElementById("msg").innerHTML = "top = " + Kirby.style.top + " left = " + Kirby.style.left;
     /*Display's Kirby's current position in px on the page and is dynamic as Kirby moves*/

    if ((startTop + Kirby.offsetHeight >= window.innerHeight) || (startTop <=0))
        {  
            dtop = -dtop;
        }
        /*This reverses Kirby's vertical direction if he hits the edge of the screen*/

    if ((startLeft + Kirby.offsetWidth >= window.innerWidth) || (startLeft <=0) )
        {       
            dleft = -dleft;
        }
        /*This reverses Kirby's vertical direction if he hits the edge of the screen*/
        
/* I followed the lecture but no matter what I did Kirby.Height and Kirby.Width wouldn't work. I tried Kirby.innerHeight, didn't work, I tried Kirby.offsetHeight and that worked!*/
/*dleft = -dleft multiplies dleft by -1 so the image can go in reverse when bouncing around the page*/
  
    startTop += dtop;
    startLeft += dleft;
    /*These update Kirby's position and essentially enables the animation*/
}

function stopInterval()
/*Function that is called once the Pause button is clicked*/
{
    clearInterval(intervalidID);
    /*Stops Kirby's movement*/
}
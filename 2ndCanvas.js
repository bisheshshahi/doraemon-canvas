const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

//Drawing Triangle
ctx.beginPath();
ctx.moveTo(100,150);//Starting point
ctx.lineTo(200,150);//Right corner
ctx.lineTo(150,100);//Top corner
ctx.closePath();
ctx.stroke();

//Drawing Circle
//ctx.arc(x,y,radius,startingAngle(),endingAngle(radians),counterClockwise true or false)
ctx.beginPath();	
ctx.arc(100,200,20,0,Math.PI*2);
ctx.stroke();
ctx.fillStyle = "rgba(255,0,0,0.5)";
ctx.fill();

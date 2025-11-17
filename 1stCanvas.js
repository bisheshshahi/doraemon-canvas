const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

if(ctx){
	console.log("Canvas is ready");
}
else{
	console.log("Canvas is not supported in the browser");
}

ctx.fillStyle = "#FFC0CB";//light pink
// ctx.fillRect(x,y,width,height)
ctx.fillRect(97,46,30,30);//1st

ctx.strokeStyle = "#4B4B4B";//dark gray
ctx.lineWidth = 3;
ctx.strokeRect(95,45,200,200);

ctx.fillRect(263,47,30,30);//2nd
ctx.fillRect(97,213,30,30);//3rd
ctx.fillRect(263,213,30,30);//4th
ctx.fillRect(182,130,30,30);//mid
const canvas = document.getElementById('myCanvas');
const ctx = canvas.getContext('2d');

ctx.strokeStyle = "dark blue";
ctx.lineWidth = 3;

//1st eye
ctx.beginPath();
ctx.arc(150,100,10,0,Math.PI*2);
ctx.stroke();

//2nd eye
ctx.beginPath();
ctx.arc(170,100,10,0,Math.PI*2);
ctx.stroke();

//1st eyeball
ctx.beginPath()
ctx.arc(157,100,1,0,Math.PI*2);
ctx.stroke();

//2nd eyeball
ctx.beginPath();
ctx.arc(163,100,1,0,Math.PI*2);
ctx.stroke();

//nose
ctx.beginPath();
ctx.arc(160,110,4,0,Math.PI*2);
ctx.stroke();
ctx.fillStyle = "rgba(255,0,0,0.5)";
ctx.fill();

//noseline
ctx.beginPath();
ctx.moveTo(160,113);
ctx.lineTo(160,126);
ctx.stroke();

//head
ctx.beginPath();
ctx.arc(160,120,30,4,Math.PI*1.74,true);
ctx.stroke();

//mouth
ctx.beginPath();
ctx.arc(160,126,20,0,Math.PI);
ctx.stroke();
ctx.fillStyle = 'rgba(255,0,0,0.5)';
ctx.fill();
ctx.beginPath();
ctx.moveTo(139,126);
ctx.lineTo(181,126);
ctx.stroke();

//tongue
ctx.beginPath();
ctx.arc(160,143,10,0,Math.PI,true);
ctx.stroke();
ctx.fillStyle = 'rgba(255,0,0,0.3)';
ctx.fill();

//bighead
ctx.beginPath();
ctx.arc(159,115,35,0,Math.PI*2.3);
ctx.stroke();
ctx.fillStyle = 'rgba(0,0,255)';
// ctx.fill();

//two lines of waist
ctx.beginPath();
ctx.moveTo(135,145);
ctx.lineTo(135,185);
ctx.stroke();
ctx.beginPath();
ctx.moveTo(183,145);
ctx.lineTo(183,185);
ctx.stroke();

//ring
ctx.beginPath();
ctx.arc(160,154,3,0,Math.PI*2);
ctx.stroke();

//waist
ctx.beginPath();
ctx.arc(159,158,20,3.8,Math.PI*1.81,true);
ctx.stroke();

//pocket
ctx.beginPath();
ctx.arc(159.5,164,10,0,Math.PI);
ctx.stroke();
ctx.beginPath();
ctx.moveTo(149,164);
ctx.lineTo(170,164);
ctx.stroke();

//legs
ctx.beginPath();
ctx.arc(146,191,11.9,0,Math.PI*2);
ctx.stroke();
ctx.beginPath();
ctx.arc(172.3,191,11.9,0,Math.PI*2);
ctx.stroke();

//right hand
ctx.beginPath();
ctx.moveTo(185,140);
ctx.lineTo(194,170);
ctx.stroke();

//left hand
ctx.beginPath();
ctx.moveTo(133,140);
ctx.lineTo(124,170);
ctx.stroke();

//right palm
ctx.beginPath();
ctx.arc(129,170,5,0,Math.PI*2);
ctx.stroke();

//left palm
ctx.beginPath();
ctx.arc(189,170,5,0,Math.PI*2);
ctx.stroke();

//left moustache
ctx.beginPath();//top moustache
ctx.moveTo(140,110);
ctx.lineTo(125,105);
ctx.stroke();

ctx.beginPath();//middle moustache
ctx.moveTo(140,115);
ctx.lineTo(125,115);
ctx.stroke();

ctx.beginPath();//bottom moustache
ctx.moveTo(140,120);
ctx.lineTo(125,125);
ctx.stroke();

//right moustache
ctx.beginPath();//top moustache
ctx.moveTo(180,110);
ctx.lineTo(192,103);
ctx.stroke();

ctx.beginPath();//middle moustache
ctx.moveTo(180,115);
ctx.lineTo(193,115);
ctx.stroke();

ctx.beginPath();//bottom moustache
ctx.moveTo(180,120);
ctx.lineTo(194,125);
ctx.stroke();
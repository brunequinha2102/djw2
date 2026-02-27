
var canvas = document.getElementById("meucanvas");
var ctx = canvas.getContext("2d");

ctx.fillStyle = "#f105c6ff";
 //x, y, h, l 
ctx.fillRect(0,0,10000,10000);//faça um circulo


ctx.beginPath(); //comece a desenhar
ctx.moveTo(75, 50); //vá para esse ponto
ctx.lineTo(100, 75);//faça uma linha ate aqui
ctx.lineTo(100, 25);
ctx.fill(); //prencha o desenho
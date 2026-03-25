// # DEFINITIONS # //			// GOD ZIJ DANK ALLE GOEDE DINGEN HALELULJA PRIJS DE HEER VOOR ALTIJD!

//const print = console.log;
//const warn = console.warn;
//const error = console.error;

// # MAIN ENTRYPOINT # //

function main()
{	console.clear();
	print("liguma barazu!");
	
	

	let rpg = new RPG(document.getElementById("display"),
	{
		storyBoardPath: "./resources/imagez/story/",
		
	});
	rpg.renderer.canv.onclick =
	(function()
	{
		rpg.intro.audio.play();
		rpg.start();
		rpg.renderer.canv.onclick = null;
	});
}












// # END # //

// # DEFINITIONS # //			// GOD ZIJ DANK ALLE GOEDE DINGEN HALELULJA PRIJS DE HEER VOOR ALTIJD!

//const print = console.log;
//const warn = console.warn;
//const error = console.error;

// # CLASSES # //

class RPG
{
	constructor(canv, config)
	{
		this.running = false;
		
		//this.updateTasks = [];
		
		this.renderer = new RPG_Renderer(canv);
		
		////////////////////////////
		
		let introMusic = new Audio();
		introMusic.src = "./resources/music/RPG_intro.mp3";//config.audioList("intro");//
		this.intro = new RPG_Intro(this, introMusic, "./resources/imagez/story/"); //config.storyBoardPath
		this.intro.test();
		this.intro.start();
	}
	destruct()
	{
		//
	}
	
	start()
	{
		this.running = true;
		requestAnimationFrame(this.update.bind(this));
	}
	haltz()
	{
		this.running = false;
	}
	
	update(ts)
	{
		/// call update list
		//this.intro.update(ts);
		
		if(this.running) requestAnimationFrame(this.update.bind(this));
	}
}

class RPG_Error extends Error
{
	///
}


///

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
		this.ts = 0;
		this.pts = 0;
		this.__defineGetter__("deltaTime", function(){return (this.ts - this.pts) / 1000;}); //this.dt = 0;
		this.__defineGetter__("time", function(){return (this.ts) / 1000;});
		this.renderer = new RPG_Renderer(canv);
		
		////////////////////////////
		this.player = new RPG_Player(this);
		
		this.centity = -1;
		
		this.levels = new RPG_Levels(this); // [a, b] = [0, 0];
		
		this.bgm = new Audio();
		this.bgm.loop = true;	this.bgm.controls = false;
		this.bgm.select = function(sel){this.bgm.src = "./resources/music/RPG_dun"+sel+".mp3"; return this.bgm;}.bind(this);
		
		this.sfx = {walker: new Audio("./resources/sfx/walker.wav"), turner: new Audio("./resources/sfx/turning.wav"),attack: new Audio("./resources/sfx/attack.wav")};
		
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
	
	update(t)
	{
		this.ts = t;
		
		//this.dt = (this.ts - this.pts) / 1000;

		
		/// call update list
		//this.intro.update(ts);
		
		this.levels.render();
		
		if(this.centity!=-1) this.levels.levels[this.levels.clevel].enemies[this.centity].render();
		this.player.renderInterface();
		
		this.pts = this.ts;
		
		if(this.running) requestAnimationFrame(this.update.bind(this));
	}
}

class RPG_Error extends Error
{
	///
}


///

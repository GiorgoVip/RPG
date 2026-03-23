// # DEFINITIONS # //			// GOD ZIJ DANK ALLE GOEDE DINGEN HALELULJA PRIJS DE HEER VOOR ALTIJD!

const print = console.log;
const warn = console.warn;
const error = console.error;


// # MAIN ENTRYPOINT # //

function main()
{	console.clear();
	print("liguma barazu!");
	
	
	
	let rpg = new RPG(document.getElementById("display"));
	rpg.renderer.canv.onclick =
	(function()
	{
		rpg.intro.audio.play();
		rpg.start();
		rpg.renderer.canv.onclick = null;
	});
}


// # CLASSES # //

class RPG
{
	constructor(canv)
	{
		this.running = false;
		
		//this.updateTasks = [];
		
		this.renderer = new RPG_Renderer(canv);
		
		////////////////////////////
		
		let introMusic = new Audio();
		introMusic.src = "./resources/music/RPG_intro.mp3";
		this.intro = new RPG_Intro(this, introMusic, "./resources/imagez/story/");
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

class RPG_Renderer
{
	constructor(canv)
	{
		this.canv = canv;
		this.ctx = canv.getContext("2d");
		
		if(this.ctx)
		{
			this.ctx.imageSmoothingEnabled = false;
			
			this.ctx.font = "25px nunito";
			

			this.ctx.fillStyle = "#ffffffff";
			//this.ctx.fillRect(0,0,this.canv.width,this.canv.height);
			print(this.ctx);
		}
		else
		{
			//error("kekeeekeke");
			throw new RPG_Error("Failed to get 2d rendering context for my canvas ( 0 n 0 )");
			return null;
		}
	}
	destruct()
	{
		///
	}
	
	update()
	{
		///
	}
}

class RPG_Color
{
	constructor(r,g,b,a=255)
	{
		this.cdata = new Uint8ClampedArray([r,g,b,a]);
		
		this.__defineGetter__("red", (function(){return this.cdata[0] }));
		this.__defineGetter__("green", (function(){return this.cdata[1] }));
		this.__defineGetter__("blue", (function(){return this.cdata[2] }));
		this.__defineGetter__("alpha", (function(){return this.cdata[3] }));
		
		this.__defineSetter__("red", (function(d){return this.cdata[0]=d }));
		this.__defineSetter__("green", (function(d){return this.cdata[1]=d }));
		this.__defineSetter__("blue", (function(d){return this.cdata[2]=d }));
		this.__defineSetter__("alpha", (function(d){return this.cdata[3]=d }));
		
		this.__defineGetter__("redNormalized", (function(){return (this.cdata[0] / 255) }));
		this.__defineGetter__("greenNormalized", (function(){return (this.cdata[1] / 255) }));
		this.__defineGetter__("blueNormalized", (function(){return (this.cdata[2] / 255) }));
		this.__defineGetter__("alphaNormalized", (function(){return (this.cdata[3] / 255) }));
		//!!!!!!!
		//
		this.__defineSetter__("redNormalized", (function(d){return this.cdata[0]=d * 255 }));
		this.__defineSetter__("greenNormalized", (function(d){return this.cdata[1]=d * 255 }));
		this.__defineSetter__("blueNormalized", (function(d){return this.cdata[2]=d * 255 }));
		this.__defineSetter__("alphaNormalized", (function(d){return this.cdata[3]=d * 255 }));
	}
	destruct()
	{
		///
	}
}

class RPG_Entity
{
	constructor()
	{
		///
	}
	destruct()
	{
		///
	}
}

class RPG_Enemy extends RPG_Entity
{
	///
}

class RPG_Item extends RPG_Entity
{
	///
}

class RPG_Intro
{
	constructor(rpg, audio, storyBoardRoot)
	{
		this.running = false;
		this.saucy = false;
		
		this.renderer = rpg.renderer;
		this.updateTasks = rpg.updateTasks;
		this.audio = audio;
		this.audio.autoplay = false;
		this.audio.controls = false;
		this.audio.loop = false;
		this.timeStart = 0;
		////////////////////////////
		this.timeSection = 16;//sec
		

		this.audio.pause();	// even though it isn't playing
		this.audio.load();
		
		// load sauce sources:
		this.storyBoard = [];
		//this.audio.ref = this;
		//this.audio.onloadeddata = function(){
		let img;	// ontimeupdate // duration is not available until loaded
		//for(let i = 0; i <= this.duration / this.ref.timeSection; ++i)
		for(let i = 0; i != 6; ++i) // storyBoard has a fixed number of images anyway
		{
			img = new Image();
			img.src = storyBoardRoot + i + ".png";
			this.storyBoard[i] = img;
		}
		//};
		this.txtConfig =
		[
			[
				{
					txt: "Welcomes",
					btime: 2.0,
					pos: {x:150, y:300},
				},
				{
					txt: "Kek",
					btime: 3.0,
					pos: {x:100, y:200},
				},
			],
			[
				{
					txt: "TO",
					btime: 18.0,
					pos: {x:150, y:300},
				},
			],
			[
				{
					txt: "Ur memos",
					btime: 35.0,
					pos: {x:200, y:300},
				},
				{
					txt: "Ur",
					btime: 36.0,
					pos: {x:300, y:300},
				},
				{
					txt: "Ine",
					btime: 37.0,
					pos: {x:350, y:300},
				},
				
			],
		];
		this.audio.ref = this;
		this.audio.ontimeupdate = this.playback;

	}
	destruct()
	{
		///
	}
	
	test()
	{
		
		print("SAUCE");
		print(this.storyBoard[0]);print("SAUCE");
		this.renderer.ctx.drawImage(this.storyBoard[5], 0, 0, this.renderer.canv.width, this.renderer.canv.height);
	}
	start()//ts)
	{
		//this.timeStart = ts;
		this.running = true;	// put our update function in the updateTask list
		this.renderer.ctx.drawImage(this.storyBoard[5], 0, 0, this.renderer.canv.width, this.renderer.canv.height);
	}
	haltz()
	{
		this.running = false;
	}
	
	playback()
	{
		// audio currentTime is in sec
		
		let idx = Math.trunc( (this.currentTime+0.1) / this.ref.timeSection );
		
		print("crntTime: "+Math.trunc(this.currentTime)+"sec crntIdx: "+ idx );
		
		this.ref.renderer.ctx.drawImage(
		 this.ref.storyBoard[ idx ],
		 0, 0, this.ref.renderer.canv.width, this.ref.renderer.canv.height);
		
		for(let i in this.ref.txtConfig[idx])
		{
		
			this.ref.renderer.ctx.fillStyle = "rgba(255,255,255,"+ (this.currentTime - this.ref.txtConfig[idx][i].btime) +")";
		
			this.ref.renderer.ctx.fillText( this.ref.txtConfig[idx][i].txt,
			 this.ref.txtConfig[idx][i].pos.x,
			 this.ref.txtConfig[idx][i].pos.y);
			 //(this.ref.renderer.canv.width/2) - (this.ref.renderer.ctx.measureText("Riguma Barazu").width/2),
			 //this.ref.renderer.canv.height/2);
		}
		this.ref.renderer.ctx.fillStyle = "#ffffffff";
	}
	/*update(ts)
	{
		//ts = (ts - this.timeStart) / 1000
		
		if(!this.running)
			this.timeStart = ts;
		else
		{
			if(this.audio.paused) // kek
				this.audio.play();

			this.audio.currentTime = (ts - this.timeStart) / 1000;
			print("paused: "+this.audio.paused);
			print("crntTime: "+Math.trunc(this.audio.currentTime)+" crntIdx: "+Math.trunc( this.audio.currentTime / this.timeSection ));
			this.renderer.ctx.drawImage(
			this.storyBoard[ Math.trunc( this.audio.currentTime / this.timeSection ) ],
			0, 0, this.renderer.canv.width, this.renderer.canv.height);
		}
	}*/
}




// # END # //










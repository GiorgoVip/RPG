// # CLASSES # //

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

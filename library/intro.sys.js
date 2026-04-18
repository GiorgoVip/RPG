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
		this.sroot = storyBoardRoot;//this.storyBoard = [];
		//this.audio.ref = this;
		//this.audio.onloadeddata = function(){
		//let img;	// ontimeupdate // duration is not available until loaded
		//for(let i = 0; i <= this.duration / this.ref.timeSection; ++i)
		/*for(let i = 0; i != 6; ++i) // storyBoard has a fixed number of images anyway
		{
			img = new Image();
			img.src = storyBoardRoot + i + ".png";
			this.storyBoard[i] = img;
		}*/
		//};
		this.txtConfig =
		[
			[
				{
					txt: "Welcome warrior",
					btime: 1.0,
					pos: {x:200, y:120}
				},
				{
					txt: "To the lands of Kekeke!",
					btime: 3.0,
					pos: {x:150, y:170}
				},
				{
					txt: "You need to save de pirinesense",
					btime: 7.0,
					pos: {x:150, y:220}
				},
			],
			[
				{
					txt: "blablabla",
					btime: 18.0,
					pos: {x:150, y:300}
				},
				{
					txt: "ghelp meh",
					btime: 23.0,
					pos: {x:150, y:170}
				},
			],
			[
				{
					txt: "Ur memos",
					btime: 35.0,
					pos: {x:200, y:300}
				},
				{
					txt: "Ur",
					btime: 36.0,
					pos: {x:300, y:300}
				},
				{
					txt: "Ine",
					btime: 37.0,
					pos: {x:350, y:300}
				}
				
			],
		];
		this.play=true;
		//this.audio.ref = this;
		this.audio.ontimeupdate = this.playback.bind(this);
	}
	destruct()
	{
		///
	}
	
	test()
	{
		
		/*print("SAUCE");
		print(this.storyBoard[0]);print("SAUCE");
		this.renderer.ctx.drawImage(this.storyBoard[5], 0, 0, this.renderer.canv.width, this.renderer.canv.height);*/
	}
	start()//ts)
	{
		//this.timeStart = ts;
		this.running = true;	// put our update function in the updateTask list
		this.renderer.drawBG(this.sroot+( 5 )+".png");//this.storyBoard[5]);//, 0, 0, this.renderer.canv.width, this.renderer.canv.height);
	}
	haltz()
	{
		this.running = false;
	}
	
	playback()
	{
		// audio currentTime is in sec
		
		let idx = Math.trunc( (this.audio.currentTime+0.3) / this.timeSection );
		
		print("crntTime: "+Math.trunc(this.audio.currentTime)+"sec crntIdx: "+ idx );
		
		this.renderer.drawBG(
		 this.sroot+( idx )+".png"); //this.storyBoard[ idx ]); //,
		// 0, 0, this.ref.renderer.canv.width, this.ref.renderer.canv.height);
		
		for(let i in this.txtConfig[idx])
		{
		
			this.renderer.ctx.fillStyle = "rgba(255,255,255,"+ (this.audio.currentTime - this.txtConfig[idx][i].btime) +")";
		
			this.renderer.ctx.fillText( this.txtConfig[idx][i].txt,
			 this.txtConfig[idx][i].pos.x,
			 this.txtConfig[idx][i].pos.y);
			 //(this.ref.renderer.canv.width/2) - (this.ref.renderer.ctx.measureText("Riguma Barazu").width/2),
			 //this.ref.renderer.canv.height/2);
		}
		this.renderer.ctx.fillStyle = "#ffffffff";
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

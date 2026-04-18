// # DEFINITIONS # //			// GOD ZIJ DANK ALLE GOEDE DINGEN HALELULJA PRIJS DE HEER VOOR ALTIJD!

//const print = console.log;
//const warn = console.warn;
//const error = console.error;

// # MAIN ENTRYPOINT # //

function main()
{	console.clear();
	print("riguma barazu!");
	
	//let fl = new FileLoader(); fl.getFile();

	let rpg = new RPG(document.getElementById("display"),
	{
		storyBoardPath: "./resources/imagez/story/",
		
	});
	rpg.renderer.canv.onclick = RPG_Input.clickIntro.bind(rpg);
	//window.onkeydown = RPG_Input.action.bind(rpg);
	/*(function()
	{
		rpg.intro.audio.play();
		rpg.start();
		rpg.renderer.canv.onclick = null;
	});*/
}

class RPG_Input
{
	static clickIntro()
	{
		list(this);
		this.intro.audio.play();
		this.renderer.canv.onclick = RPG_Input.click.bind(this);
	}
	static click()
	{
		if(this.intro.play)	// ON READYSTATE INITIALIZER:
		{
			this.intro.play=false;
			this.intro.audio.currentTime=95;
			
			window.onkeydown = RPG_Input.action.bind(this);
			document.getElementById("actionMario").onclick = RPG_Input.attack.bind(this);
			// Now we can actually start!
			this.levels.load(1);
			this.start();					/// Yes I should have made it more dynamic by making the intro a true level but I don't have time for that and Web & JS is annoying lol, especially Web
		}
		//list(arguments[0]);
		/*rpg.levels.finished = true;
		
		if(rpg.level.finished)
			rpg.level.loadNext();
		else
		{
			player.move();
		}*/
	}
	
	static action(ke)
	{
		print("Input Key: "+ke.key);
		
	   if(this.centity == -1)
		switch(ke.key)
		{
			case "m":
			{
				this.levels.popupMap(print);
				break;
			}
			default:
			{
				///
				break;
			}
			case "ArrowUp":
			{
				this.sel = ['y','x'][this.player.dir%2];
				this.add = [1,1,-1,-1][this.player.dir%4];
				this.player.pos[this.sel] += this.add;
				if(this.levels.levels[this.levels.clevel].map[this.player.pos.y][this.player.pos.x] == '#')
					this.player.pos[this.sel] -= this.add;
				else this.levels.potentialEncounter();

				break;
			}
			case "ArrowDown":
			{
				this.sel = ['y','x'][this.player.dir%2];
				this.add = [-1,-1,1,1][this.player.dir%4];
				this.player.pos[this.sel] += this.add;
				if(this.levels.levels[this.levels.clevel].map[this.player.pos.y][this.player.pos.x] == '#')
					this.player.pos[this.sel] -= this.add;
				
				else this.levels.potentialEncounter();

				break;
			}
			case "ArrowRight":
			{	
				/*this.sel = ['x','y'][this.player.dir%2];
				this.add = [1,-1,-1,1][this.player.dir%4];
				this.player.pos[this.sel] += this.add;
				if(this.levels.levels[this.levels.clevel].map[this.player.pos.y][this.player.pos.x] == '#')
					this.player.pos[this.sel] -= this.add;
				*/
				++this.player.dir;
				break;
			}
			case "ArrowLeft":
			{	//this.sfx.turner.play();
				/*this.sel = ['x','y'][this.player.dir%2];
				this.add = [-1,1,1,-1][this.player.dir%4];
				this.player.pos[this.sel] += this.add;
				if(this.levels.levels[this.levels.clevel].map[this.player.pos.y][this.player.pos.x] == '#')
					this.player.pos[this.sel] -= this.add;
				*/
				this.player.dir+= 3;	//! WARNING: Unlike normal computer integers JS numbers are weird, bad and designed to be a pain in the...
										//!  Normally once it goes over the max possible value it loops back to 0
										//!    And small negative numbers are basically large numbers, but ofc JS put in the effort of not being regular computer numbers so in JS it goes rogue, so basically do not turn a lot other wise it will break
				break;
			}
		}
	}
	static attack()
	{print("ATK: "+this.player.turn);	this.sfx.attack.play();
		if(this.centity != -1 && this.player.turn)
		{
			//this.player.turn = false;
			console.log("evil PRE: "+this.levels.levels[this.levels.clevel].enemies[this.centity].health); --this.levels.levels[this.levels.clevel].enemies[this.centity].health; console.log("evil PST: "+this.levels.levels[this.levels.clevel].enemies[this.centity].health);
			if(!this.levels.levels[this.levels.clevel].enemies[this.centity].health)
			{	// actually a task for the enemy health setter...
				this.levels.levels[this.levels.clevel].enemies[this.centity].resetHealth();
				this.centity = -1;	//this.player.turn = true;
				--this.player.remEnemies; if(this.player.remEnemies <= 0) this.levels.loadNext();
			}
			else { this.player.turn = false; window.setTimeout(this.levels.levels[this.levels.clevel].enemies[this.centity].attack.bind(this.levels.levels[this.levels.clevel].enemies[this.centity]), 500); }
		}
	}
	
}



/*class FileLoader
{
	constructor()
	{
		this.hcanv = document.createElement("canvas");
		this.hcanv.height = 1000;
		this.hcanv.width = 1000;
		this.m = new Image();
	}
	getFile(path)
	{
		this.m.src = "./resources/imagez/story/"; // path
		this.c = this.hcanv.getContext("2d");
		this.c.drawImage(this.m, 0, 0);
		let d = this.c.getImageData(0,0,1000,1000);
		for(let i in d)
			console.log(i+": "+d[i]);
	}
}*/






// # END # //

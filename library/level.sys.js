// # DEFINITIONS # //

const RPG_THEME_BLUE = 1;
const RPG_THEME_GARDEN = RPG_THEME_BLUE+1;
const RPG_THEME_PYRAMID = RPG_THEME_GARDEN+1;
const RPG_THEME_MASKS = RPG_THEME_PYRAMID+1;
const RPG_THEME_NULL = 0;

// # CLASSES # //

class RPG_Levels
{
	constructor(rpg)
	{
		this.rpg = rpg;
		this.finished = false;
		this.levels =
		[
			{
				name: "intro",
				
				theme: null,
				enemies: [],//mxl: 0,				// map width
				map: void(0),
				
				enemySpawn: void(0)
				
			},
			
			{
				name: "basement",
				
				theme: RPG_THEME_BLUE,
										remEnemies: 3, chance: 10, enemies: [ new RPG_ENEMY_GHOST(rpg), new RPG_ENEMY_BLOB(rpg) ],
				map: [
				
				"##############",
				"#            #",
				"# ########## #",
				"# ##       # #",
				"# ## ####### #",
				"# ##         #",
				"#S############",
				"##############"
				
				
				].reverse()
			},
			{
				name: "cold-descent",
				
				theme: RPG_THEME_PYRAMID,
										remEnemies: 5, chance: 30, enemies: [ new RPG_ENEMY_BAT(rpg), new RPG_ENEMY_BLOB(rpg), new RPG_ENEMY_KETCHUP(rpg) ],
				map: [
				
				"#####",
				"#  F#",
				"#  ##",
				"#S###",
				"#####"
				
				].reverse()
			}
		];		//this.loadLevelData();
		
		this.cbg = new Image();
		this.clevel = 0;
	}
	destruct()
	{
		//
	}
	
	/*loadLevelData()
	{
		window._RPG_LEVEL_DATA = null;
		for(let x in this.levels)
		{
			let s = document.createElement("script");
			s.src = "./resources/levelz/level_"+x+".lev.js";
			document.body.appendChild(s);
			// should immidiatlty load not async!
			
			this.levels[x].map = _RPG_LEVEL_DATA;
			s.remove();
		}
	}*/
	
	load(x)
	{
		this.clevel = x;
		for(let y in this.levels[this.clevel].map)
		{
			this.rpg.player.pos.x = this.levels[this.clevel].map[y].indexOf('S');
			if(this.rpg.player.pos.x != -1)
			{
				this.rpg.player.pos.y = +y;//////!!!!!!!
				break;
			}
		} // test this please
		this.rpg.player.resetHealth(); this.rpg.player.remEnemies = this.levels[this.clevel].remEnemies; this.rpg.bgm.select(this.levels[this.clevel].theme).play();
	}
	loadNext()
	{
		this.load(this.clevel+1);
	}
	loadPrev()
	{
		if(this.levels[this.clevel-1].map!=undefined) this.load(this.clevel-1);
	}
	
	peek(pos,d)	// + pattern -|-
	{
		// b[x + mxl*y]
		let ydr = [0, 1, 0, -1];	// 0: _|_  1: |-  2: -.-  3: -|
		let xdr = [-1, 0, 1, 0];
		let obj; let img;
		
		for(let c = 0; c != 3; ++c)
		{
			//alert(typeof pos.y);
			//alert(this.levels[this.clevel].map[+(pos.y)+ydr[0]]);//!!!
			obj = this.levels[this.clevel].map[pos.y + ydr[d%ydr.length]][pos.x + xdr[d%xdr.length]];
			img |= ((obj!='#') << c);
			++d;
		}
		return img;
	
	}
	
	
	render()
	{
		let room = this.peek(this.rpg.player.pos, this.rpg.player.dir);
		this.rpg.renderer.drawBG("./resources/imagez/rooms/1/"+room+".png");
		//print(this.rpg.deltaTime );
		//alert("Interupt/measure deltaTime")
		//this.rpg.renderer.drawBG("./resources/imagez/rooms/0.png");
	}
	popupMap(Fdisplay)
	{//	-_- \\ <( Ahh, classic JS... )
		let og = this.levels[this.clevel].map[this.rpg.player.pos.y]
		let slice = this.levels[this.clevel].map[this.rpg.player.pos.y].split('');
		slice[this.rpg.player.pos.x] = ['^','>','v','<'][this.rpg.player.dir%4];
		this.levels[this.clevel].map[this.rpg.player.pos.y] = slice.join('');
		Fdisplay(this.levels[this.clevel].map.reverse().join("\n"));
		this.levels[this.clevel].map.reverse()[this.rpg.player.pos.y] = og;
		
	 // Not a problem as long as it doesn't touch the '#'.
	 // 'S' is only used on init and everything that is not a '#' is empty space.
	}
	
	
	potentialEncounter()
	{
	    this.rpg.centity =
		((Math.random() * 100) <= this.levels[this.clevel].chance)
			
			? Number.parseInt( Math.random() * this.levels[this.clevel].enemies.length )
			: -1;
	}

}





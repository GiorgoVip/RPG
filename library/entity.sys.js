// # CLASSES # //

class RPG_Entity
{
	constructor(rpg,startHealth)
	{
		this.pos = {x: void(0), y: void(0)};	this.rpg = rpg;
		//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//
		this._startHealth = this._health = clamp(startHealth,0,100);
		this.__defineSetter__("health", function(n){this._health=clamp(n,0,100)});
		this.__defineGetter__("health", function(){return this._health});
	}
	destruct()
	{
		///
	}
	resetHealth(){print("ph: "+this.health); this._health = this._startHealth; print("h: "+this.health);}
	render()
	{
		///
	}
}
class RPG_Enemy extends RPG_Entity
{
    constructor(rpg,ime,frameAmount,startHealth=100,atk=0,dpf=0.1)
	{
		super(rpg,startHealth);
		this.enemyType = ime+"/";//"RPG_"+enemyType;
		this.currentFrame = 0; this.frameAmount = frameAmount; this.dpf = dpf; this.atk = atk;
	}
	destruct()
	{
		///
		super.destruct();
	}
	render()
	{
		this.currentFrame = Number.parseInt(this.rpg.time/this.dpf) % this.frameAmount; //console.log("./resources/imagez/enemies/"+this.enemyType+this.currentFrame+".png")
		this.rpg.renderer.drawEN("./resources/imagez/enemies/"+this.enemyType+this.currentFrame+".png");
	}
	attack()
	{
		if(!this.rpg.player.turn)
		{
			print("PRE: "+this.rpg.player.health); this.rpg.player.health -= this.atk; print("PST: "+this.rpg.player.health);
			if(!this.rpg.player.health)
			{	// actually a task for the playr health setter...
				this.rpg.centity = -1;
				//this.rpg.player.resetHealth();
				this.rpg.levels.loadPrev();
			}
			this.rpg.player.turn = true; // ! not done when monster is ded and cannto atk
		}
	}
}

class RPG_Item extends RPG_Entity
{
	///
}
class RPG_Player extends RPG_Entity
{
	constructor(rpg)
	{
		super(rpg,100);
		this.dir = 0;
		this.turn = true; this.remEnemies = void(0);
		
	}
	destruct()
	{
		///
		super.destruct();
	}

	
	renderInterface()
	{	let cenemy = this.rpg.levels.levels[this.rpg.levels.clevel].enemies[this.rpg.centity];	// Yes yes, I should have made a current enemy getter...
		this.rpg.renderer.ctx.fillStyle = "#1af900";
		this.rpg.renderer.ctx.fillText( this._health, 10, 30 );
		this.rpg.renderer.ctx.fillStyle = "#f90000";
		if(cenemy!=undefined) this.rpg.renderer.ctx.fillText( cenemy._health, this.rpg.renderer.canv.width-this.rpg.renderer.ctx.measureText(cenemy._health).width-10, this.rpg.renderer.canv.height-35+30 );
		this.rpg.renderer.ctx.fillStyle = "#ffffff"; this.rpg.renderer.ctx.fillText( this.remEnemies, this.rpg.renderer.canv.width-this.rpg.renderer.ctx.measureText(this.remEnemies).width-10, 30 );
	}
}

class RPG_ENEMY_GHOST extends RPG_Enemy {constructor(rpg){super(rpg, "slimeGhost", 5, 7, 1 )}};
class RPG_ENEMY_BLOB extends RPG_Enemy {constructor(rpg){super(rpg, "slimeSoldier", 4, 10, 3 )}};
class RPG_ENEMY_BAT extends RPG_Enemy {constructor(rpg){super(rpg, "slimeBatSoldier", 4, 9, 5 )}};
class RPG_ENEMY_KETCHUP extends RPG_Enemy {constructor(rpg){super(rpg, "bossKetchup", 5, 3, 10 )}};
class RPG_ENEMY_NULL extends RPG_Enemy {constructor(rpg){super(rpg)}};

class RPG_ITEM_SWORD extends RPG_Item {constructor(rpg){super(rpg)}};




// # CLASSES # //

class RPG_Entity
{
	constructor(rpg)
	{
		this.pos = {x: void(0), y: void(0)};	this.rpg = rpg;
		//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//\\//
		this._health = 100;
		this.__defineSetter__("health", function(n){this._health=clamp(n)});
		this.__defineGetter__("health", function(){return this._health});
	}
	destruct()
	{
		///
	}
	
	render()
	{
		///
	}
}
class RPG_Enemy extends RPG_Entity
{
    constructor(rpg,ime,frameAmount)
	{
		super(rpg);
		this.enemyType = ime+"/";//"RPG_"+enemyType;
		this.currentFrame = 0; this.frameAmount = frameAmount; this.dpf = 0.1;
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
}

class RPG_Item extends RPG_Entity
{
	///
}
class RPG_Player extends RPG_Entity
{
	constructor()
	{
		super();
		//this.cpos = {x: void(0), y: void(0)};
		this.dir = 0;
		
	}
	destruct()
	{
		///
		super.destruct();
	}
}


class RPG_ENEMY_GHOST extends RPG_Enemy {constructor(rpg){super(rpg, "slimeGhost", 5 )}};
class RPG_ENEMY_BLOB extends RPG_Enemy {constructor(rpg){super(rpg, "slimeSoldier", 5 )}};
class RPG_ENEMY_BAT extends RPG_Enemy {constructor(rpg){super(rpg, "slimeSoldierBat", 5 )}};
class RPG_ENEMY_BOSS extends RPG_Enemy {constructor(rpg){super(rpg, "elMacho", 5 )}};
class RPG_ENEMY_NULL extends RPG_Enemy {constructor(rpg){super(rpg)}};

// # CLASSES # //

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
			print(this.ctx);
			
			this.bgi = new Image(); this.eni = new Image();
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
	//*pulse()
	drawBG(src)
	{
		this.bgi.src = src;	// might cause some latency issues
		this.ctx.drawImage( this.bgi, 0, 0, this.canv.width, this.canv.height );
	}
	drawEN(src)
	{
		this.eni.src = src;	// might cause some latency issues
		this.ctx.drawImage( this.eni, 0, 0, this.canv.width, this.canv.height );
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

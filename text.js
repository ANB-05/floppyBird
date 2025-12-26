let cvt = document.querySelector('#mycanvas');
let ctx = cvt.getContext("2d");

let degree = Math.PI / 180
let frames = 0

let sprite = new Image();
sprite.src = "backg.png"


let bg = {
    sX:5,
    sY:0,
    w:275,
    h:226,
    x:0,
    y:cvt.height -226,
    draw:function(){
        ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x + this.w,this.y,this.w,this.h)
    }
}

let fg = {
    sX:600,
    sY:10,
    w:58,
    h:500,
    x:100,
    dx:2,
    y:10,
    draw:function(){
        ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        
    },
    update : function(){
        
    }
}


let bird = {
    animation:[
        {sX:299,sY:140},
        {sX:299,sY:167},
        {sX:299,sY:196},
        {sX:299,sY:140},
    ],
    w:36,
    h:29,
    x:30,
    y:150,
    speed:0,
    gravity:0.25,
    rotation:0,
    jump:5,
    animationIndex : 0,
    draw:function(){
        // ctx.save()
        // ctx.translate(this.x,this.y)
        // ctx.rotate(this.rotation)
        let bird = this.animation[this.animationIndex]
        ctx.drawImage(sprite,bird.sX,bird.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        // ctx.restore()
        
    },
    update:function(){
        let wing = state.current == state.getready ?  20 : 5;
        this.animationIndex += frames % wing == 0 ? 1:0;
        this.animationIndex = this.animationIndex % this.animation.length;

        if(state.current == state.getready){
            this.y = 150;
        }else{
            this.speed += this.gravity;
            this.y += this.speed;
            if(this.speed < this.jump){
                this.rotation = -25 * degree
            }else{
                this.rotation = 90 * degree
            }
        }

        if(this.y + this.h/2>cvt.height -fg.h){
            this.y = cvt.height -fg.h -this.h/2
            this.animationIndex = 0
            if(state.current==state.game){
                state.current=state.over
            }
        }

    },
    flap : function(){
        this.speed = -this.jump
    }

}


var state = {
    current : 0,
    getready : 0,
    game : 1,
    over : 2
}

function clickhandler(){
    switch(state.current){
        case state.getready:
            state.current = state.game;
            break
        case state.game:
            bird.flap()
            break
        default:
            bird.speed = 0
            bird.rotation = 0
            state.current = state.getready
            break
    }
}


document.addEventListener('click',clickhandler)
document.addEventListener('keydown',(e)=>{
    if(e.which==32){
        clickhandler()
    }
})



function update(){
    
    fg.update()
   
}

function draw(){
    
    fg.draw()
    
}

function animate(){
    update()
    draw()
    frames ++;
    requestAnimationFrame(animate)
}


animate()
let cvt = document.querySelector('#mycanvas');
let ctx = cvt.getContext("2d");

let degree = Math.PI / 180
let frames = 0

let sprite = new Image();
sprite.src = "backg.png"

//audio
let sscore = new Audio()
sscore.src = "sounds/point.mp3"

let sflap = new Audio()
sflap.src = "sounds/flap.wav"

let sdie = new Audio()
sdie.src = "sounds/die.wav"

let shit = new Audio()
shit.src = "sounds/hit.wav"

let swoosh = new Audio()
swoosh.src = "sounds/swoosh.wav"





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
    sX:300,
    sY:20,
    w:235,
    h:116,
    x:0,
    dx:2,
    y:cvt.height -96,
    draw:function(){
        ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x + this.w,this.y,this.w,this.h)
    },
    update : function(){
        if(state.current == state.game){
            this.x = (this.x - this.dx) % (this.w/2)
        }
    }
}

let pipes = {
    top :{
        sX:600,
        sY:20
    },
    bottom : {
        sX:544,
        sY:20
    },
    w:58,
    h:440,
    dx:2,
    gap:120,
    position:[],
    maxYpo : -150,
    

    draw:function(){
        for(let i = 0; i< this.position.length;i++){
            let p = this.position[i]
            let topYpos = p.y
            let bottomYpos = p.y + this.h +this.gap
            //top pipe
            ctx.drawImage(sprite,this.top.sX ,this.top.sY,this.w,this.h-10, p.x , topYpos, this.w,this.h)
            //bottom pipe
            ctx.drawImage(sprite,this.bottom.sX,this.bottom.sY,this.w,this.h, p.x, bottomYpos, this.w-7,this.h)
        }

    },

    update:function(){
        if(state.current != state.game)return
        if(frames % 100 == 0){
            this.position.push({
                x:cvt.width,
                y:this.maxYpo * (Math.random() +1),
            })
        }
        for(i=0;i<this.position.length;i++){
            let p = this.position[i]
            p.x -= this.dx

            let bottompipe = p.y + this.h+ this.gap
            if(bird.x+bird.radius > p.x && bird.x-bird.radius < p.x + this.w && bird.y+bird.radius > bird.y && bird.y - bird.radius < p.y+this.h){
                shit.play()
                state.current = 2
                sdie.play()
            }
            if(bird.x+bird.radius > p.x && bird.x-bird.radius < p.x + this.w && bird.y+bird.radius > bottompipe && bird.y - bird.radius < bottompipe+this.h){
                shit.play()
                state.current = 2
                sdie.play()
            }

            if(p.x + this.w < 0){
                this.position.shift()
                score.value += 1
                sscore.play()
                score.best = Math.max(score.value,score.best)
                localStorage.setItem('best',score.best)
            }
        }
    },

    

}

let getReady = {
    sX:0,
    sY:266,
    w:185,
    h:166,
    x:70,
    y:cvt.height -346,
    draw:function(){
        if(state.current == state.getready){
            ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        }
        
    }
}

let gameOver = {
    sX:188,
    sY:266,
    w:285,
    h:266,
    x:40,
    y:cvt.height -446,
    draw:function(){
        if(state.current == state.over){
            ctx.drawImage(sprite,this.sX,this.sY,this.w,this.h,this.x,this.y,this.w,this.h)
        }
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
    gravity:0.2,
    rotation:0,
    jump:4,
    radius:12,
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


let score = {
    best: parseInt(localStorage.getItem("best")) || 0,
    value:0,

    draw:function(){
        ctx.fillStyle = "white"
        ctx.strokeStyle = "black"

        if(state.current == state.game){
            ctx.lineWidth = 2
            ctx.font = "35px IMPACT"

            ctx.fillText(this.value,140,50)
            ctx.strokeText(this.value,140,50)
        }
        if(state.current == state.over){
            ctx.font = "25px IMPACT"

            ctx.fillText(this.value,235,135)
            ctx.strokeText(this.value,235,135)

            ctx.fillText(this.best,235,185)
            ctx.strokeText(this.best,235,185)

        }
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
            sflap.play()
            bird.flap()
            break
        default:
            bird.speed = 0
            bird.rotation = 0
            pipes.position = []
            score.value = 0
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
    bird.update()
    fg.update()
    pipes.update()
}

function draw(){
    ctx.fillStyle = "rgba(255, 253, 253, 0.78)"
    ctx.fillRect(0,0,cvt.width,cvt.height)
    bg.draw()
    pipes.draw()
    fg.draw()
    bird.draw()
    getReady.draw()
    gameOver.draw()
    score.draw()
}

function animate(){
    update()
    draw()
    frames ++;
    requestAnimationFrame(animate)
}


animate()
class HeatHand {
    constructor(x, y, w, h, angle)
    {
        this.x = x
        this.y = y
        this.w = w
        this.h = h
        this.angle = angle

        var characteristics = {
            density: 0.5
        }

        this.body = Bodies.rectangle (this.x, this.y, this.w, this.h, characteristics)
        this.image = loadImage("Assets/heatHand_pc.png")
        World.add(copyWorld, this.body)
    }

    display()
    {
        if(keyIsDown(RIGHT_ARROW))
        {
            this.angle = this.angle +1
        }

        var pos = this.body.position
        push()
        translate(pos.x, pos.y)
        rotate(this.angle)
        imageMode(CENTER)
        image(this.image, 0, 0, this.w, this.h)
        pop()
    }
}
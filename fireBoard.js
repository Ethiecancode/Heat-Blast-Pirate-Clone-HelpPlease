class FireBoard {
    constructor (x, y, w, h)
    {
        this.x = x
        this.y = y
        this.w = w
        this.h = h

        var characteristics = {
            isStatic: true,
            density: 1
        }

        this.body = Bodies.rectangle (this.x, this.y, this.w, this.h, characteristics)
        this.image = loadImage("Assets/fireBoard_asset.png")
        World.add(copyWorld, this.body)
    }

    display()
    {
        var pos = this.body.position
        push()
        translate(pos.x, pos.y)
        imageMode(CENTER)
        image(this.image, 0, 0 - 50, this.w, this.h)
        // the y position of the image display for the...
        // ...object is higher than the object's actually position
        pop()
    }
}
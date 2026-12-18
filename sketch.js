const Engine = Matter.Engine
const World = Matter.World
const Bodies = Matter.Bodies
const Body = Matter.Body
const Constraint = Matter.Constraint

var copyEngine, copyWorld

var fireBoard
var heatBlast_char, heatBlastHand

function preload()
{
    heatBlast_bg = loadImage("Assets/heatblast_bg.png")
    heatBlast_char = loadImage("Assets/heatBody_pc.png")
}

function setup()
{
    copyEngine = Engine.create()
    copyWorld = copyEngine.world

    createCanvas(1910, 952.4)

    fireBoard = new FireBoard(width - 1800, height - 400, 200, 200)
    heatBlastHand = new HeatHand (width - 1800, height - 480, 200, 200, angle)
}

function draw()
{
    Engine.update(copyEngine)
    
    background(heatBlast_bg)

    fireBoard.display()
    push()
    imageMode(CENTER)
    image(heatBlast_char, width - 1800, height - 600, 200, 200)
    pop()
    heatBlastHand.display()
}
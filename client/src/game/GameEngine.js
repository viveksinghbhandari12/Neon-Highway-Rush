class GameEngine {

constructor(canvas, callbacks = {}) {

this.canvas = canvas
this.ctx = canvas.getContext('2d')
this.callbacks = callbacks

this.gameState = "playing"

this.score = 0
this.speed = 0
this.baseSpeed = 2
this.maxSpeed = 15

this.nitro = 100
this.nitroActive = false
this.nitroConsumptionRate = 0.5
this.nitroRegenRate = 0.1

this.roadWidth = 400
this.laneCount = 3
this.laneWidth = this.roadWidth / this.laneCount
this.roadX = (canvas.width - this.roadWidth) / 2
this.roadOffset = 0

this.playerCar = {
x: canvas.width / 2,
y: canvas.height - 120,
width: 60,
height: 100,
lane: 1,
targetX: canvas.width / 2
}

this.enemyCars = []
this.enemySpawnTimer = 0

this.animationId = null
this.lastTime = 0

this.images = {}

this.images.player = new Image()
this.images.player.src = "/cars/player-car.png"

this.images.enemy1 = new Image()
this.images.enemy1.src = "/cars/enemy-car1.png"

this.images.enemy2 = new Image()
this.images.enemy2.src = "/cars/enemy-car2.png"

this.images.enemy3 = new Image()
this.images.enemy3.src = "/cars/enemy-car3.png"

this.resize()
window.addEventListener("resize", () => this.resize())

this.setupInputHandlers()

}

resize() {

this.canvas.width = window.innerWidth
this.canvas.height = window.innerHeight

this.roadX = (this.canvas.width - this.roadWidth) / 2

this.playerCar.x = this.canvas.width / 2
this.playerCar.targetX = this.canvas.width / 2
this.playerCar.y = this.canvas.height - 120

}

setupInputHandlers() {

window.addEventListener("keydown", e => {

if (e.key === "ArrowLeft" || e.key === "a") this.movePlayerLeft()
if (e.key === "ArrowRight" || e.key === "d") this.movePlayerRight()

})

}

movePlayerLeft() {

if (this.playerCar.lane > 0) {

this.playerCar.lane--

this.playerCar.targetX =
this.roadX +
this.laneWidth / 2 +
this.playerCar.lane * this.laneWidth

}

}

movePlayerRight() {

if (this.playerCar.lane < this.laneCount - 1) {

this.playerCar.lane++

this.playerCar.targetX =
this.roadX +
this.laneWidth / 2 +
this.playerCar.lane * this.laneWidth

}

}

updatePlayer() {

const dx = this.playerCar.targetX - this.playerCar.x
this.playerCar.x += dx * 0.15

}

spawnEnemy() {

if (this.enemyCars.length > 5) return

const lane = Math.floor(Math.random() * this.laneCount)

const x =
this.roadX +
this.laneWidth / 2 +
lane * this.laneWidth

const enemyTypes = [
this.images.enemy1,
this.images.enemy2,
this.images.enemy3
]

const enemyImage =
enemyTypes[Math.floor(Math.random() * enemyTypes.length)]

this.enemyCars.push({
x,
y: -120,
width: 60,
height: 100,
lane,
image: enemyImage,
speed: this.baseSpeed + Math.random() * 2,
passed: false
})

}

updateEnemies(deltaTime) {

this.enemySpawnTimer += deltaTime

if (this.enemySpawnTimer > 1000) {

this.spawnEnemy()
this.enemySpawnTimer = 0

}

for (let i = this.enemyCars.length - 1; i >= 0; i--) {

const enemy = this.enemyCars[i]

enemy.y += enemy.speed

if (!enemy.passed && enemy.y > this.playerCar.y) {

enemy.passed = true
this.score++

}

if (enemy.y > this.canvas.height + 150) {

this.enemyCars.splice(i, 1)

}

}

}

checkCollisions() {

const playerRect = {
x: this.playerCar.x - this.playerCar.width / 2,
y: this.playerCar.y - this.playerCar.height / 2,
width: this.playerCar.width,
height: this.playerCar.height
}

for (const enemy of this.enemyCars) {

const enemyRect = {
x: enemy.x - enemy.width / 2,
y: enemy.y - enemy.height / 2,
width: enemy.width,
height: enemy.height
}

if (
playerRect.x < enemyRect.x + enemyRect.width &&
playerRect.x + playerRect.width > enemyRect.x &&
playerRect.y < enemyRect.y + enemyRect.height &&
playerRect.y + playerRect.height > enemyRect.y
) {

this.gameOver()
return true

}

}

}

updateRoad() {

const currentSpeed =
this.nitroActive ? this.speed * 1.5 : this.speed

this.roadOffset += currentSpeed * 2

this.speed = Math.min(
this.maxSpeed,
this.baseSpeed + this.score / 1000
)

}

gameOver() {

this.gameState = "gameover"

if (this.callbacks.onGameOver)
this.callbacks.onGameOver(this.score)

}

update(deltaTime) {

if (this.gameState !== "playing") return

this.updateRoad()
this.updatePlayer()
this.updateEnemies(deltaTime)
this.checkCollisions()

if (this.callbacks.onScoreUpdate)
this.callbacks.onScoreUpdate(this.score)

}

drawRoad() {

const ctx = this.ctx

ctx.fillStyle = "#111"
ctx.fillRect(this.roadX,0,this.roadWidth,this.canvas.height)

ctx.strokeStyle = "#00ffff"
ctx.lineWidth = 4

ctx.beginPath()
ctx.moveTo(this.roadX,0)
ctx.lineTo(this.roadX,this.canvas.height)
ctx.stroke()

ctx.beginPath()
ctx.moveTo(this.roadX + this.roadWidth,0)
ctx.lineTo(this.roadX + this.roadWidth,this.canvas.height)
ctx.stroke()

ctx.strokeStyle = "#ffff00"
ctx.setLineDash([30,30])
ctx.lineDashOffset = -this.roadOffset

for (let i = 1; i < this.laneCount; i++) {

const x = this.roadX + this.laneWidth * i

ctx.beginPath()
ctx.moveTo(x,0)
ctx.lineTo(x,this.canvas.height)
ctx.stroke()

}

ctx.setLineDash([])

}

isImageReady(img) {

return img && img.complete && img.naturalWidth > 0

}

drawCar(img,x,y,width,height,color="#ff4444") {

const left = x - width/2
const top = y - height/2

if (this.isImageReady(img)) {

this.ctx.drawImage(img,left,top,width,height)

} else {

this.ctx.fillStyle = color
this.ctx.fillRect(left,top,width,height)

}

}

drawPlayer() {

const car = this.playerCar

this.drawCar(
this.images.player,
car.x,
car.y,
car.width,
car.height,
"#00ffff"
)

}

drawEnemies() {

this.enemyCars.forEach(enemy => {

this.drawCar(
enemy.image,
enemy.x,
enemy.y,
enemy.width,
enemy.height
)

})

}

render() {

this.ctx.fillStyle = "#0a0a0a"
this.ctx.fillRect(0,0,this.canvas.width,this.canvas.height)

this.drawRoad()
this.drawEnemies()
this.drawPlayer()

}

gameLoop(currentTime) {

if (!this.lastTime) this.lastTime = currentTime

const deltaTime = currentTime - this.lastTime
this.lastTime = currentTime

this.update(deltaTime)
this.render()

if (this.gameState === "playing") {

this.animationId =
requestAnimationFrame(t => this.gameLoop(t))

}

}

start() {

this.gameState = "playing"

this.lastTime = performance.now()

this.animationId =
requestAnimationFrame(t => this.gameLoop(t))

}

stop() {

if (this.animationId)
cancelAnimationFrame(this.animationId)

}

}

export default GameEngine
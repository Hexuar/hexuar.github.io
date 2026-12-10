package main
import "core:math"

Game :: struct {
	time : f32,
	ball : [2]f32
}

@export
init :: proc() -> ^Game {
	game := new(Game)
	return game
}

@export
run :: proc(deltaTime : f32, game : ^Game) {
	fill("teal")
	game.time += deltaTime;
	game.ball.x = 250 * math.cos(game.time) + 300
	game.ball.y = 250 * math.sin(game.time) + 300
	fill_circle(game.ball, 25, "white")
}
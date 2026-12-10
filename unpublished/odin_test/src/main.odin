package main
import "core:math"
import "core:fmt"

Game :: struct {
	time : f32,
	ball : vec2
}

@export
init :: proc() -> ^Game {
	game := new(Game)
	return game
}

@export
run :: proc(deltaTime : f32, game : ^Game) {
	canvasSize := get_canvas_size()
	center := canvasSize / 2

	fill("teal")
	game.time += deltaTime;
	game.ball.x = 250 * math.cos(game.time) + center.x
	game.ball.y = 250 * math.sin(game.time) + center.y

	fill_circle(game.ball, 25, "white")
	stroke_vector((center - game.ball) / 10, game.ball, "black")
}
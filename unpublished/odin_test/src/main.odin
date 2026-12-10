package main

Game :: struct {
	ball : [2]f32
}

@export
init :: proc() -> ^Game {
	game := new(Game)
	game.ball = {100, 100}
	return game
}

@export
run :: proc(deltaTime : f32, game : ^Game) {
	fill("teal")
	fill_circle(game.ball, 25, "white")
	game.ball.x += 100 * deltaTime
}
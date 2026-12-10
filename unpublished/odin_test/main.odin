package main

foreign import js "js_env"
@(default_calling_convention = "contextless")
foreign js {
	log_string :: proc(s : string) ---
	fill :: proc(style : string, layer : int = 0) ---
	fill_circle :: proc(position : [2]f32, radius : f32, style : string, layer : int = 0) ---
}

main :: proc() {}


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
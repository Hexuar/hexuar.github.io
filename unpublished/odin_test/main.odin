package main
import "core:fmt"

foreign import js "js_env"
@(default_calling_convention = "contextless")
foreign js {
	log_string :: proc(s : string) ---
	fill :: proc(style : string, layer : int = 0) ---
	fill_circle :: proc(position : [2]f32, radius : f32, style : string, layer : int = 0) ---
}

main :: proc() {
	log_string("Hello from Odin.")
}

ball : [2]f32 = {100, 100}

@export
run :: proc(deltaTime : f32) {
	fill("teal")
	fill_circle(ball, 25, "white")
	ball.x += 100 * deltaTime
}
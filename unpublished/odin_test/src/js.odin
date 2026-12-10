package main

vec2 :: [2]f32

foreign import js "js_env"
@(default_calling_convention = "contextless")
foreign js {
	log_string :: proc(s : string) ---
	get_canvas_width :: proc() -> f32 ---
	get_canvas_height :: proc() -> f32 ---

	// Draw functions
	clear :: proc(layer : int = 0) ---
	fill :: proc(style : string, layer : int = 0) ---
	stroke_line :: proc(A : vec2, B : vec2, style : string, lineWidth : f32, lineCap : string = "", layer : int = 0) ---
	stroke_arc :: proc(position : vec2, radius : f32, startAngle : f32, endAngle : f32, style : string, lineWidth : f32, lineCap : string = "", layer : int = 0) ---
	fill_arc :: proc(position : vec2, radius : f32, startAngle : f32, endAngle : f32, style : string, layer : int = 0) ---
	stroke_circle :: proc(position : vec2, radius : f32, style : string, lineWidth : f32, lineCap : string = "", layer : int = 0) ---
	fill_circle :: proc(position : vec2, radius : f32, style : string, layer : int = 0) ---
	stroke_triangle :: proc(A : vec2, B : vec2, C : vec2, style : string, lineWidth : f32, layer : int = 0) ---
	fill_triangle :: proc(A : vec2, B : vec2, C : vec2, style : string, layer : int = 0) ---
	stroke_rectangle :: proc(position : vec2, size : vec2, style : string, lineWidth : f32, lineCap : string = "", layer : int = 0) ---
	fill_rectangle :: proc(position : vec2, size : vec2, style : string, layer : int = 0) ---
	stroke_text :: proc(position : vec2, text : string, size : f32, style : string, lineWidth : f32, lineCap : string = "", font : string = "monospace", layer : int = 0) ---
	fill_text :: proc(position : vec2, text : string, size : f32, style : string, font : string = "monospace", layer : int = 0) ---
	stroke_vector :: proc(vector : vec2, position : vec2 = {0,0}, style : string, size : f32 = 2, layer : int = 0) ---
}

get_canvas_size :: proc() -> vec2 {
	return {get_canvas_width(), get_canvas_height()}
}
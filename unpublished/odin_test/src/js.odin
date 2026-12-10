package main

foreign import js "js_env"
@(default_calling_convention = "contextless")
foreign js {
	log_string :: proc(s : string) ---
	fill :: proc(style : string, layer : int = 0) ---
	fill_circle :: proc(position : [2]f32, radius : f32, style : string, layer : int = 0) ---
}
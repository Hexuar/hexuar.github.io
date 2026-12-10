const imports = {
    odin_env: {
        write() { },
        rand_bytes() { },
        sin: Math.sin,
        cos: Math.cos
    },

    js_env: {
        log_string(ptr, len) {
            console.log(GetString(ptr, len));
        },
        get_canvas_width() {
            return canvas.width;
        },
        get_canvas_height() {
            return canvas.height;
        },

        // Draw functions
        clear(layer) {
            Clear(layer);
        },
        fill(style, len, layer) {
            Fill(GetString(style, len), layer);
        },
        stroke_line(Ax, Ay, Bx, By, style, len, lineWidth, lineCap, len2, layer) {
            StrokeLine(Vec2(Ax, Ay), Vec2(Bx, By), GetString(style, len), lineWidth, GetString(lineCap, len2), layer);
        },
        stroke_arc(x, y, radius, startAngle, endAngle, style, len, lineWidth, lineCap, len2, layer = 0) {
            StrokeArc(Vec2(x, y), radius, startAngle, endAngle, GetString(style, len), lineWidth, GetString(lineCap, len2), layer);
        },
        fill_arc(x, y, radius, startAngle, endAngle, style, len, layer = 0) {
            FillArc(Vec2(x, y), radius, startAngle, endAngle, GetString(style, len), layer);
        },
        stroke_circle(x, y, radius, style, len, lineWidth, lineCap, len2, layer = 0) {
            StrokeCircle(Vec2(x, y), radius, GetString(style, len), lineWidth, GetString(lineCap, len2), layer)
        },
        fill_circle(x, y, radius, style, len, layer) {
            FillCircle(Vec2(x, y), radius, GetString(style, len), layer);
        },
        stroke_triangle(Ax, Ay, Bx, By, Cx, Cy, style, len, lineWidth, layer = 0) {
            StrokeTriangle(Vec2(Ax, Ay), Vec2(Bx, By), Vec2(Cx, Cy), GetString(style, len), lineWidth, layer);
        },
        fill_triangle(Ax, Ay, Bx, By, Cx, Cy, style, len, layer = 0) {
            FillTriangle(Vec2(Ax, Ay), Vec2(Bx, By), Vec2(Cx, Cy), GetString(style, len), layer);
        },
        stroke_rectangle(x, y, w, h, style, len, lineWidth, lineCap, len2, layer = 0) {
            StrokeRectangle(Vec2(x, y), Vec2(w, h), GetString(style, len), lineWidth, GetString(lineCap, len2), layer);
        },
        fill_rectangle(x, y, w, h, style, len, layer = 0) {
            FillRectangle(Vec2(x, y), Vec2(w, h), GetString(style, len), layer);
        },
        // Poly
        stroke_text(x, y, text, len, size, style, len2, lineWidth, lineCap, len3, font = "monospace", len4, layer = 0) {
            StrokeText(Vec2(x, y), GetString(text, len), size, GetString(style, len2), lineWidth, GetString(lineCap, len3), GetString(font, len4), layer);
        },
        fill_text(x, y, text, len, size, style, len2, font = "monospace", len3, layer = 0) {
            FillText(Vec2(x, y), GetString(text, len), size, GetString(style, len2), GetString(font, len3), layer);
        },
        stroke_vector(Vx, Vy, x = 0, y = 0, style, len, size = 2, layer = 0) {
            StrokeVector(Vec2(Vx, Vy), Vec2(x, y), GetString(style, len), size, layer)
        },
        // Pattern
    }
};


function GetString(ptr, len) {
    const bytes = new Uint8Array(memory.buffer, ptr, len);
    const text = new TextDecoder("utf-8").decode(bytes);
    return text;
}
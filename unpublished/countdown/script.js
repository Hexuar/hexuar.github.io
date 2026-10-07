function DrawClock(pos = Vec2(), nodes, radius, time) {
    FillCircle(pos, 10, "black");
    StrokeCircle(pos, radius, "black", 10);

    for(let i = 0; i < nodes; i++) {
        FillCircle(Vec2.add(pos, Vec2(radius, i/nodes * 2 * Math.PI - Math.PI/2, true)), 10, "black");
    }

    StrokeLine(pos, Vec2.add(pos, Vec2(radius, time/nodes * 2 * Math.PI - Math.PI/2, true)), "black")
}


let T = 0;
let t = 0;
function Update(deltaTime) {
    T += deltaTime;
    let x = T % 1
    t = Math.floor(T) - Math.exp(-20*x)*Math.cos(40*x)

    let size = Math.min(canvas.width, canvas.height)

    DrawClock(canvas.center, 12, size/3, t);

    if(keyboard.pressed(" ")) T -= 1;
}
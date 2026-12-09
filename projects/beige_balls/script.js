const G = 3000;
const BALL_SIZE = 15;
const ELASTICITY = 0.95;

const walls = [];
const balls = [];

SpawnBalls(500);
walls.push(new Wall(new Vec2(0, canvas.height), new Vec2(0, -1)));
walls.push(new Wall(new Vec2(0, 0), new Vec2(1, 0)));
walls.push(new Wall(new Vec2(canvas.width, 0), new Vec2(-1, 0)));


let t = 0;
function Update(deltaTime) {
    Fill("teal");

    if (mouse.pressed(0) || mouse.held(2))
        balls.push(new Ball(new Vec2(mouse.pos.x, mouse.pos.y), BALL_SIZE, "beige"));

    E_pot = 0;
    E_kin = 0;
    balls.forEach((ball) => {
        ball.Update(deltaTime);
        ball.Draw();

        E_pot += ball.potentialEnergy;
        E_kin += ball.kineticEnergy;
    });

    if (t > 0.5) {
        console.log("Energy:", {"Total": E_pot + E_kin, "Potential": E_pot, "Kinetic": E_kin})
        t = 0;
    }

    t += deltaTime;
}


function SpawnBalls(count) {
    for (let i = 0; i < count; i++) {
        let position = new Vec2(BALL_SIZE + Math.random() * (canvas.width - 2 * BALL_SIZE), BALL_SIZE + Math.random() * (canvas.height - 2 * BALL_SIZE));
        let ok = true;
        for (let j = 0; j < balls.length; j++) {
            if (Vec2.distance(balls[j].position, position) < 2 * BALL_SIZE) {
                ok = false;
                break;
            }
        }
        if (!ok) {
            i--;
            continue;
        }
        balls.push(new Ball(position, BALL_SIZE, "beige"));
    }
}
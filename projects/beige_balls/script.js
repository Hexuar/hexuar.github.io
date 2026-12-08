const G = 3000;
const BALL_SIZE = 15;
const ELASTICITY = 1.0;

const walls = [];
class Wall {
    constructor(position, normal) {
        this.position = position;
        this.normal = normal;

        walls.push(this);
    }
}


const balls = [];
class Ball {
    constructor(position, radius, color, velocity = new Vec2(0,0)) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = new Vec2();

        this.radius = radius;
        this.color = color;

        balls.push(this);
    }

    get potentialEnergy() {
        return G * (canvas.height - this.position.y - this.radius);
    }
    get kineticEnergy() {
        return 0.5 * this.velocity.lengthSquared;
    }

    Update(deltaTime) {
        let position = this.position.clone();
        let velocity = this.velocity.clone();
        let acceleration = this.acceleration.clone();

        // Velocity Verlet
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime));
        this.position.add(Vec2.mul(this.velocity, deltaTime));
        this.acceleration = Vec2(0, G);
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime));

        // Collision
        walls.forEach(wall => {
            let d = Vec2.sub(this.position, wall.position);
            if (Vec2.dot(d, wall.normal) <= this.radius) {
                this.position = position;
                this.velocity = velocity;
                this.acceleration = acceleration;
                this.velocity.sub(Vec2.mul(wall.normal, ELASTICITY * 2 * Vec2.dot(this.velocity, wall.normal)));
            }
        });

        balls.forEach(ball => {
            if (ball == this) return;
            let d = Vec2.sub(this.position, ball.position);

            if (d.lengthSquared < Math.sq(this.radius + ball.radius)) {
                this.position = position;
                this.velocity = velocity;
                this.acceleration = acceleration;

                let normal = Vec2.normalize(d);

                let a = Vec2.mul(normal, Vec2.dot(this.velocity, normal));
                let b = Vec2.mul(normal, Vec2.dot(ball.velocity, normal));

                this.velocity.sub(Vec2.mul(a, 1 + ELASTICITY));
                ball.velocity.sub(Vec2.mul(b, 1 + ELASTICITY));
            }
        })
    }

    Draw() {
        FillCircle(this.position, this.radius, this.color);
    }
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
        new Ball(position, BALL_SIZE, "beige");
    }
}
SpawnBalls(500);
new Wall(new Vec2(0, canvas.height), new Vec2(0, -1));
new Wall(new Vec2(0, 0), new Vec2(1, 0));
new Wall(new Vec2(canvas.width, 0), new Vec2(-1, 0));


t = 0;
function Update(deltaTime) {
    Fill("teal");

    if (mouse.pressed(0) || mouse.held(2))
        new Ball(new Vec2(mouse.pos.x, mouse.pos.y), BALL_SIZE, "beige");

    E_pot = 0;
    E_kin = 0;
    balls.forEach((ball) => {
        ball.Update(deltaTime);
        ball.Draw();

        E_pot += ball.potentialEnergy * 1e-6;
        E_kin += ball.kineticEnergy * 1e-6;
    });

    if (t > 0.5) {
        console.log("Energy:", {"Total": E_pot + E_kin, "Potential": E_pot, "Kinetic": E_kin})
        t = 0;
    }

    t += deltaTime;
}

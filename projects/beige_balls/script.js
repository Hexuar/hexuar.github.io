const G = 3000;
const BALL_SIZE = 15;
const ELASTICITY = 0.8;

const balls = []
class Ball {
    constructor(position, radius, color, velocity = new Vec2(0,0)) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = new Vec2();

        this.radius = radius;
        this.color = color;

        balls.push(this)
    }

    get potentialEnergy() {
        return G * (canvas.height - this.position.y - this.radius);
    }
    get kineticEnergy() {
        return 0.5 * this.velocity.lengthSquared;
    }

    Update(deltaTime) {
        let oldPosition = new Vec2(this.position.x, this.position.y);
        let oldVelocity = new Vec2(this.velocity.x, this.velocity.y);

        // Velocity Verlet
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime))
        this.position.add(Vec2.mul(this.velocity, deltaTime))
        this.acceleration = Vec2(0, G)
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime))

        // Collision
        if (this.position.y + this.radius >= canvas.height) {
            this.position.y -= 2 * (this.position.y + this.radius - canvas.height);
            this.velocity.y = -ELASTICITY * Math.sqrt(Math.pow(oldVelocity.y, 2) + 2 * G * Math.abs(this.position.y - oldPosition.y));
        }
        if(this.position.x + this.radius >= canvas.width) {
            this.velocity.x *= -ELASTICITY;
            this.position.x = canvas.width - this.radius;
        }
        if(this.position.x - this.radius <= 0) {
            this.velocity.x *= -ELASTICITY;
            this.position.x = this.radius;
        }

        // Ball collision
        balls.forEach((ball) => {
            if (ball == this) return;

            let d = Vec2.sub(ball.position, this.position);
            let distance = d.length;

            if (Math.pow(distance, 2) < Math.pow(ball.radius + this.radius, 2)) {
                let dn = Vec2.div(d, distance);

                let di = Vec2.mul(dn, (distance - ball.radius - this.radius));
                this.position.add(di);
                ball.position.sub(di);

                let a = Vec2.mul(dn, Vec2.dot(this.velocity, dn));
                let b = Vec2.mul(dn, Vec2.dot(ball.velocity, dn));

                this.velocity.sub(Vec2.mul(a, 1 + ELASTICITY));
                ball.velocity.sub(Vec2.mul(b, 1 + ELASTICITY));
            }
        });
    }

    Draw() {
        FillCircle(this.position, this.radius, this.color);
    }
}


function SpawnBalls(count) {
    for(var i = 0; i < count; i++) {
        new Ball(new Vec2(Math.random() * canvas.width, Math.random() * canvas.height), BALL_SIZE, "beige");
    }
}
SpawnBalls(500);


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
        console.log("Energy:", { "Total": Math.toPrecision(E_pot + E_kin, 2), "Potential": Math.toPrecision(E_pot, 2), "Kinetic": Math.toPrecision(E_kin, 2) })
        t = 0;
    }

    t += deltaTime;
}

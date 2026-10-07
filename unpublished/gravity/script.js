let G = 1;
let particles = [];
class Particle {
    constructor(position = Vec2(), velocity = Vec2(), radius, mass, color) {
        this.position = position;
        this.velocity = velocity;
        this.radius = radius;
        this.mass = mass;
        this.color = color;

        particles.push(this);
    }
    Update() {
        let acceleration = Vec2();

        particles.forEach(particle => {
            if(particle === this) return;

            let force = 0;

            if(Vec2.distance(this.position, particle.position) < this.radius + particle.radius) {
                return;
            }
            force = G * (this.mass * particle.mass) / Vec2.sub(this.position, particle.position).lengthSquared;

            acceleration.add(Vec2.sub(particle.position, this.position).normalize().mul(force / this.mass));
        });

        this.position.add(this.velocity);
        this.velocity.add(acceleration);
    }
    Draw() {
        FillCircle(this.position, this.radius, this.color);
    }
}


for(let i = 0 ; i < 200; i++) {
    let pos = Vec2(Math.random() * canvas.width, Math.random() * canvas.height);
    new Particle(pos, Vec2(), 10, 1, "red");
}

function Update() {
    particles.forEach(particle => {
        particle.Update();
        particle.Draw();
    });

}
class Ball {
    constructor(position, radius, color, velocity = new Vec2(0,0)) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = new Vec2();

        this.radius = radius;
        this.color = color;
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

        // Time Integration
        this.TimeStep(deltaTime);

        // Collision
        walls.forEach(wall => {
            if (!this.IsCollidingWall(wall)) return;

            let collisionTime = this.WallCollisionTime(wall, position, velocity, acceleration);
            this.WallCollide(deltaTime, collisionTime, wall, position, velocity, acceleration);
        });

        balls.forEach(ball => {
            if (ball == this) return;
            if (!this.IsCollidingBall(ball)) return;
            this.BallCollide(ball, position, velocity, acceleration);
        })
    }

    Draw() {
        FillCircle(this.position, this.radius, this.color);
    }


    // Velocity Verlet
    TimeStep(deltaTime) {
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime));
        this.position.add(Vec2.mul(this.velocity, deltaTime));
        this.acceleration = Vec2(0, G);
        this.velocity.add(Vec2.mul(this.acceleration, 0.5 * deltaTime));
    }

    // Time until collision with wall
    WallCollisionTime(wall, position, velocity, acceleration) {
        let r = Vec2.mul(wall.normal, this.radius)
        let b = Vec2.dot(velocity, wall.normal) / Vec2.dot(acceleration, wall.normal);
        let dt = -b + Math.sqrt(Math.pow(b, 2) - 2 * Vec2.dot(Vec2.sub(Vec2.sub(position, wall.position), r), wall.normal) / Vec2.dot(acceleration, wall.normal));
        if (Vec2.dot(acceleration, wall.normal) == 0) {
            dt = -Vec2.dot(Vec2.sub(Vec2.sub(position, wall.position), r), wall.normal) / Vec2.dot(velocity, wall.normal);
        }
        if (isNaN(dt) || dt < 0) dt = 0;

        return dt;
    }

    IsCollidingWall(wall) {
        return Vec2.dot(Vec2.sub(this.position, wall.position), wall.normal) < this.radius
    }
    IsCollidingBall(ball) {
        return Vec2.sub(this.position, ball.position).lengthSquared < Math.sq(this.radius + ball.radius)
    }

    WallCollide(deltaTime, collisionTime, wall, position, velocity, acceleration) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = acceleration;

        if(collisionTime != 0) this.TimeStep(collisionTime);
        this.velocity.sub(Vec2.mul(wall.normal, ELASTICITY * 2 * Vec2.dot(this.velocity, wall.normal)));
        if(collisionTime != 0) this.TimeStep(deltaTime - collisionTime);
    }
    BallCollide(ball, position, velocity, acceleration) {
        this.position = position;
        this.velocity = velocity;
        this.acceleration = acceleration;

        let normal = Vec2.normalize(Vec2.sub(this.position, ball.position));

        let a = Vec2.mul(normal, Vec2.dot(this.velocity, normal));
        let b = Vec2.mul(normal, Vec2.dot(ball.velocity, normal));

        this.velocity.sub(Vec2.mul(a, 1 + ELASTICITY));
        ball.velocity.sub(Vec2.mul(b, 1 + ELASTICITY));
    }
}
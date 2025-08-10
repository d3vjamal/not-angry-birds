import { PHYSICS } from './constants';

export class GameObject {
    constructor(x, y, width, height, color, type = 'static') {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.color = color;
        this.type = type;
        this.vx = 0;
        this.vy = 0;
        this.destroyed = false;
        this.health = this.getInitialHealth(type);
        this.maxHealth = this.health;
    }

    getInitialHealth(type) {
        switch (type) {
            case 'pig': return 2;
            case 'boss_pig': return 8;
            case 'tnt': return 1;
            case 'dynamic': return 1;
            default: return 1;
        }
    }

    update(canvasHeight) {
        if (this.type === 'dynamic' || this.type === 'bird') {
            // Apply gravity
            this.vy += PHYSICS.gravity;

            // Update position
            this.x += this.vx;
            this.y += this.vy;

            // Apply air resistance
            this.vx *= PHYSICS.friction;
            this.vy *= PHYSICS.friction;

            // Ground collision
            if (this.y + this.height > canvasHeight - 50) {
                this.y = canvasHeight - 50 - this.height;

                // More realistic bounce physics
                const speed = Math.sqrt(this.vx * this.vx + this.vy * this.vy);

                if (speed > 0.5) {
                    this.vy *= -PHYSICS.groundBounceDamping;
                    this.vx *= PHYSICS.groundFriction;
                } else {
                    // Stop if moving too slow
                    this.vy = 0;
                    this.vx *= PHYSICS.groundFriction;
                    if (Math.abs(this.vx) < 0.1) this.vx = 0;
                }
            }

            // Screen boundaries - prevent objects from going too far off screen
            const margin = this.width * 2;
            if (this.x < -margin) this.destroyed = true;
            if (this.x > window.innerWidth + margin) this.destroyed = true;
        }
    }

    draw(ctx) {
        if (this.destroyed) return;

        if (this.type === 'pig' || this.type === 'boss_pig') {
            this.drawPig(ctx);
        } else if (this.type === 'bird') {
            this.drawBird(ctx);
        } else if (this.type === 'tnt') {
            this.drawTNT(ctx);
        } else {
            this.drawBlock(ctx);
        }
    }

    drawPig(ctx) {
        // Draw pig body
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, 0, Math.PI * 2);
        ctx.fill();

        // Health bar
        if (this.health < this.maxHealth) {
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(this.x, this.y - 10, this.width * (this.health / this.maxHealth), 3);
        }

        // Pig features
        this.drawPigFeatures(ctx);
    }

    drawPigFeatures(ctx) {
        // Snout
        ctx.fillStyle = this.type === 'boss_pig' ? '#90EE90' : '#7dd87d';
        ctx.beginPath();
        ctx.ellipse(this.x + this.width / 2, this.y + this.height / 2 + 5, this.width / 4, this.width / 6, 0, 0, Math.PI * 2);
        ctx.fill();

        // Nostrils
        const nostrilSize = this.type === 'boss_pig' ? 2 : 1.5;
        this.drawNostrils(ctx, nostrilSize);

        // Eyes
        const eyeRadius = this.type === 'boss_pig' ? 6 : 5;
        this.drawEyes(ctx, eyeRadius);

        // Eyebrows
        this.drawEyebrows(ctx);

        // Crown for boss pig
        if (this.type === 'boss_pig') {
            this.drawCrown(ctx);
        }
    }

    drawNostrils(ctx, size) {
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2 - 3, this.y + this.height / 2 + 5, size, 0, Math.PI * 2);
        ctx.arc(this.x + this.width / 2 + 3, this.y + this.height / 2 + 5, size, 0, Math.PI * 2);
        ctx.fill();
    }

    drawEyes(ctx, radius) {
        // White of eyes
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 3, this.y + this.height / 3, radius, 0, Math.PI * 2);
        ctx.arc(this.x + 2 * this.width / 3, this.y + this.height / 3, radius, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        const pupilSize = this.type === 'boss_pig' ? 3 : 2;
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 3, this.y + this.height / 3, pupilSize, 0, Math.PI * 2);
        ctx.arc(this.x + 2 * this.width / 3, this.y + this.height / 3, pupilSize, 0, Math.PI * 2);
        ctx.fill();
    }

    drawEyebrows(ctx) {
        ctx.strokeStyle = 'black';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x + this.width / 3 - 4, this.y + this.height / 3 - 8);
        ctx.lineTo(this.x + this.width / 3 + 4, this.y + this.height / 3 - 4);
        ctx.moveTo(this.x + 2 * this.width / 3 - 4, this.y + this.height / 3 - 4);
        ctx.lineTo(this.x + 2 * this.width / 3 + 4, this.y + this.height / 3 - 8);
        ctx.stroke();
    }

    drawCrown(ctx) {
        ctx.fillStyle = '#fbbf24';
        ctx.fillRect(this.x + this.width / 4, this.y - 8, this.width / 2, 12);
        // Crown jewels
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 3, this.y - 2, 2, 0, Math.PI * 2);
        ctx.arc(this.x + this.width / 2, this.y - 4, 3, 0, Math.PI * 2);
        ctx.arc(this.x + 2 * this.width / 3, this.y - 2, 2, 0, Math.PI * 2);
        ctx.fill();
    }

    drawBird(ctx) {
        // Body
        ctx.fillStyle = '#dc2626';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y + this.height / 2, this.width / 2, 0, Math.PI * 2);
        ctx.fill();

        // Belly
        ctx.fillStyle = '#f87171';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2, this.y + this.height / 2 + 3, this.width / 3, 0, Math.PI * 2);
        ctx.fill();

        this.drawBirdFeatures(ctx);
    }

    drawBirdFeatures(ctx) {
        // Beak
        ctx.fillStyle = '#fb923c';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width, this.y + this.height / 2);
        ctx.lineTo(this.x + this.width + 12, this.y + this.height / 2 - 4);
        ctx.lineTo(this.x + this.width + 12, this.y + this.height / 2 + 4);
        ctx.closePath();
        ctx.fill();

        // Beak outline
        ctx.strokeStyle = '#ea580c';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Eyes and other features
        this.drawBirdEyesAndFeatures(ctx);
    }

    drawBirdEyesAndFeatures(ctx) {
        // Eyes
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2 - 3, this.y + this.height / 2 - 3, 4, 0, Math.PI * 2);
        ctx.arc(this.x + this.width / 2 + 3, this.y + this.height / 2 - 3, 4, 0, Math.PI * 2);
        ctx.fill();

        // Pupils
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(this.x + this.width / 2 - 1, this.y + this.height / 2 - 1, 2, 0, Math.PI * 2);
        ctx.arc(this.x + this.width / 2 + 1, this.y + this.height / 2 - 1, 2, 0, Math.PI * 2);
        ctx.fill();

        // Feathers
        this.drawBirdFeathers(ctx);
    }

    drawBirdFeathers(ctx) {
        // Top feather
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(this.x + this.width / 2 - 2, this.y);
        ctx.lineTo(this.x + this.width / 2, this.y - 8);
        ctx.lineTo(this.x + this.width / 2 + 2, this.y);
        ctx.closePath();
        ctx.fill();

        // Tail feathers
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(this.x - 2, this.y + this.height / 2 - 5);
        ctx.lineTo(this.x - 8, this.y + this.height / 2 - 8);
        ctx.lineTo(this.x - 8, this.y + this.height / 2);
        ctx.lineTo(this.x - 8, this.y + this.height / 2 + 8);
        ctx.lineTo(this.x - 2, this.y + this.height / 2 + 5);
        ctx.closePath();
        ctx.fill();
    }

    drawTNT(ctx) {
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(this.x, this.y, this.width, this.height);

        ctx.fillStyle = 'white';
        ctx.font = '10px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('TNT', this.x + this.width / 2, this.y + this.height / 2 + 3);
    }

    drawBlock(ctx) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = 'rgba(0,0,0,0.3)';
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }

    takeDamage(damage = 1, onScore) {
        if (this.destroyed) return; // Don't damage already destroyed objects

        this.health = Math.max(0, this.health - damage);
        if (this.health <= 0) {
            // Ensure clean destruction
            this.vx = 0;
            this.vy = 0;
            this.destroyed = true;

            // Only call onScore if it's provided
            if (typeof onScore === 'function') {
                if (this.type === 'pig') {
                    onScore(5000);
                } else if (this.type === 'boss_pig') {
                    onScore(20000);
                } else if (this.type === 'tnt') {
                    onScore(1000);
                } else {
                    onScore(100);
                }
            }
        }
    }
}

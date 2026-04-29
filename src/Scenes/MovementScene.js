class MovementScene extends Phaser.Scene {
    constructor() {
        super("movementScene");
    }

    preload() {
        this.load.setPath("./assets/");
        this.load.image("player", "monkey.png");
        this.load.image("bullet", "tile_0014.png");
    }

    create() {
        this.player = this.add.sprite(400, 550, "player");
        this.player.setScale(0.3);

        this.bullet = this.add.sprite(400, 550, "bullet");
        this.bullet.setScale(2);
        this.bullet.visible = false;
        this.bulletActive = false;

        this.keyA = this.input.keyboard.addKey("A");
        this.keyD = this.input.keyboard.addKey("D");
        this.keySpace = this.input.keyboard.addKey(
            Phaser.Input.Keyboard.KeyCodes.SPACE
        );
    }

    update(time, delta) {
        let speed = 300;
        let dt = delta / 1000;

        if (this.keyA.isDown) {
            this.player.x -= speed * dt;
        }
        if (this.keyD.isDown) {
            this.player.x += speed * dt;
        }

        this.player.x = Phaser.Math.Clamp(this.player.x, 25, 775);

        if (Phaser.Input.Keyboard.JustDown(this.keySpace) && !this.bulletActive) {
            this.bulletActive = true;
            this.bullet.visible = true;
            this.bullet.x = this.player.x;
            this.bullet.y = this.player.y;
        }

        if (this.bulletActive) {
            this.bullet.y -= 400 * dt;

            if (this.bullet.y < 0) {
                this.bulletActive = false;
                this.bullet.visible = false;
            }
        }
    }
}

window.MovementScene = MovementScene;
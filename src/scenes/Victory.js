export class Victory extends Phaser.Scene {
    constructor() {
        super('Victory');
    }

    create(data) {
        // Configurar fons verd per indicar victòria
        this.cameras.main.setBackgroundColor(0x00ff00);

        // Afegir fons amb transparència
        this.add.image(512, 384, 'background').setAlpha(0.3);

        // Títol de victòria
        this.add.text(512, 250, 'VICTÒRIA!', {
            fontFamily: 'Arial Black', 
            fontSize: 72, 
            color: '#ffffff',
            stroke: '#000000', 
            strokeThickness: 8,
            align: 'center'
        }).setOrigin(0.5);

        // Mostrar puntuació final
        const finalScore = data.score || 0;
        this.add.text(512, 350, `Puntuació Final: ${finalScore}`, {
            fontFamily: 'Arial', 
            fontSize: 36, 
            color: '#ffff00',
            stroke: '#000000', 
            strokeThickness: 4,
            align: 'center'
        }).setOrigin(0.5);

        // Missatge de felicitació
        this.add.text(512, 420, 'Has trencat tots els blocs!', {
            fontFamily: 'Arial', 
            fontSize: 24, 
            color: '#ffffff',
            stroke: '#000000', 
            strokeThickness: 2,
            align: 'center'
        }).setOrigin(0.5);

        // Instruccions per continuar
        this.add.text(512, 500, 'Clica per jugar de nou', {
            fontFamily: 'Arial', 
            fontSize: 20, 
            color: '#cccccc',
            stroke: '#000000', 
            strokeThickness: 2,
            align: 'center'
        }).setOrigin(0.5);

        // Efecte de partícules de celebració
        this.createCelebrationParticles();

        // Configurar input per reiniciar el joc
        this.input.on('pointerdown', () => {
            this.scene.start('Game');
        });

        // També permetre reiniciar amb tecla espai
        this.input.keyboard.on('keydown-SPACE', () => {
            this.scene.start('Game');
        });
    }

    createCelebrationParticles() {
        // Crear partícules de celebració
        const particles = this.add.particles(0, 0, 'assets', {
            frame: 'ball1',
            scale: { start: 0.3, end: 0 },
            alpha: { start: 1, end: 0 },
            speed: { min: 100, max: 200 },
            lifespan: 2000,
            quantity: 3,
            blendMode: 'ADD',
            tint: [0xffff00, 0xff00ff, 0x00ffff, 0xff4444, 0x44ff44]
        });

        // Emetre partícules des de diferents posicions
        this.time.addEvent({
            delay: 200,
            callback: () => {
                particles.emitParticleAt(
                    Phaser.Math.Between(100, 924),
                    Phaser.Math.Between(100, 300)
                );
            },
            loop: true
        });
    }
}

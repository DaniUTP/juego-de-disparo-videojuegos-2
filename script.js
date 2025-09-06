        let juego;
        let fondoJuego;
        let personaje;
        let teclaDerecha;
        let teclaIzquierda;
        let enemigos;
        let balas;
        let tiempoBala = 0;
        let botonDisparo;

        let estadoPrincipal = {
            preload: function () {
                juego.load.image('fondo', 'img/bg.png');
                juego.load.spritesheet('enemigo', 'img/enemigo1.png', 48, 48);
                juego.load.image('laser', 'img/laser2.png');
                juego.load.spritesheet('animacion', 'img/spritesheet1.png', 256, 256);
            },
            create: function () {
                fondoJuego = juego.add.tileSprite(0, 0, 370, 900, 'fondo');
                personaje = juego.add.sprite(80, 500, 'animacion');
                personaje.animations.add('movimiento', [0, 1, 2, 3, 4], 10, true);
                botonDisparo = juego.input.keyboard.addKey(Phaser.Keyboard.SPACEBAR);

                enemigos = juego.add.group();
                enemigos.enableBody = true;
                enemigos.physicsBodyType = Phaser.Physics.ARCADE;

                balas = juego.add.group();
                balas.enableBody = true;
                balas.physicsBodyType = Phaser.Physics.ARCADE;
                balas.createMultiple(20, 'laser');
                balas.setAll('anchor.x', -3.2);
                balas.setAll('anchor.y', -2.5);
                balas.setAll('outOfBoundsKill', true);
                balas.setAll('checkWorldBounds', true);

                for (let y = 0; y < 3; y++) {
                    for (let x = 0; x < 3; x++) {
                        let enemig = enemigos.create(x * 50, y * 50, 'enemigo');
                        enemig.anchor.setTo(0.5);
                    }
                }
                enemigos.x = 100;
                enemigos.y = 390;
                juego.add.tween(enemigos).to(
                    { x: 200 },
                    1000, Phaser.Easing.Linear.None, true, 0, 1000, true
                );
                teclaDerecha = juego.input.keyboard.addKey(Phaser.Keyboard.RIGHT);
                teclaIzquierda = juego.input.keyboard.addKey(Phaser.Keyboard.LEFT);
            },
            update: function () {
                fondoJuego.tilePosition.x = -1;

                if (teclaDerecha.isDown) {
                    personaje.x++;
                    personaje.animations.play('movimiento');
                } else if (teclaIzquierda.isDown) {
                    personaje.x--;
                    personaje.animations.play('movimiento');
                }

                let bala;
                if (botonDisparo.isDown) {
                    if (juego.time.now > tiempoBala) {
                        bala = balas.getFirstExists(false);
                        if (bala) {
                            bala.reset(personaje.x, personaje.y);
                            bala.body.velocity.y = -300;
                            tiempoBala = juego.time.now + 100;
                        }
                    }
                }
                juego.physics.arcade.overlap(balas, enemigos, colision, null, this);
            }
        };

        function colision(bala, enemigo) {
            bala.kill();
            enemigo.kill();
        }

        // Función para iniciar el juego
        function iniciarJuego() {
            // Ocultar la pantalla de inicio
            document.getElementById('start-screen').classList.add('hidden');
            
            // Crear instancia del juego
            juego = new Phaser.Game(370, 800, Phaser.CANVAS, 'bloque_juego');
            
            // Añadir estado principal e iniciarlo
            juego.state.add('principal', estadoPrincipal);
            juego.state.start('principal');
        }

        // Agregar event listener al botón cuando el DOM esté cargado
        document.addEventListener('DOMContentLoaded', function() {
            document.getElementById('start-button').addEventListener('click', iniciarJuego);
        });
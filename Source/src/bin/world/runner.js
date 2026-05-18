import * as THREE from 'three';
import Player from "./runner/player";
import Obstacles from "./runner/obstacles";

export default class RunnerGame {
    constructor(props) {
        this.loader = props.loader;
        this.time = props.time;
        this.camera = props.camera;
        this.manager = props.manager;
        this.input = props.input;
        this.lanes = [-2.25, 0, 2.25];

        this.container = new THREE.Object3D();
        this.container.name = 'runner_game';

        this.initPlayer();
        this.initObstacles();
        this.initCollisions();

        this.manager.on('gallery', visible => {
            this.container.visible = !visible;
        });
    }

    initPlayer() {
        this.player = new Player({
            loader: this.loader,
            input: this.input,
            manager: this.manager,
            lanes: this.lanes
        });
        this.container.add(this.player.container);
    }

    initObstacles() {
        this.obstacles = new Obstacles({
            loader: this.loader,
            manager: this.manager,
            lanes: this.lanes
        });
        this.container.add(this.obstacles.container);
    }

    initCollisions() {
        this.time.on('tick', time => {
            const delta = Math.min(time.delta / 1000, 0.06);

            this.player.update(delta);
            this.obstacles.update(delta);

            if (!this.manager.isRunning()) return;

            for (const obstacle of this.obstacles.items) {
                if (!obstacle.hit && obstacle.collider.intersectsBox(this.player.collider)) {
                    obstacle.hit = true;
                    this.manager.hit();
                    return;
                }
            }

            for (const coin of this.obstacles.coins) {
                if (!coin.collected && coin.collider.intersectsBox(this.player.collider)) {
                    const position = coin.container.position.clone();
                    coin.collect();
                    this.manager.collectCoin(position, coin.type);
                }
            }
        })
    }

    applyTextureFromDemo(targetName, texture) {
        if (targetName === 'Player GLB') {
            this.player.applyTexture(texture);
        }

        this.obstacles.applyTextureFromDemo(targetName, texture);
    }
}

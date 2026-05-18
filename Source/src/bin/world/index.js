import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader';
import Floor from "./floor";
import Lights from "./misc/lights";
import RunnerGame from "./runner";
import RunnerGameManager from "./runner/manager";
import InputManager from "../input-manager";
import DemoGallery from "./demo-gallery";
import ParticleSystem from "./particles";

export default class World {
    constructor(options) {
        this.config = options.config;
        this.time = options.time;
        this.renderer = options.renderer;
        this.camera = options.camera;
        this.debug = options.debug;

        this.container = new THREE.Object3D();
        this.container.name = 'world';

        this.loader = new GLTFLoader()
        this.textureLoader = new THREE.TextureLoader();
        this.loader.setPath('src/models/');

        this.setInput();
        this.setManager();
        this.setLights();
        this.setGrid();
        this.setFloor();
        this.setRunnerGame();
        this.setParticles();
        this.setDemoGallery();
        this.setTextureUpload();

        this.time.on('tick', data => this.update(data));
    }

    getState() {
        return {
            config: this.config,
            camera: this.camera,
            renderer: this.renderer,
            time: this.time,
            debug: this.debug,
            loader: this.loader,
            input: this.input,
            manager: this.manager,
            textureLoader: this.textureLoader
        }
    }

    setInput() {
        this.input = new InputManager();
    }

    setManager() {
        this.manager = new RunnerGameManager({
            time: this.time,
            camera: this.camera,
            input: this.input
        });
    }

    setLights() {
        if (!this.config.lights) return;

        this.lights = new Lights({debug: this.debug});
        this.container.add(this.lights.container);
    }

    setGrid() {
        if (!this.config.grid) return;

        this.container.add(new THREE.GridHelper(20, 20, 0x575757, 0x828282));
    }

    setFloor() {
        this.floor = new Floor(this.getState());
        this.container.add(this.floor.container);
    }

    setRunnerGame() {
        this.runnerGame = new RunnerGame(this.getState());
        this.container.add(this.runnerGame.container);
    }

    setDemoGallery() {
        this.demoGallery = new DemoGallery(this.getState());
        this.container.add(this.demoGallery.container);
        this.manager.on('gallery', visible => this.demoGallery.show(visible));
    }

    setParticles() {
        this.particles = new ParticleSystem(this.getState());
        this.container.add(this.particles.container);
    }

    setTextureUpload() {
        this.manager.on('texture-file', file => {
            const url = URL.createObjectURL(file);
            this.textureLoader.load(url, texture => {
                texture.wrapS = THREE.RepeatWrapping;
                texture.wrapT = THREE.RepeatWrapping;
                texture.repeat.set(1, 1);
                texture.encoding = THREE.sRGBEncoding;
                this.demoGallery.applyTexture(texture);
                this.runnerGame.applyTextureFromDemo(this.demoGallery.getSelectedItemName(), texture);
                URL.revokeObjectURL(url);
            });
        });
    }

    update(data) {
        const delta = Math.min(data.delta / 1000, 0.06);
        const playerX = this.runnerGame && this.runnerGame.player ? this.runnerGame.player.position.x : 0;

        if (this.floor) this.floor.update(delta, this.manager.speed);
        if (this.lights) this.lights.update(data);
        if (this.demoGallery) this.demoGallery.update(delta);
        this.camera.update(delta, playerX, this.manager.state, data.elapsed);
    }
}

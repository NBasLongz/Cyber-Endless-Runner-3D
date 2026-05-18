import * as THREE from 'three';
import * as dat from 'dat.gui'
import {EffectComposer} from "three/examples/jsm/postprocessing/EffectComposer";
import {RenderPass} from "three/examples/jsm/postprocessing/RenderPass";
import {UnrealBloomPass} from "three/examples/jsm/postprocessing/UnrealBloomPass";
import Camera from "./world/misc/camera";
import World from "./world";
import Time from "./utils/time";
import Resizer from "./utils/resizer";
import TWEEN from "@tweenjs/tween.js";

export default class App {
    constructor(options) {
        this.canvas = options.canvas;
        this.background = new THREE.Color(0x102448);

        this.time = new Time();
        this.resizer = new Resizer();

        this.setConfig();
        this.setDebug();
        this.setRenderer();
        this.setCamera();
        this.setWorld();
        this.setComposer();

        this.animate = this.animate.bind(this);
        this.animate();
    }

    getState() {
        return {
            config: this.config,
            camera: this.camera,
            renderer: this.renderer,
            time: this.time,
            debug: this.debug
        }
    }

    animate() {
        requestAnimationFrame(this.animate);
        if (this.composer && this.config.bloom) {
            this.composer.render();
        } else {
            this.renderer.render(this.scene, this.camera.instance);
        }
        TWEEN.update();
    }

    setConfig() {
        this.config = {};
        this.config.debug = window.location.hash.includes('debug');
        this.config.lights = true;
        this.config.grid = false;
        this.config.bloom = true;
        this.config.pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    }

    setDebug() {
        if (!this.config.debug) return;

        this.debug = new dat.GUI({width: 420});
        this.debug.close();
    }

    setRenderer() {
        this.scene = new THREE.Scene();
        this.scene.background = new THREE.Color(0x256d91);
        this.scene.fog = new THREE.FogExp2(0x256d91, 0.0065);
        this.renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance'
        });

        this.renderer.setClearColor(this.background, 1);
        this.renderer.setPixelRatio(this.config.pixelRatio);
        this.renderer.setSize(window.innerWidth, window.innerHeight);
        this.renderer.outputEncoding = THREE.sRGBEncoding;
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 0.76;
        this.renderer.shadowMap.enabled = true;
        this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

        this.canvas.append(this.renderer.domElement);

        this.resizer.on('resize', () => {
            this.renderer.setPixelRatio(this.config.pixelRatio);
            this.renderer.setSize(window.innerWidth, window.innerHeight);
            if (this.composer) {
                this.composer.setSize(window.innerWidth, window.innerHeight);
            }
        })

        if (this.debug) {
            const folder = this.debug.addFolder('Renderer');
            folder.add(this.renderer.shadowMap, 'enabled').name('Shadow mapping');
            folder.add(this.renderer, 'toneMappingExposure', 0.5, 2, 0.01).name('Exposure');
        }
    }

    setCamera() {
        this.camera = new Camera({
            renderer: this.renderer,
            resizer: this.resizer,
            debug: this.debug
        });

        this.scene.add(this.camera.container);
    }

    setWorld() {
        this.world = new World(this.getState());

        this.scene.add(this.world.container);
    }

    setComposer() {
        if (!this.config.bloom) return;

        this.composer = new EffectComposer(this.renderer);
        this.composer.setPixelRatio(this.config.pixelRatio);
        this.composer.setSize(window.innerWidth, window.innerHeight);

        this.renderPass = new RenderPass(this.scene, this.camera.instance);
        this.bloomPass = new UnrealBloomPass(
            new THREE.Vector2(window.innerWidth, window.innerHeight),
            0.16,
            0.28,
            0.74
        );

        this.composer.addPass(this.renderPass);
        this.composer.addPass(this.bloomPass);

        if (this.debug) {
            const folder = this.debug.addFolder('Post Processing');
            folder.add(this.config, 'bloom').name('Bloom enabled');
            folder.add(this.bloomPass, 'strength', 0, 2, 0.01).name('Bloom strength');
            folder.add(this.bloomPass, 'radius', 0, 1, 0.01).name('Bloom radius');
            folder.add(this.bloomPass, 'threshold', 0, 1, 0.01).name('Bloom threshold');
        }
    }

    destroy() {
        this.renderer.dispose();
        if (this.debug) this.debug.destroy();
        if (this.camera.orbitControls) this.camera.orbitControls.dispose();
        if (this.world && this.world.input) this.world.input.destroy();

        this.time.off('tick');
        this.resizer.off('resize');
    }
}

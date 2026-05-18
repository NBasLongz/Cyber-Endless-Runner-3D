import * as THREE from 'three';

export default class Lights {
    constructor(options) {
        this.debug = options && options.debug;
        this.container = new THREE.Object3D();
        this.container.name = 'lights';

        this.createLights();
        this.setDebug();
    }

    createLights() {
        this.ambient = new THREE.AmbientLight(0xbde9ff, 0.5);

        this.directional = new THREE.DirectionalLight(0xfff1c2, 1.22);
        this.directional.position.set(-5, 12, 9);
        this.directional.castShadow = true;
        this.directional.shadow.mapSize.set(2048, 2048);
        this.directional.shadow.camera.near = 1;
        this.directional.shadow.camera.far = 42;
        this.directional.shadow.camera.left = -18;
        this.directional.shadow.camera.right = 18;
        this.directional.shadow.camera.top = 18;
        this.directional.shadow.camera.bottom = -18;
        this.directional.shadow.bias = -0.0002;

        this.pointCyan = new THREE.PointLight(0x22d3ee, 1.28, 19, 1.8);
        this.pointCyan.position.set(-3.8, 2.4, -6);

        this.pointPink = new THREE.PointLight(0xfb7185, 1.05, 19, 1.8);
        this.pointPink.position.set(3.8, 2.2, -14);

        this.sunFill = new THREE.PointLight(0xfbbf24, 0.38, 34, 2.2);
        this.sunFill.position.set(0, 5.2, -26);

        this.container.add(this.ambient);
        this.container.add(this.directional);
        this.container.add(this.pointCyan);
        this.container.add(this.pointPink);
        this.container.add(this.sunFill);
    }

    update(time) {
        const pulse = 0.75 + Math.sin(time.elapsed * 3.2) * 0.25;
        this.pointCyan.intensity = 1.35 + pulse * 0.45;
        this.pointPink.intensity = 1.15 + (1 - pulse) * 0.35;
    }

    setDebug() {
        if (!this.debug) return;

        const folder = this.debug.addFolder('Lighting');
        folder.add(this.ambient, 'visible').name('Ambient on');
        folder.add(this.ambient, 'intensity', 0, 2, 0.01).name('Ambient intensity');
        folder.add(this.directional, 'visible').name('Directional on');
        folder.add(this.directional, 'intensity', 0, 3, 0.01).name('Sun intensity');
        folder.add(this.pointCyan, 'visible').name('Point cyan on');
        folder.add(this.pointCyan, 'intensity', 0, 4, 0.01).name('Point cyan intensity');
        folder.add(this.pointPink, 'visible').name('Point pink on');
        folder.add(this.pointPink, 'intensity', 0, 4, 0.01).name('Point pink intensity');
        folder.add(this.sunFill, 'visible').name('Warm fill on');
        folder.add(this.sunFill, 'intensity', 0, 3, 0.01).name('Warm fill intensity');
    }
}

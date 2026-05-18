import * as THREE from 'three';

export default class DemoGallery {
    constructor(props) {
        this.loader = props.loader;
        this.input = props.input;
        this.debug = props.debug;
        this.renderer = props.renderer;
        this.camera = props.camera;
        this.visible = false;
        this.items = [];
        this.selectedIndex = 0;
        this.raycaster = new THREE.Raycaster();
        this.pointer = new THREE.Vector2();
        this.dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.14);
        this.dragPoint = new THREE.Vector3();
        this.dragOffset = new THREE.Vector3();
        this.dragStartPointer = new THREE.Vector2();
        this.dragStartPosition = new THREE.Vector3();
        this.dragging = false;
        this.dragMoved = false;
        this.transformParams = {
            positionX: 0,
            positionY: 0,
            positionZ: -8,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1
        };
        this.transformControllers = [];

        this.container = new THREE.Object3D();
        this.container.name = 'demo_gallery';
        this.container.visible = false;

        this.createPlatform();
        this.createObjects();
        this.bindInput();
        this.bindMouse();
        this.setDebug();
    }

    createPlatform() {
        const platform = new THREE.Mesh(
            new THREE.BoxBufferGeometry(13.6, 0.18, 4.4),
            new THREE.MeshStandardMaterial({
                color: 0x0f172a,
                roughness: 0.55,
                metalness: 0.45
            })
        );
        platform.position.set(0, 0.02, -8);
        platform.receiveShadow = true;
        this.container.add(platform);

        this.selector = new THREE.Mesh(
            new THREE.TorusBufferGeometry(0.72, 0.035, 10, 42),
            new THREE.MeshStandardMaterial({
                color: 0xfacc15,
                emissive: 0xfacc15,
                emissiveIntensity: 1.1
            })
        );
        this.selector.rotation.x = Math.PI / 2;
        this.selector.position.y = 0.18;
        this.container.add(this.selector);
    }

    createObjects() {
        const positions = [-5.4, -3.6, -1.8, 0, 1.8, 3.6, 5.4];
        this.addItem('Box', this.createBox(), positions[0]);
        this.addItem('Sphere', this.createSphere(), positions[1]);
        this.addItem('Cone', this.createCone(), positions[2]);
        this.addItem('Cylinder', this.createCylinder(), positions[3]);
        this.addItem('Wheel', this.createWheel(), positions[4]);
        this.addItem('Teapot GLTF', this.createLoadingStand(0xfacc15), positions[5]);
        this.addItem('Player GLB', this.createLoadingStand(0x34d399), positions[6]);

        this.loadTeapot(this.items[5].object);
        this.loadPlayerModel(this.items[6].object);
        this.select(0);
    }

    addItem(name, object, x) {
        const group = new THREE.Object3D();
        group.name = name;
        group.position.set(x, 0.14, -8);
        group.add(object);
        group.add(this.createLabel(name));
        this.container.add(group);
        this.items.push({name, object: group});
    }

    createBox() {
        return this.shadowed(new THREE.Mesh(
            new THREE.BoxBufferGeometry(1, 1, 1),
            this.material(0x38bdf8, 0x0ea5e9)
        ), 0.58);
    }

    createSphere() {
        return this.shadowed(new THREE.Mesh(
            new THREE.SphereBufferGeometry(0.58, 32, 32),
            this.material(0xa78bfa, 0x7c3aed)
        ), 0.68);
    }

    createCone() {
        return this.shadowed(new THREE.Mesh(
            new THREE.ConeBufferGeometry(0.55, 1.25, 32),
            this.material(0xfb7185, 0xe11d48)
        ), 0.75);
    }

    createCylinder() {
        return this.shadowed(new THREE.Mesh(
            new THREE.CylinderBufferGeometry(0.45, 0.45, 1.22, 32),
            this.material(0x5eead4, 0x0f766e)
        ), 0.72);
    }

    createWheel() {
        const group = new THREE.Object3D();
        const tire = new THREE.Mesh(
            new THREE.TorusBufferGeometry(0.5, 0.13, 18, 42),
            this.material(0x111827, 0x7c3aed)
        );
        tire.rotation.y = Math.PI / 2;
        tire.position.y = 0.58;
        this.applyShadow(tire);

        const hub = new THREE.Mesh(
            new THREE.CylinderBufferGeometry(0.18, 0.18, 0.45, 24),
            this.material(0xe2e8f0, 0x38bdf8)
        );
        hub.rotation.z = Math.PI / 2;
        hub.position.y = 0.58;
        this.applyShadow(hub);

        group.add(tire);
        group.add(hub);
        return group;
    }

    createLoadingStand(color) {
        return this.shadowed(new THREE.Mesh(
            new THREE.BoxBufferGeometry(0.82, 0.82, 0.82),
            this.material(color, color)
        ), 0.5);
    }

    loadTeapot(target) {
        this.loader.load('demo/teapot/scene.gltf', gltf => {
            const label = target.children.find(child => child.isSprite);
            const model = gltf.scene;
            this.fitModel(model, 1.55);
            model.traverse(child => {
                if (child.isMesh) {
                    child.material = new THREE.MeshStandardMaterial({
                        color: 0xfbbf24,
                        emissive: 0x92400e,
                        emissiveIntensity: 0.22,
                        roughness: 0.3,
                        metalness: 0.35
                    });
                    this.applyShadow(child);
                }
            });
            target.clear();
            target.add(model);
            if (label) target.add(label);
        });
    }

    loadPlayerModel(target) {
        this.loader.load('runner/player/scene.glb', gltf => {
            const label = target.children.find(child => child.isSprite);
            const model = gltf.scene;
            this.fitModel(model, 1.45);
            model.rotation.y = Math.PI;
            model.traverse(child => {
                if (child.isMesh) {
                    child.material = this.material(0x34d399, 0x047857);
                    this.applyShadow(child);
                }
            });
            target.clear();
            target.add(model);
            if (label) target.add(label);
        });
    }

    fitModel(model, targetSize) {
        const box = new THREE.Box3().setFromObject(model);
        const size = box.getSize(new THREE.Vector3());
        const scale = targetSize / Math.max(size.x || 1, size.y || 1, size.z || 1);
        model.scale.multiplyScalar(scale);

        const fittedBox = new THREE.Box3().setFromObject(model);
        const center = fittedBox.getCenter(new THREE.Vector3());
        model.position.x -= center.x;
        model.position.z -= center.z;
        model.position.y -= fittedBox.min.y;
    }

    createLabel(text) {
        const canvas = document.createElement('canvas');
        canvas.width = 256;
        canvas.height = 64;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = 'rgba(3, 7, 18, 0.72)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = 'rgba(125, 211, 252, 0.75)';
        ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);
        ctx.fillStyle = '#e0f2fe';
        ctx.font = '22px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(text, canvas.width / 2, canvas.height / 2);

        const texture = new THREE.CanvasTexture(canvas);
        const sprite = new THREE.Sprite(new THREE.SpriteMaterial({map: texture, transparent: true}));
        sprite.position.set(0, 1.85, 0);
        sprite.scale.set(1.35, 0.34, 1);
        return sprite;
    }

    bindInput() {
        this.input.on('selectNext', () => this.select(this.selectedIndex + 1));
        this.input.on('selectPrevious', () => this.select(this.selectedIndex - 1));
        this.input.on('transform', data => this.transform(data));
        this.input.on('rotate', data => this.rotate(data));
        this.input.on('scale', data => this.scale(data));
    }

    bindMouse() {
        if (!this.renderer || !this.renderer.domElement) return;

        this.handlePointerDown = event => this.onPointerDown(event);
        this.handlePointerMove = event => this.onPointerMove(event);
        this.handlePointerUp = event => this.onPointerUp(event);
        this.handleWheel = event => this.onWheel(event);

        const canvas = this.renderer.domElement;
        canvas.addEventListener('pointerdown', this.handlePointerDown);
        window.addEventListener('pointermove', this.handlePointerMove);
        window.addEventListener('pointerup', this.handlePointerUp);
        canvas.addEventListener('wheel', this.handleWheel, {passive: false});
    }

    onPointerDown(event) {
        if (!this.visible || event.button !== 0) return;

        const picked = this.pickItem(event);
        if (!picked) return;

        event.preventDefault();
        this.select(picked.index);
        this.dragging = true;
        this.dragMoved = false;
        this.dragStartPointer.set(event.clientX, event.clientY);
        this.dragStartPosition.copy(picked.item.object.position);

        if (this.intersectDragPlane(event, this.dragPoint)) {
            this.dragOffset.copy(picked.item.object.position).sub(this.dragPoint);
        } else {
            this.dragOffset.set(0, 0, 0);
        }

        if (this.renderer.domElement.setPointerCapture) {
            this.renderer.domElement.setPointerCapture(event.pointerId);
        }
    }

    onPointerMove(event) {
        if (!this.visible || !this.dragging) return;

        const item = this.items[this.selectedIndex].object;
        const dx = event.clientX - this.dragStartPointer.x;
        const dy = event.clientY - this.dragStartPointer.y;
        this.dragMoved = this.dragMoved || Math.abs(dx) + Math.abs(dy) > 3;

        if (event.shiftKey) {
            item.position.y = THREE.MathUtils.clamp(this.dragStartPosition.y - dy * 0.012, -0.2, 3.2);
        } else if (this.intersectDragPlane(event, this.dragPoint)) {
            item.position.x = THREE.MathUtils.clamp(this.dragPoint.x + this.dragOffset.x, -6.4, 6.4);
            item.position.z = THREE.MathUtils.clamp(this.dragPoint.z + this.dragOffset.z, -10.2, -5.8);
        }

        this.selector.position.x = item.position.x;
        this.selector.position.z = item.position.z;
        this.syncDebugFromSelection();
    }

    onPointerUp(event) {
        if (!this.dragging) return;
        this.dragging = false;
        if (this.renderer && this.renderer.domElement.releasePointerCapture) {
            try {
                this.renderer.domElement.releasePointerCapture(event.pointerId);
            } catch (error) {
                // Pointer capture can already be released by the browser.
            }
        }
    }

    onWheel(event) {
        if (!this.visible) return;
        event.preventDefault();
        const factor = event.deltaY < 0 ? 1.06 : 0.94;
        this.scale({amount: factor});
    }

    pickItem(event) {
        this.updatePointer(event);
        this.raycaster.setFromCamera(this.pointer, this.camera.instance);

        const pickables = [];
        this.items.forEach(item => {
            item.object.traverse(child => {
                if (child.isMesh || child.isSprite) pickables.push(child);
            });
        });

        const hits = this.raycaster.intersectObjects(pickables, true);
        for (const hit of hits) {
            const index = this.findItemIndex(hit.object);
            if (index !== -1) return {index, item: this.items[index], hit};
        }

        return null;
    }

    findItemIndex(object) {
        return this.items.findIndex(item => {
            let current = object;
            while (current) {
                if (current === item.object) return true;
                current = current.parent;
            }
            return false;
        });
    }

    intersectDragPlane(event, target) {
        this.updatePointer(event);
        this.raycaster.setFromCamera(this.pointer, this.camera.instance);
        return this.raycaster.ray.intersectPlane(this.dragPlane, target);
    }

    updatePointer(event) {
        const rect = this.renderer.domElement.getBoundingClientRect();
        this.pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        this.pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    }

    select(index) {
        if (this.items.length === 0) return;
        this.selectedIndex = (index + this.items.length) % this.items.length;
        const item = this.items[this.selectedIndex].object;
        this.selector.position.x = item.position.x;
        this.selector.position.z = item.position.z;

        const label = document.getElementById('selected-object');
        if (label) label.innerText = this.items[this.selectedIndex].name;
        this.syncDebugFromSelection();
    }

    transform(data) {
        if (!this.visible) return;
        const item = this.items[this.selectedIndex].object;
        item.position[data.axis] += data.amount;
        this.select(this.selectedIndex);
        this.syncDebugFromSelection();
    }

    rotate(data) {
        if (!this.visible) return;
        const item = this.items[this.selectedIndex].object;
        item.rotation[data.axis] += data.amount;
        this.syncDebugFromSelection();
    }

    scale(data) {
        if (!this.visible) return;
        const item = this.items[this.selectedIndex].object;
        item.scale.multiplyScalar(data.amount);
        this.syncDebugFromSelection();
    }

    applyTexture(texture) {
        if (!this.visible) return;

        texture.wrapS = THREE.RepeatWrapping;
        texture.wrapT = THREE.RepeatWrapping;
        texture.repeat.set(1, 1);

        const item = this.items[this.selectedIndex].object;
        item.traverse(child => {
            if (child.isMesh && child.material) {
                child.material = child.material.clone();
                child.material.map = texture;
                child.material.color.set(0xffffff);
                child.material.needsUpdate = true;
            }
        });
    }

    getSelectedItemName() {
        return this.items[this.selectedIndex] ? this.items[this.selectedIndex].name : 'Box';
    }

    show(visible) {
        this.visible = visible;
        this.container.visible = visible;
        if (visible) this.select(this.selectedIndex);
    }

    update(delta) {
        if (!this.visible) return;
        this.items.forEach((item, index) => {
            if (index !== this.selectedIndex) {
                item.object.rotation.y += delta * (0.25 + index * 0.03);
            }
        });
    }

    setDebug() {
        if (!this.debug) return;
        const folder = this.debug.addFolder('Affine Transform Demo');
        folder.add({next: () => this.select(this.selectedIndex + 1)}, 'next').name('Select next object');
        folder.add({scaleUp: () => this.scale({amount: 1.08})}, 'scaleUp').name('Scale +');
        folder.add({scaleDown: () => this.scale({amount: 0.92})}, 'scaleDown').name('Scale -');
        folder.add({rotateY: () => this.rotate({axis: 'y', amount: Math.PI / 8})}, 'rotateY').name('Rotate Y');

        const positionFolder = folder.addFolder('Translate x/y/z');
        this.addTransformController(positionFolder, 'positionX', -7, 7, 0.01, 'Position X');
        this.addTransformController(positionFolder, 'positionY', -0.2, 3.2, 0.01, 'Position Y');
        this.addTransformController(positionFolder, 'positionZ', -12, -4, 0.01, 'Position Z');

        const rotationFolder = folder.addFolder('Rotate x/y/z');
        this.addTransformController(rotationFolder, 'rotationX', -Math.PI, Math.PI, 0.01, 'Rotation X');
        this.addTransformController(rotationFolder, 'rotationY', -Math.PI, Math.PI, 0.01, 'Rotation Y');
        this.addTransformController(rotationFolder, 'rotationZ', -Math.PI, Math.PI, 0.01, 'Rotation Z');

        const scaleFolder = folder.addFolder('Scale x/y/z');
        this.addTransformController(scaleFolder, 'scaleX', 0.25, 2.5, 0.01, 'Scale X');
        this.addTransformController(scaleFolder, 'scaleY', 0.25, 2.5, 0.01, 'Scale Y');
        this.addTransformController(scaleFolder, 'scaleZ', 0.25, 2.5, 0.01, 'Scale Z');
        this.syncDebugFromSelection();
    }

    addTransformController(folder, key, min, max, step, label) {
        const controller = folder
            .add(this.transformParams, key, min, max, step)
            .name(label)
            .onChange(() => this.applyDebugTransform());
        this.transformControllers.push(controller);
    }

    applyDebugTransform() {
        if (!this.items.length) return;
        const item = this.items[this.selectedIndex].object;
        item.position.set(this.transformParams.positionX, this.transformParams.positionY, this.transformParams.positionZ);
        item.rotation.set(this.transformParams.rotationX, this.transformParams.rotationY, this.transformParams.rotationZ);
        item.scale.set(this.transformParams.scaleX, this.transformParams.scaleY, this.transformParams.scaleZ);
        this.selector.position.x = item.position.x;
        this.selector.position.z = item.position.z;
    }

    syncDebugFromSelection() {
        if (!this.items.length) return;
        const item = this.items[this.selectedIndex].object;
        this.transformParams.positionX = item.position.x;
        this.transformParams.positionY = item.position.y;
        this.transformParams.positionZ = item.position.z;
        this.transformParams.rotationX = item.rotation.x;
        this.transformParams.rotationY = item.rotation.y;
        this.transformParams.rotationZ = item.rotation.z;
        this.transformParams.scaleX = item.scale.x;
        this.transformParams.scaleY = item.scale.y;
        this.transformParams.scaleZ = item.scale.z;
        this.transformControllers.forEach(controller => controller.updateDisplay());
    }

    material(color, emissive) {
        return new THREE.MeshStandardMaterial({
            color,
            emissive,
            emissiveIntensity: 0.35,
            roughness: 0.32,
            metalness: 0.28
        });
    }

    shadowed(mesh, y) {
        mesh.position.y = y;
        this.applyShadow(mesh);
        return mesh;
    }

    applyShadow(mesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
    }
}

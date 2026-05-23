// Ambient type declarations for the enable3d UMD bundle exposed as the
// global ENABLE3D (see scripts/enable3d.phaser-extension.min.js).
//
// Source of truth: enable3d/packages/phaserExtension/src/index.ts
//                  enable3d/packages/common/src/types.ts

declare namespace ENABLE3D {

    // -----------------------------------------------------------------
    // three.js re-exports (kept loosely typed - the full three typings
    // are too large to inline here; this is enough for IDE completion).
    // -----------------------------------------------------------------

    namespace THREE {
        type Object3D = any;
        type Mesh = any;
        type Group = any;
        type Scene = any;
        type PerspectiveCamera = any;
        type OrthographicCamera = any;
        type WebGLRenderer = any;
        type Texture = any;
        type Material = any;
        type Color = any;
        type Vector3 = any;
        type Quaternion = any;
        type Euler = any;
        type Shape = any;
        type AnimationClip = any;
        type AnimationMixer = any;
        const Vector3: { new(x?: number, y?: number, z?: number): any };
        const Color: { new(...args: any[]): any };
        const Quaternion: { new(...args: any[]): any };
        const Euler: { new(...args: any[]): any };
        const Shape: { new(...args: any[]): any };
        const Mesh: { new(...args: any[]): any };
        const Group: { new(...args: any[]): any };
        const Object3D: { new(...args: any[]): any };
        const AnimationMixer: { new(...args: any[]): any };
        const PerspectiveCamera: { new(...args: any[]): any };
        const OrthographicCamera: { new(...args: any[]): any };
        const WebGLRenderer: { new(...args: any[]): any };
        const TextureLoader: { new(...args: any[]): any };
        const Clock: { new(): any };
        const Raycaster: { new(...args: any[]): any };
        const Box3: { new(...args: any[]): any };
        const Sphere: { new(...args: any[]): any };
        const MeshStandardMaterial: { new(...args: any[]): any };
        const MeshBasicMaterial: { new(...args: any[]): any };
        const MeshLambertMaterial: { new(...args: any[]): any };
        const MeshPhongMaterial: { new(...args: any[]): any };
        const DirectionalLight: { new(...args: any[]): any };
        const AmbientLight: { new(...args: any[]): any };
        const HemisphereLight: { new(...args: any[]): any };
        const PointLight: { new(...args: any[]): any };
        const SpotLight: { new(...args: any[]): any };
    }

    // -----------------------------------------------------------------
    // Geometry config types (see common/src/types.ts).
    // -----------------------------------------------------------------

    interface XYZ {
        x?: number;
        y?: number;
        z?: number;
    }

    interface GeometryPhysicsOptions {
        /** 0 = DYNAMIC, 1 = STATIC, 2 = KINEMATIC, 4 = GHOST */
        collisionFlags?: number;
        collisionGroup?: number;
        collisionMask?: number;
        breakable?: boolean;
        fractureImpulse?: number;
        mass?: number;
    }

    interface MaterialConfig {
        basic?: any;
        normal?: any;
        standard?: any;
        lambert?: any;
        phong?: any;
        physical?: any;
        toon?: any;
        line?: any;
        points?: any;
        custom?: any;
        [key: string]: any;
    }

    interface BoxConfig extends XYZ, GeometryPhysicsOptions {
        width?: number;
        height?: number;
        depth?: number;
        widthSegments?: number;
        heightSegments?: number;
        depthSegments?: number;
        name?: string;
    }

    interface SphereConfig extends XYZ, GeometryPhysicsOptions {
        radius?: number;
        widthSegments?: number;
        heightSegments?: number;
        phiStart?: number;
        phiLength?: number;
        thetaStart?: number;
        thetaLength?: number;
        name?: string;
    }

    interface PlaneConfig extends XYZ, GeometryPhysicsOptions {
        width?: number;
        height?: number;
        widthSegments?: number;
        heightSegments?: number;
        name?: string;
    }

    interface GroundConfig extends BoxConfig { }

    interface CylinderConfig extends XYZ, GeometryPhysicsOptions {
        radiusTop?: number;
        radiusBottom?: number;
        height?: number;
        radiusSegments?: number;
        heightSegments?: number;
        openEnded?: boolean;
        thetaStart?: number;
        thetaLength?: number;
        name?: string;
    }

    interface ConeConfig extends XYZ, GeometryPhysicsOptions {
        radius?: number;
        height?: number;
        radiusSegments?: number;
        heightSegments?: number;
        openEnded?: boolean;
        thetaStart?: number;
        thetaLength?: number;
        name?: string;
    }

    interface CapsuleConfig extends XYZ, GeometryPhysicsOptions {
        radius?: number;
        length?: number;
        capSegments?: number;
        radialSegments?: number;
        name?: string;
    }

    interface TorusConfig extends XYZ, GeometryPhysicsOptions {
        radius?: number;
        tube?: number;
        radialSegments?: number;
        tubularSegments?: number;
        arc?: number;
        name?: string;
    }

    interface ExtrudeConfig extends XYZ, GeometryPhysicsOptions {
        shape: any;
        depth?: number;
        bevelEnabled?: boolean;
        autoCenter?: boolean;
        name?: string;
    }

    interface ThreeGraphicsConfig {
        alpha?: boolean;
        anisotropy?: number;
        camera?: any;
        enableXR?: boolean;
        antialias?: boolean;
        gravity?: { x: number; y: number; z: number };
        maxSubSteps?: number;
        fixedTimeStep?: number;
        renderer?: any;
        usePhysics?: boolean;
        softBodies?: boolean;
        setupPhysicsWorld?: () => any;
    }

    interface AddExistingConfig extends GeometryPhysicsOptions {
        shape?: "box" | "sphere" | "capsule" | "cylinder" | "cone" | "torus" | "convex" | "concave" | "hull" | "plane";
        ignoreScale?: boolean;
        autoCenter?: boolean;
    }

    type WarpedStartFeatures =
        | "light" | "camera" | "lookAtCenter" | "ground" | "grid"
        | "orbitControls" | "sky" | "fog";

    // -----------------------------------------------------------------
    // Extended three.js objects with `body` (Ammo physics body).
    // -----------------------------------------------------------------

    class ExtendedObject3D {
        body: any;
        name: string;
        position: any;
        rotation: any;
        scale: any;
        quaternion: any;
        userData: any;
        traverse(cb: (child: any) => void): void;
        add(...objects: any[]): this;
        remove(...objects: any[]): this;
    }

    class ExtendedMesh extends ExtendedObject3D { }
    class ExtendedGroup extends ExtendedObject3D { }

    // -----------------------------------------------------------------
    // Factories: this.third.add.* and this.third.physics.add.*
    // -----------------------------------------------------------------

    interface AddFactory {
        existing(object: any, config?: AddExistingConfig): void;
        box(config?: BoxConfig, material?: MaterialConfig): ExtendedMesh;
        sphere(config?: SphereConfig, material?: MaterialConfig): ExtendedMesh;
        plane(config?: PlaneConfig, material?: MaterialConfig): ExtendedMesh;
        ground(config: GroundConfig, material?: MaterialConfig): ExtendedMesh;
        cylinder(config?: CylinderConfig, material?: MaterialConfig): ExtendedMesh;
        cone(config?: ConeConfig, material?: MaterialConfig): ExtendedMesh;
        capsule(config?: CapsuleConfig, material?: MaterialConfig): ExtendedMesh;
        torus(config?: TorusConfig, material?: MaterialConfig): ExtendedMesh;
        extrude(config: ExtrudeConfig, material?: MaterialConfig): ExtendedMesh;
        material(config?: MaterialConfig): any;
    }

    interface PhysicsAddFactory extends AddFactory {
        existing(object: any, config?: AddExistingConfig): void;
        collider(object1: any, object2: any, eventCallback?: (event: any) => void): void;
        constraints: any;
    }

    interface PhysicsApi {
        debug: any;
        add: PhysicsAddFactory;
        rayTest(options?: any): any;
        raycaster(type?: "closest" | "allHits"): any;
        destroy(body: any): void;
        update(delta: number): void;
        updateDebugger(): void;
    }

    interface LoadFactory {
        gltf(url: string): Promise<any>;
        fbx(url: string): Promise<any>;
        texture(url: string): Promise<any>;
        svg(url: string): Promise<any>;
        object(url: string): Promise<any>;
        file(url: string): Promise<any>;
        preload(key: string, url: string): Promise<any>;
        textureAtlas(textureUrl: string, jsonUrl: string, type?: string): Promise<any>;
    }

    interface LightsFactory {
        ambientLight(config?: any): any;
        directionalLight(config?: any): any;
        hemisphereLight(config?: any): any;
        pointLight(config?: any): any;
        spotLight(config?: any): any;
    }

    interface CamerasFactory {
        perspectiveCamera(config?: any): any;
        orthographicCamera(config?: any): any;
    }

    // -----------------------------------------------------------------
    // The Third class - this.third on every Scene3D.
    // -----------------------------------------------------------------

    class Third {
        scene: any;
        scene3D: Scene3D;
        renderer: any;
        camera: any;
        composer: any;
        isXrEnabled: boolean;

        add: AddFactory;
        physics: PhysicsApi;
        load: LoadFactory;
        lights: LightsFactory;
        cameras: CamerasFactory;
        transform: any;
        heightMap: any;
        webXR: any;
        misc: any;
        csg: any;
        animationMixers: any;

        warpSpeed(...features: WarpedStartFeatures[]): Promise<any>;
        haveSomeFun(numberOfElements?: number): void;
        on(event: string, listener: (...args: any[]) => void): void;
    }

    // -----------------------------------------------------------------
    // Scene3D - the Phaser scene base class users extend.
    // -----------------------------------------------------------------

    class Scene3D extends Phaser.Scene {
        constructor(config: string | Phaser.Types.Scenes.SettingsConfig);

        /** Available after accessThirdDimension() is called. */
        third: Third;

        /** Call this in init() to bring up the 3D layer. */
        accessThirdDimension(config?: ThreeGraphicsConfig): void;
        clearThirdDimension(): void;
        warpSpeed(...features: WarpedStartFeatures[]): Promise<any>;
        haveSomeFun(numberOfElements?: number): void;

        /** WebXR lifecycle hooks. */
        updateLoopXR(time: number, delta: number): void;
        updateXR(time: number, delta: number): void;
    }

    // -----------------------------------------------------------------
    // Top-level helpers.
    // -----------------------------------------------------------------

    interface Enable3DBuilder {
        withPhysics(pathToAmmo: string): Enable3DBuilder;
    }

    /**
     * Bootstrap enable3d. Call once with a ready callback that creates
     * the Phaser game. Chain .withPhysics(path) to load Ammo.js.
     */
    function enable3d(ready: () => void): Enable3DBuilder;

    /** Loader for Ammo.js (alternative to enable3d().withPhysics). */
    class PhysicsLoader {
        constructor(path: string, done: () => void);
    }

    /** Standalone canvas helper. */
    class Canvas {
        constructor(...args: any[]);
    }

    // Controls & misc input helpers.
    class JoyStick { constructor(); add(config?: any): any; }
    class FirstPersonControls { constructor(scene: Scene3D, target: any, config?: any); update(x: number, y: number): void; }
    class ThirdPersonControls { constructor(camera: any, target: any, config?: any); update(x: number, y: number): void; }
    class PointerLock { constructor(domElement: any); isLocked(): boolean; }
    class PointerDrag { constructor(domElement: any); }

    // Post-processing passes (three.js).
    class EffectComposer { constructor(...args: any[]); addPass(pass: any): void; render(): void; }
    class RenderPass { constructor(...args: any[]); }
    class ShaderPass { constructor(...args: any[]); }
    class GlitchPass { constructor(...args: any[]); }
    const DotScreenShader: any;

    // Flat (2D-in-3D experimental layer).
    namespace FLAT {
        const TextSprite: any;
        const TextTexture: any;
        const SpriteSheet: any;
        const SimpleSprite: any;
    }

    // Re-exports kept for completeness.
    namespace Types {
        // Mirrors common/src/types.ts - left as any to avoid duplicating
        // every shape from there.
        type ThreeGraphicsConfig = ENABLE3D.ThreeGraphicsConfig;
        type BoxConfig = ENABLE3D.BoxConfig;
        type SphereConfig = ENABLE3D.SphereConfig;
        type GroundConfig = ENABLE3D.GroundConfig;
        type PlaneConfig = ENABLE3D.PlaneConfig;
        type CylinderConfig = ENABLE3D.CylinderConfig;
        type ConeConfig = ENABLE3D.ConeConfig;
        type CapsuleConfig = ENABLE3D.CapsuleConfig;
        type TorusConfig = ENABLE3D.TorusConfig;
        type ExtrudeConfig = ENABLE3D.ExtrudeConfig;
        type MaterialConfig = ENABLE3D.MaterialConfig;
        type AddExistingConfig = ENABLE3D.AddExistingConfig;
        type XYZ = ENABLE3D.XYZ;
    }
}

// Convenience: also expose enable3d on window.
interface Window {
    ENABLE3D: typeof ENABLE3D;
    __loadPhysics: boolean;
    __ammoPath: string;
    Ammo: any;
}

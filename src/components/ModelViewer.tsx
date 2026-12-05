import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Bounds, Center, ContactShadows, Html, OrbitControls, useAnimations, useGLTF } from "@react-three/drei";
import type { Group } from "three";
import { asset } from "../lib/content";

const prettyClip = (name: string) =>
  name
    .replace(/^TP_[A-Za-z]+_/, "")
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/_/g, " ")
    .trim();

const Loader = () => (
  <Html center>
    <div className="whitespace-nowrap font-mono text-xs text-muted">Loading model…</div>
  </Html>
);

const Model = ({
  url,
  clip,
  onClips,
}: {
  url: string;
  clip: string | null;
  onClips: (names: string[]) => void;
}) => {
  const group = useRef<Group>(null);
  const { scene, animations } = useGLTF(url);
  const { actions, names } = useAnimations(animations, group);

  useEffect(() => onClips(names), [names, onClips]);

  useEffect(() => {
    if (!clip) return;
    const action = actions[clip];
    action?.reset().fadeIn(0.25).play();
    return () => {
      action?.fadeOut(0.25);
    };
  }, [clip, actions]);

  return (
    <group ref={group}>
      <Center top>
        <primitive object={scene} />
      </Center>
    </group>
  );
};

/** Interactive glTF viewer. Plays any animation clips embedded in the file. */
const ModelViewer = ({ file }: { file: string }) => {
  const url = useMemo(() => asset(file), [file]);
  const [clips, setClips] = useState<string[]>([]);
  const [clip, setClip] = useState<string | null>(null);
  const [rotate, setRotate] = useState(true);

  // Until the visitor picks one, play an idle clip if the model has one.
  const activeClip = clip ?? clips.find((c) => /idle/i.test(c) && !/crouch/i.test(c)) ?? clips.find((c) => /idle/i.test(c)) ?? clips[0] ?? null;

  return (
    <div className="relative h-full w-full">
      <Canvas camera={{ position: [0, 1.2, 4], fov: 40 }} dpr={[1, 2]} shadows>
        <hemisphereLight args={["#e9dcff", "#1a1030", 1.4]} />
        <ambientLight intensity={0.4} />
        <directionalLight position={[-4, 3, -4]} intensity={0.8} color="#c084fc" />
        <directionalLight position={[4, 6, 4]} intensity={1.4} castShadow />
        <Suspense fallback={<Loader />}>
          <Bounds fit clip observe margin={1.7}>
            <Model url={url} clip={activeClip} onClips={setClips} />
          </Bounds>
          <ContactShadows position={[0, 0, 0]} opacity={0.45} scale={8} blur={2.4} far={3} />
        </Suspense>
        <OrbitControls makeDefault autoRotate={rotate} autoRotateSpeed={1.5} enablePan={false} minPolarAngle={0.3} maxPolarAngle={Math.PI / 1.9} />
      </Canvas>

      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex flex-wrap items-end justify-between gap-2">
        <div className="pointer-events-auto flex flex-wrap gap-1.5">
          {clips.map((c) => (
            <button
              key={c}
              onClick={() => setClip(c)}
              className={`rounded-md px-2.5 py-1 font-mono text-[11px] backdrop-blur transition-colors ${
                c === activeClip ? "bg-accent text-white" : "bg-black/50 text-muted hover:text-ink"
              }`}
            >
              {prettyClip(c)}
            </button>
          ))}
        </div>
        <button
          onClick={() => setRotate((r) => !r)}
          className="pointer-events-auto rounded-md bg-black/50 px-2.5 py-1 font-mono text-[11px] text-muted backdrop-blur hover:text-ink"
          aria-pressed={rotate}
        >
          {rotate ? "Stop rotation" : "Auto-rotate"}
        </button>
      </div>
      <p className="pointer-events-none absolute left-3 top-3 font-mono text-[10px] uppercase tracking-widest text-dim">
        Drag to orbit · Scroll to zoom
      </p>
    </div>
  );
};

export default ModelViewer;

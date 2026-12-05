import { Component, lazy, Suspense, useState, type ReactNode } from "react";
import { asset, models } from "../lib/content";
import { Reveal, SectionHeading } from "./ui";

const ModelViewer = lazy(() => import("./ModelViewer"));

class ViewerBoundary extends Component<{ children: ReactNode; fallback: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

const Models = () => {
  const [activeId, setActiveId] = useState(models[0]?.id);
  const [interactive, setInteractive] = useState(false);
  const [preview, setPreview] = useState(0);
  const model = models.find((m) => m.id === activeId) ?? models[0];
  if (!model) return null;

  const select = (id: string) => {
    setActiveId(id);
    setPreview(0);
  };

  const gif = (
    <img
      src={asset(model.previews[preview]?.src ?? model.thumbnail)}
      alt={`${model.name}: ${model.previews[preview]?.name ?? "preview"} animation`}
      className="h-full w-full object-contain"
    />
  );

  return (
    <section id="models" className="py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          index="04"
          label="3D Art"
          title="Characters & animation"
          intro="Before focusing on code I worked as a 3D generalist. Load a model in real time, spin it around and play its animations."
        />

        <Reveal>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Stage */}
            <div className="panel relative aspect-square overflow-hidden bg-[radial-gradient(circle_at_50%_40%,#2a1f47,#0a0812_70%)] sm:aspect-[4/3] lg:col-span-8 lg:aspect-auto lg:min-h-[520px]">
              {interactive ? (
                <ViewerBoundary
                  key={model.id}
                  fallback={
                    <div className="grid h-full place-items-center p-6 text-center text-sm text-muted">
                      The 3D viewer couldn't start on this device. Here's the animation preview instead.
                      <div className="mt-4 h-64 w-full">{gif}</div>
                    </div>
                  }
                >
                  <Suspense fallback={<div className="grid h-full place-items-center font-mono text-xs text-muted">Loading 3D viewer…</div>}>
                    <ModelViewer key={model.id} file={model.file} />
                  </Suspense>
                </ViewerBoundary>
              ) : (
                <>
                  <div className="absolute inset-0 p-6">{gif}</div>
                  <div className="absolute inset-x-3 bottom-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap gap-1.5">
                      {model.previews.map((p, i) => (
                        <button
                          key={p.name}
                          onClick={() => setPreview(i)}
                          className={`rounded-md px-2.5 py-1 font-mono text-[11px] backdrop-blur transition-colors ${
                            i === preview ? "bg-accent text-white" : "bg-black/50 text-muted hover:text-ink"
                          }`}
                        >
                          {p.name}
                        </button>
                      ))}
                    </div>
                    <button onClick={() => setInteractive(true)} className="btn-primary py-2">
                      Load interactive 3D
                    </button>
                  </div>
                </>
              )}
            </div>

            {/* Picker */}
            <div className="flex flex-col gap-3 lg:col-span-4">
              {models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => select(m.id)}
                  className={`flex gap-4 rounded-2xl border p-3 text-left transition-colors ${
                    m.id === model.id ? "border-accent/60 bg-accent/10" : "border-line bg-surface hover:border-accent/30"
                  }`}
                  aria-pressed={m.id === model.id}
                >
                  <img
                    src={asset(m.thumbnail)}
                    alt=""
                    loading="lazy"
                    className="h-20 w-20 flex-none rounded-lg bg-black/40 object-contain"
                  />
                  <div className="min-w-0">
                    <p className="font-display font-semibold text-ink">{m.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs text-muted">{m.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {m.tags.map((t) => (
                        <span key={t} className="chip px-1.5 py-0.5 text-[10px]">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </button>
              ))}
              <p className="mt-2 text-xs leading-relaxed text-dim">
                The interactive viewer uses Three.js and only loads when you ask for it, so the page stays fast.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Models;

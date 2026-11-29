const section = document.getElementById("main-reference");
const stage = document.getElementById("main-reference-stage");
const card = document.getElementById("main-reference-card");

if (section && stage && card) {
  const state = (value) => {
    section.dataset.threeState = value;
    stage.dataset.threeState = value;
  };
  const finePointer = window.matchMedia?.("(hover: hover) and (pointer: fine)");
  const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");

  if (!finePointer?.matches || window.innerWidth < 760) {
    state("fallback");
  } else {
    const mount = async () => {
      let renderer;
      try {
        const [{ CSS3DObject, CSS3DRenderer }, { MathUtils, PerspectiveCamera, Scene }] = await Promise.race([
          Promise.all([
            import("three/addons/renderers/CSS3DRenderer.js"),
            import("three")
          ]),
          new Promise((_, reject) => window.setTimeout(() => reject(new Error("Three.js CDN request timed out")), 4500))
        ]);
        const scene = new Scene();
        const camera = new PerspectiveCamera(34, 1, 1, 3000);
        renderer = new CSS3DRenderer();
        renderer.domElement.className = "main-reference-renderer";
        stage.append(renderer.domElement);
        const object = new CSS3DObject(card);
        scene.add(object);

        const baseX = MathUtils.degToRad(-4.5);
        const baseY = MathUtils.degToRad(-6.5);
        object.rotation.set(baseX, baseY, 0);

        const render = () => {
          const width = Math.max(1, stage.clientWidth);
          const height = Math.max(1, stage.clientHeight);
          const cardWidth = card.offsetWidth;
          const cardHeight = card.offsetHeight;
          renderer.setSize(width, height);
          camera.aspect = width / height;
          camera.updateProjectionMatrix();

          const halfFov = MathUtils.degToRad(camera.fov / 2);
          const fitHeight = cardHeight / (2 * Math.tan(halfFov));
          const fitWidth = cardWidth / (2 * Math.tan(halfFov) * camera.aspect);
          camera.position.set(0, 0, Math.max(fitHeight, fitWidth) * 1.17);
          camera.lookAt(0, 0, 0);
          renderer.render(scene, camera);
        };

        render();
        state("ready");

        if ("ResizeObserver" in window) {
          const resizeObserver = new ResizeObserver(render);
          resizeObserver.observe(stage);
          resizeObserver.observe(card);
        } else {
          window.addEventListener("resize", render, { passive: true });
        }

        if (!reducedMotion?.matches) {
          const onPointerMove = (event) => {
            if (event.pointerType !== "mouse" && event.pointerType !== "pen") return;
            const bounds = stage.getBoundingClientRect();
            const x = MathUtils.clamp((event.clientX - bounds.left) / bounds.width, 0, 1);
            const y = MathUtils.clamp((event.clientY - bounds.top) / bounds.height, 0, 1);
            object.rotation.x = baseX + MathUtils.degToRad((0.5 - y) * 5);
            object.rotation.y = baseY + MathUtils.degToRad((x - 0.5) * 7);
            renderer.render(scene, camera);
          };
          const onPointerLeave = () => {
            object.rotation.set(baseX, baseY, 0);
            renderer.render(scene, camera);
          };
          stage.addEventListener("pointermove", onPointerMove, { passive: true });
          stage.addEventListener("pointerleave", onPointerLeave, { passive: true });
        }
      } catch (error) {
        renderer?.domElement.remove();
        if (!stage.contains(card)) stage.append(card);
        state("fallback");
        console.warn("Omorphia 3D reference enhancement unavailable.", error);
      }
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        mount();
      }, { rootMargin: "120px" });
      observer.observe(stage);
    } else {
      mount();
    }
  }
}

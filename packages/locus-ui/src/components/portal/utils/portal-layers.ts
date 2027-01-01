import { focusDialog, trapTab } from "./modal-focus";

interface PortalLayer {
  content: HTMLElement;
  modal: boolean;
  dismiss: () => void;
  initialFocus?: HTMLElement | null;
  trigger?: HTMLElement | null;
  anchor?: HTMLElement | null;
}

// Registration order includes menus opened inside dialogs.
const layers: PortalLayer[] = [];
const madeInert = new Set<HTMLElement>();
let unlock: (() => void) | undefined;

function activeLayers() {
  const index = layers.findLastIndex((layer) => layer.modal);

  return index < 0 ? [] : layers.slice(index);
}

function syncBackground() {
  const active = activeLayers();
  // An overlay opened inside a dialog can share a region with a background
  // overlay. Apply inert to each layer independently.
  const nodes = document.body.querySelectorAll(
    ":scope > :not([data-portal-region]), :scope > [data-portal-region] > *",
  );

  for (const node of Array.from(nodes)) {
    if (!(node instanceof HTMLElement) || node.matches("script, style, link")) {
      continue;
    }

    const allowed = active.some(
      ({ content }) =>
        node === content || node.dataset.portalBackdrop === content.id,
    );

    if (active.length && !allowed && !node.inert) {
      node.inert = true;
      madeInert.add(node);
    } else if (allowed && madeInert.delete(node)) {
      node.inert = false;
    }
  }
}

function updateModal() {
  if (!layers.some((layer) => layer.modal)) {
    unlock?.();
    unlock = undefined;

    return;
  }

  if (!unlock) {
    const root = document.documentElement;
    const overflow = root.style.overflow;
    const bodyOverflow = document.body.style.overflow;

    root.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const observer = new MutationObserver(syncBackground);

    observer.observe(document.body, { childList: true });
    unlock = () => {
      observer.disconnect();
      root.style.overflow = overflow;
      document.body.style.overflow = bodyOverflow;

      for (const node of madeInert) {
        node.inert = false;
      }

      madeInert.clear();
    };
  }

  syncBackground();
}

function handleKeyDown(event: KeyboardEvent) {
  if (event.defaultPrevented || event.isComposing) {
    return;
  }

  if (event.key === "Escape") {
    layers.at(-1)?.dismiss();
  } else if (event.key === "Tab") {
    const active = activeLayers();

    if (active.length) {
      trapTab(
        event,
        active.map((layer) => layer.content),
      );
    }
  }
}

// The opening click and clicks that unmount a child must not dismiss another layer.
const clickLayers = new WeakMap<MouseEvent, PortalLayer>();

function rememberLayer(event: MouseEvent) {
  const layer = layers.at(-1);

  if (layer) {
    clickLayers.set(event, layer);
  }
}

function handleClick(event: MouseEvent) {
  const layer = clickLayers.get(event);

  if (
    !layer ||
    layer !== layers.at(-1) ||
    event.defaultPrevented ||
    !(event.target instanceof Node)
  ) {
    return;
  }

  const { content, trigger, anchor } = layer;
  const target = event.target;
  const backdrop =
    target instanceof HTMLElement &&
    target.dataset.portalBackdrop === content.id;
  const anchored = content.dataset.anchored === "true";
  const outside =
    anchored &&
    !content.contains(target) &&
    !trigger?.contains(target) &&
    !anchor?.contains(target);

  if (backdrop || (target === content && !anchored) || outside) {
    layer.dismiss();
  }
}

export function registerPortal(layer: PortalLayer) {
  const { content, modal, trigger, initialFocus } = layer;
  const previous = document.activeElement;
  const opener = trigger ?? (previous instanceof HTMLElement ? previous : null);

  layers.push(layer);
  document.addEventListener("keydown", handleKeyDown);
  document.addEventListener("click", rememberLayer, true);
  document.addEventListener("click", handleClick);

  if (modal) {
    focusDialog(content, initialFocus);
  }

  updateModal();

  return () => {
    const restore =
      modal ||
      (trigger &&
        (content.contains(document.activeElement) ||
          document.activeElement === document.body));

    layers.splice(layers.indexOf(layer), 1);
    updateModal();

    if (!layers.length) {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", rememberLayer, true);
      document.removeEventListener("click", handleClick);
    }

    if (restore && opener?.isConnected) {
      opener.focus({ preventScroll: true });
    }
  };
}

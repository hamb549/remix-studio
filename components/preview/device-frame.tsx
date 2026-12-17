"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { DEVICE_LABELS, DEVICE_WIDTHS } from "@/lib/brand";
import type { PreviewModel } from "@/lib/preview-model";
import { TemplatePreview } from "@/components/preview/template-preview";
import type { Device } from "@/lib/types";

const DEVICES: Device[] = ["phone", "tablet", "desktop"];

export function DeviceToggle({
  device,
  onChange,
}: {
  device: Device;
  onChange: (device: Device) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Preview width"
      className="flex items-center gap-1 rounded-full border border-line bg-canvas p-1"
    >
      {DEVICES.map((option) => {
        const active = option === device;
        return (
          <button
            key={option}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option)}
            className={`flex h-11 min-w-[44px] items-center justify-center rounded-full px-3 text-[13px] font-medium transition-colors ${
              active ? "bg-ink text-canvas" : "text-soft hover:text-ink"
            }`}
          >
            {DEVICE_LABELS[option]}
          </button>
        );
      })}
    </div>
  );
}

export function DeviceFrame({
  model,
  device,
  onDevice,
  height = 560,
  controls = true,
}: {
  model: PreviewModel;
  device: Device;
  onDevice: (device: Device) => void;
  height?: number;
  controls?: boolean;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [available, setAvailable] = useState(0);

  useEffect(() => {
    const element = wrapRef.current;
    if (!element) return;
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? 0;
      setAvailable(width);
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const deviceWidth = DEVICE_WIDTHS[device];
  const scale = available > 0 ? Math.min(1, available / deviceWidth) : 1;
  const innerHeight = scale > 0 ? Math.round(height / scale) : height;

  return (
    <div>
      {controls ? (
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] text-soft">
            {DEVICE_WIDTHS[device]}px wide · scroll inside
          </p>
          <DeviceToggle device={device} onChange={onDevice} />
        </div>
      ) : null}

      <div
        ref={wrapRef}
        className="relative w-full overflow-hidden rounded-card border border-line bg-panel"
        style={{ height }}
      >
        <div
          style={{
            width: deviceWidth * scale,
            height,
            margin: "0 auto",
            overflow: "hidden",
            position: "relative",
          }}
        >
          <div
            style={{
              width: deviceWidth,
              height: innerHeight,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
              overflowY: "auto",
              overflowX: "hidden",
              background: model.palette.bg,
              WebkitOverflowScrolling: "touch",
            }}
          >
            <TemplatePreview model={model} width={deviceWidth} />
          </div>
        </div>
      </div>
    </div>
  );
}

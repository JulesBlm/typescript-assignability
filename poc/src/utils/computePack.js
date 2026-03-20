import { hierarchy, pack } from "d3-hierarchy";

export function computePack(data, width, height) {
  const root = hierarchy(data)
    .sum((d) => Math.max(0, d.size || 0))
    .sort((a, b) => b.value - a.value);

  pack().size([width, height]).padding(9)(root);

  return root.descendants();
}

<template>
  <!-- single-series column chart: one hue, recessive grid, 4px rounded
       data ends anchored to the baseline, per-bar hover tooltip -->
  <div class="bar-chart" @mouseleave="hover = null">
    <svg
      :viewBox="`0 0 ${W} ${H}`"
      preserveAspectRatio="none"
      role="img"
      :aria-label="ariaLabel"
    >
      <g class="bar-chart__grid">
        <line
          v-for="tick in ticks"
          :key="tick"
          x1="0"
          :x2="W"
          :y1="y(tick)"
          :y2="y(tick)"
        />
      </g>
      <path
        v-for="(bar, i) in bars"
        :key="bar.label"
        class="bar-chart__bar"
        :class="{ 'bar-chart__bar--dim': hover !== null && hover !== i }"
        :d="bar.path"
      />
      <!-- hit targets wider than the marks -->
      <rect
        v-for="(bar, i) in bars"
        :key="`hit-${bar.label}`"
        :x="bar.slot"
        y="0"
        :width="SLOT"
        :height="H"
        fill="transparent"
        @mouseenter="hover = i"
      />
    </svg>
    <div class="bar-chart__ticks text-body-small">
      <span
        v-for="tick in ticks"
        :key="tick"
        :style="{ bottom: `${(tick / max) * 100}%` }"
      >
        {{ format(tick) }}
      </span>
    </div>
    <div class="bar-chart__labels row no-wrap text-label-medium">
      <span v-for="bar in bars" :key="bar.label" class="col text-center">
        {{ bar.label }}
      </span>
    </div>
    <div
      v-if="hovered"
      class="bar-chart__tooltip text-body-small"
      :style="{ left: `${((hovered.slot + SLOT / 2) / W) * 100}%` }"
    >
      <strong>{{ hovered.label }}</strong> {{ format(hovered.value) }}
      {{ unit }}
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

const props = defineProps<{
  data: { label: string; value: number }[]
  unit: string
}>()

const W = 700
const H = 200
// one slot per bar; the data set is fixed for the chart's lifetime
const SLOT = W / Math.max(props.data.length, 1)
const hover = ref<number | null>(null)

const format = (v: number) => v.toLocaleString('de-AT')

// nice max: next multiple of 1, 2 or 5 × 10^n above the largest value
const max = computed(() => {
  const top = Math.max(...props.data.map(d => d.value), 1)
  const pow = 10 ** Math.floor(Math.log10(top))
  const step = [1, 2, 5, 10].find(s => s * pow >= top / 4) ?? 10
  return Math.ceil(top / (step * pow)) * step * pow
})
const ticks = computed(() => [0, 0.25, 0.5, 0.75, 1].map(f => f * max.value))
const y = (v: number) => H - (v / max.value) * H

const bars = computed(() =>
  props.data.map((d, i) => {
    const width = SLOT * 0.5
    const slot = i * SLOT
    const x = slot + (SLOT - width) / 2
    const top = y(d.value)
    const r = Math.min(4, H - top)
    return {
      ...d,
      slot,
      // flat on the baseline, rounded at the data end
      path: `M${x},${H} V${top + r} Q${x},${top} ${x + r},${top} H${x + width - r} Q${x + width},${top} ${x + width},${top + r} V${H} Z`
    }
  })
)

const hovered = computed(() =>
  hover.value === null ? null : (bars.value[hover.value] ?? null)
)
const ariaLabel = computed(() =>
  props.data.map(d => `${d.label}: ${format(d.value)} ${props.unit}`).join(', ')
)
</script>

<style lang="scss">
.bar-chart {
  position: relative;
  padding-left: 48px;

  svg {
    display: block;
    width: 100%;
    height: 180px;
    overflow: visible;
  }
}
.bar-chart__grid line {
  stroke: var(--md-sys-color-outline-variant, rgba(127, 127, 127, 0.25));
  stroke-width: 1;
  vector-effect: non-scaling-stroke;
}
.bar-chart__bar {
  fill: var(--q-primary);
  transition: opacity 0.15s;
}
.bar-chart__bar--dim {
  opacity: 0.4;
}
.bar-chart__ticks {
  position: absolute;
  left: 0;
  top: 0;
  width: 44px;
  height: 180px;
  opacity: 0.75;

  span {
    position: absolute;
    right: 0;
    transform: translateY(50%);
  }
}
.bar-chart__labels {
  padding-top: 6px;
  opacity: 0.85;
}
.bar-chart__tooltip {
  position: absolute;
  top: 0;
  transform: translate(-50%, -110%);
  white-space: nowrap;
  padding: 4px 8px;
  border-radius: 4px;
  background: var(--md-sys-color-inverse-surface, #323232);
  color: var(--md-sys-color-inverse-on-surface, #fff);
  pointer-events: none;
}
</style>

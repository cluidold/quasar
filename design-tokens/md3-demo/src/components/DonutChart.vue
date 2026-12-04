<template>
  <div class="donut-chart-wrap">
    <div class="donut-chart row items-center">
      <div class="donut-chart__plot" @mouseleave="hover = null">
        <svg viewBox="0 0 120 120" role="img" :aria-label="ariaLabel">
          <circle class="donut-chart__track" cx="60" cy="60" :r="R" />
          <circle
            v-for="(arc, i) in arcs"
            :key="arc.label"
            class="donut-chart__arc"
            :class="{ 'donut-chart__arc--dim': hover !== null && hover !== i }"
            cx="60"
            cy="60"
            :r="R"
            :stroke="arc.color"
            :stroke-dasharray="`${arc.length} ${CIRCUMFERENCE}`"
            :stroke-dashoffset="-arc.offset"
            @mouseenter="hover = i"
          />
        </svg>
        <div class="donut-chart__center">
          <div class="text-headline-medium">{{ total }}</div>
          <div class="text-label-medium">{{ centerLabel }}</div>
        </div>
        <div v-if="hovered" class="donut-chart__tooltip text-body-small">
          <strong>{{ hovered.label }}</strong>
          {{ hovered.value }} · {{ hovered.percent }}
        </div>
      </div>

      <!-- legend: icon + label + value, identity never by color alone -->
      <ul class="donut-chart__legend">
        <li
          v-for="(arc, i) in arcs"
          :key="arc.label"
          class="row items-center no-wrap"
          @mouseenter="hover = i"
          @mouseleave="hover = null"
        >
          <span class="donut-chart__key" :style="{ background: arc.color }" />
          <q-icon
            v-if="arc.icon"
            :name="arc.icon"
            size="18px"
            class="q-mr-xs"
          />
          <span class="col ellipsis text-body-medium">{{ arc.label }}</span>
          <span class="text-label-large">{{ arc.value }}</span>
          <span class="donut-chart__percent text-body-small">{{
            arc.percent
          }}</span>
        </li>
      </ul>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'

export interface DonutSegment {
  label: string
  value: number
  // any CSS color, typically var(--q-positive)
  color: string
  icon?: string
}

const props = defineProps<{
  segments: DonutSegment[]
  centerLabel: string
}>()

const R = 48
const CIRCUMFERENCE = 2 * Math.PI * R
// 2px surface gap between segments (in viewBox units ≈ px at 120px)
const GAP = 2

const hover = ref<number | null>(null)
const total = computed(() => props.segments.reduce((s, x) => s + x.value, 0))

const arcs = computed(() => {
  let offset = 0
  const visible = props.segments.filter(s => s.value > 0).length
  return props.segments.map(s => {
    const full = total.value > 0 ? (s.value / total.value) * CIRCUMFERENCE : 0
    const length = Math.max(full - (visible > 1 ? GAP : 0), 0)
    const arc = {
      ...s,
      length,
      offset,
      percent: `${total.value > 0 ? Math.round((s.value / total.value) * 1000) / 10 : 0} %`
    }
    offset += full
    return arc
  })
})

const hovered = computed(() =>
  hover.value === null ? null : (arcs.value[hover.value] ?? null)
)

const ariaLabel = computed(
  () =>
    `${props.centerLabel}: ${arcs.value.map(a => `${a.label} ${a.value}`).join(', ')}`
)
</script>

<style lang="scss">
.donut-chart-wrap {
  container-type: inline-size;
  height: 100%;
}
// narrow widget: smaller ring, legend stays beside it
@container (max-width: 380px) {
  .donut-chart.row {
    flex-wrap: nowrap;
    gap: 16px;
  }
  .donut-chart .donut-chart__plot {
    width: 112px;
    height: 112px;
  }
  .donut-chart .donut-chart__legend {
    flex: 1 1 auto;
  }
  .donut-chart__center .text-headline-medium {
    font-size: 24px;
    line-height: 28px;
  }
  .donut-chart__center .text-label-medium {
    font-size: 10px;
    line-height: 14px;
  }
}
.donut-chart {
  gap: 16px 24px;
  justify-content: center;
  // centered in a widget that was made larger than the chart
  min-height: 100%;
  align-content: center;
}
.donut-chart__plot {
  position: relative;
  width: 148px;
  height: 148px;
  flex: none;

  svg {
    width: 100%;
    height: 100%;
    transform: rotate(-90deg);
  }
}
.donut-chart__track,
.donut-chart__arc {
  fill: none;
  stroke-width: 14;
}
.donut-chart__track {
  stroke: var(
    --md-sys-color-surface-container-highest,
    rgba(127, 127, 127, 0.15)
  );
}
.donut-chart__arc {
  cursor: pointer;
  transition: opacity 0.15s;
}
.donut-chart__arc--dim {
  opacity: 0.35;
}
.donut-chart__center {
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  pointer-events: none;
  line-height: 1.1;
}
.donut-chart__tooltip {
  position: absolute;
  left: 50%;
  bottom: -8px;
  transform: translate(-50%, 100%);
  white-space: nowrap;
  padding: 4px 8px;
  border-radius: 4px;
  background: var(--md-sys-color-inverse-surface, #323232);
  color: var(--md-sys-color-inverse-on-surface, #fff);
  z-index: 1;
  pointer-events: none;
}
.donut-chart__legend {
  // wraps below the ring when the widget is too narrow for both
  flex: 1 1 190px;
  max-width: 320px;
  list-style: none;
  margin: 0;
  padding: 0;
  min-width: 0;

  li {
    gap: 8px;
    padding: 4px 0;
  }
}
.donut-chart__key {
  width: 12px;
  height: 12px;
  border-radius: 3px;
  flex: none;
}
.donut-chart__percent {
  min-width: 48px;
  text-align: right;
  opacity: 0.75;
}
</style>

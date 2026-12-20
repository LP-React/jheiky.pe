<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';

interface Scene {
  title: string;
  description: string;
  alt: string;
  src: string;
  srcset: string;
}

const props = defineProps<{ scenes: Scene[] }>();
const selected = ref(0);
const image = ref<HTMLImageElement | null>(null);
const ready = ref(new Set<string>());
const active = computed(() => props.scenes[selected.value]);

function settle(src: string) {
  ready.value.add(src);
}

function settleImage(event: Event) {
  if (event.currentTarget instanceof HTMLImageElement && event.currentTarget.dataset.sceneSrc) {
    settle(event.currentTarget.dataset.sceneSrc);
  }
}

function changeScene(offset: number) {
  selected.value = (selected.value + offset + props.scenes.length) % props.scenes.length;
}

onMounted(() => {
  if (image.value?.complete && active.value) settle(active.value.src);
});
</script>

<template>
  <div v-if="active" class="gift-gallery" aria-label="Detalles del regalo">
    <div class="gift-scene landing-photo" :data-loading="ready.has(active.src) ? undefined : 'true'">
      <Transition name="gift-scene">
        <img
          :key="active.src"
          ref="image"
          :src="active.src"
          :data-scene-src="active.src"
          :srcset="active.srcset"
          sizes="(max-width: 760px) 92vw, 54vw"
          :alt="active.alt"
          width="800"
          height="600"
          loading="lazy"
          decoding="async"
          @load="settleImage"
          @error="settleImage"
        />
      </Transition>
    </div>
    <div class="gift-gallery-panel">
      <div class="gift-scene-links" aria-label="Ver detalle">
        <button
          v-for="(scene, index) in props.scenes"
          :key="scene.title"
          type="button"
          :aria-pressed="selected === index"
          @click="selected = index"
        >{{ scene.title }}</button>
      </div>
      <div class="gift-caption" aria-live="polite">
        <Transition name="gift-caption" mode="out-in">
          <p :key="active.title">{{ active.description }}</p>
        </Transition>
      </div>
      <div class="gift-arrows">
        <button type="button" aria-label="Ver detalle anterior" @click="changeScene(-1)">←</button>
        <button type="button" aria-label="Ver siguiente detalle" @click="changeScene(1)">→</button>
      </div>
    </div>
  </div>
</template>

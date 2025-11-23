<template>
    <!-- Portfolio -->
    <section id="portfolio" class="py-20 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-end justify-between gap-4 flex-wrap">
                <div>
                    <h2 class="text-3xl font-semibold tracking-tight text-slate-100">Portfolio</h2>
                    <p class="mt-2 text-slate-400">Sélection de projets représentatifs. Filtres par catégories.</p>
                </div>
                <div class="flex flex-wrap gap-2">
                    <button data-filter="all" @click="filters('all')"
                        class="filter-btn px-3 py-1.5 rounded-lg text-xs bg-amber-400/20 text-amber-200 ring-1 ring-amber-300/40 hover:bg-amber-400/30 transition">Tous</button>
                    <button data-filter="web" @click="filters('App Web')"
                        class="filter-btn px-3 py-1.5 rounded-lg text-xs bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 transition">App
                        Web</button>
                    <button data-filter="site" @click="filters('Site vitrine')"
                        class="filter-btn px-3 py-1.5 rounded-lg text-xs bg-white/5 text-slate-300 ring-1 ring-white/10 hover:bg-white/10 transition">Site
                        vitrine</button>
                </div>
            </div>
            <div class="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Card 1 -->
                <article v-for="(el, index) in doubleTabs" :key="index" data-cat="web"
                    class="portfolio-card group rounded-2xl overflow-hidden bg-white/5 ring-1 ring-white/10 hover:ring-white/20 transition hover:-translate-y-0.5">
                    <div class="aspect-[16/10] overflow-hidden">
                        <img :src="`/_nuxt/assets/${el.image}`" alt="Dashboard minimal"
                            class="w-full h-full object-cover group-hover:scale-105 transition">
                    </div>
                    <div class="p-4">
                        <div class="flex items-center justify-between">
                            <span class="text-[10px] uppercase tracking-wide text-amber-300">{{ el.indicator }}</span>
                        </div>
                        <h3 class="mt-2 text-lg font-semibold tracking-tight text-slate-100">
                            <nuxt-link :to="el.link" target="_blank" class="cursor-pointer hover:text-amber-300">{{ el.title }}</nuxt-link>
                        </h3>
                        <p class="mt-1 text-sm text-slate-400 truncate">{{ el.description }}</p>
                        <div class="mt-3 flex flex-wrap gap-1.5">
                            <span v-for="(stack, i) in el.stacks" :key="i"
                                class="text-[10px] px-2 py-1 rounded bg-white/5 ring-1 ring-white/10 text-slate-300">{{
                                stack }}</span>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
const tabs = ref<any[]>([
    {
        indicator: "App web",
        title: "Fast Resto",
        link: "https://fast-resto.shop",
        image: "food.jpg",
        description: "Plateforme basée sur la restauration...",
        stacks: ["NuxtJs", "NestJs"]
    }
]);
const doubleTabs = ref<any[]>(tabs.value);
const filters = (indice: string) => {
    if (indice === 'all') {
        doubleTabs.value = tabs.value;
        return;
    }
    doubleTabs.value = tabs.value.filter(el => el.indicator.toLowerCase() === indice.toLowerCase());
}
</script>
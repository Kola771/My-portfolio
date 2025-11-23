<template>
    <!-- Contact -->
    <section id="contact" class="py-20 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid gap-10">
                <div>
                    <h2 class="text-3xl font-semibold tracking-tight text-slate-100">Contactez‑moi</h2>
                    <p class="mt-2 text-slate-400">Parlez‑moi de votre idée. Je réponds rapidement.</p>
                    <div class="mt-6 gap-3 lg:gap-4 grid grid-cols-1 lg:grid-cols-2">
                        <div class="flex items-center gap-3 p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <Icon name="mdi:location" class="h-4 w-4 text-amber-300" />
                            <span class="text-sm text-slate-300">Cotonou, Bénin</span>
                        </div>
                        <nuxt-link to="mailto:koladeaboudou@gmail.com"
                            class="flex items-center gap-3 p-4 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10">
                            <Icon name="mdi:email" class="h-4 w-4 text-amber-300" />
                            <span class="text-sm text-slate-300">koladeaboudou@gmail.com</span>
                        </nuxt-link>
                        <nuxt-link to="https://wa.me/+2290194967845" target="_blank"
                            class="flex items-center gap-3 p-4 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10">
                            <Icon name="mdi:whatsapp" class="h-4 w-4 text-amber-300" />
                            <span class="text-sm text-slate-300">+229 01 94 96 78 45</span>
                        </nuxt-link>
                        <nuxt-link to="https://wa.me/+2290162130518" target="_blank"
                            class="flex items-center gap-3 p-4 rounded-xl bg-white/5 ring-1 ring-white/10 hover:bg-white/10">
                            <Icon name="mdi:whatsapp" class="h-4 w-4 text-amber-300" />
                            <span class="text-sm text-slate-300">+229 01 62 13 05 18</span>
                        </nuxt-link>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
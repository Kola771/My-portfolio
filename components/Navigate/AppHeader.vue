<template>
    <div>
        <aside
            class="fixed text-slate-200 inset-y-0 left-0 hidden md:flex w-72 border-r border-white/10 bg-black/20 backdrop-blur-md">
            <div class="w-full flex flex-col h-full px-6 py-6 gap-8">
                <nuxt-link data-nav="#accueil" class="flex items-center gap-3 group">
                    <div
                        class="h-9 w-9 rounded-lg bg-gradient-to-tr from-amber-400 to-amber-200 ring-1 ring-white/30 flex items-center justify-center text-black font-semibold">
                        KM</div>
                    <div class="flex flex-col">
                        <span class="text-slate-100 font-semibold tracking-tight">Koladé Moussè</span>
                        <span class="text-xs text-slate-400">Développeur Full‑Stack</span>
                    </div>
                </nuxt-link>
                <nav class="mt-2">
                    <ul class="flex flex-col gap-2 text-sm">
                        <li>
                            <nuxt-link data-nav="accueil" href="#accueil"
                                class="nav-link flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition">
                                <Icon name="mdi:home" class="h-4 w-4 text-amber-300" />
                                <span>Accueil</span>
                            </nuxt-link>
                        </li>
                        <li>
                            <nuxt-link data-nav="a-propos" href="#a-propos"
                                class="nav-link flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition">
                                <Icon name="mdi:user" class="h-4 w-4 text-amber-300" />
                                <span>À propos de moi</span>
                            </nuxt-link>
                        </li>
                        <li>
                            <nuxt-link data-nav="portfolio" href="#portfolio"
                                class="nav-link flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition">
                                <Icon name="mdi:briefcase" class="h-4 w-4 text-amber-300" />
                                <span>Portfolio</span>
                            </nuxt-link>
                        </li>
                        <li>
                            <nuxt-link data-nav="contact" href="#contact"
                                class="nav-link flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/5 transition">
                                <Icon name="mdi:mail" class="h-4 w-4 text-amber-300" />
                                <span>Contactez‑moi</span>
                            </nuxt-link>
                        </li>
                    </ul>
                </nav>
                <div class="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
                <div class="mt-auto space-y-3">
                    <div class="p-3 rounded-xl bg-white/5 ring-1 ring-white/10">
                        <p class="text-xs text-slate-400 flex items-center gap-2">
                            <span class="relative inline-flex h-2 w-2">
                                <span
                                    class="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 opacity-75 animate-ping"></span>
                                <span class="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
                            </span>
                            Disponibilité
                        </p>
                        <p class="text-sm text-slate-200 mt-1">Ouvert aux projets freelance</p>
                    </div>
                    <div class="flex gap-2">
                        <nuxt-link data-nav="contact" href="#contact"
                            class="flex-1 cursor-pointer inline-flex items-center justify-center gap-2 text-sm px-3 py-2 rounded-lg bg-amber-400/90 text-black ring-1 ring-amber-300 hover:bg-amber-300 transition group">
                            <Icon name="mdi:send" class="transition-transform group-hover:-translate-y-0.5 mt-0.5" />
                            contacter
                        </nuxt-link>
                    </div>
                </div>
            </div>
        </aside>
    </div>
</template>
<template>
    <section id="accueil" class="relative overflow-hidden">
        <div class="absolute inset-0 -z-10">
            <div
                class="absolute -top-32 right-0 w-[36rem] h-[36rem] rounded-full bg-amber-400/10 blur-3xl animate-pulse">
            </div>
            <div class="absolute -bottom-24 -left-16 w-[28rem] h-[28rem] rounded-full bg-cyan-400/5 blur-3xl"></div>
        </div>
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 md:pt-24 pb-24">
            <div class="grid lg:grid-cols-2 gap-10 items-center">
                <div class="order-2 lg:order-1">
                    <p class="text-sm text-amber-300/90">Basé à Cotonou, Bénin</p>
                    <h1 class="mt-3 text-4xl sm:text-5xl lg:text-6xl tracking-tight font-semibold text-slate-100">
                        Je suis <span
                            class="bg-gradient-to-tr from-amber-400 to-amber-200 bg-clip-text text-transparent">Koladé
                            ABOUDOU Moussè</span>
                    </h1>
                    <p class="mt-3 text-xl tracking-tight font-medium text-slate-200/90">Développeur web full‑stack
                        &amp; coordinateur de projet</p>
                    <p class="mt-5 text-slate-400 leading-relaxed">
                        Je conçois des solutions robustes et sur mesure, centrées sur l’expérience utilisateur, pour
                        apporter une vraie valeur aux équipes et aux clients.
                    </p>
                    <div class="mt-8 flex flex-wrap items-center gap-3">
                        <nuxt-link href="#portfolio"
                            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-amber-400/90 text-black ring-1 ring-amber-300 hover:bg-amber-300 transition font-medium group">
                            <Icon name="mdi:sparkles"
                                class="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
                            Voir mes projets
                    </nuxt-link>
                        <nuxt-link href="#a-propos"
                            class="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/5 text-slate-200 ring-1 ring-white/10 hover:bg-white/10 transition">
                            <Icon name="mdi:user" />
                            À propos de moi
                    </nuxt-link>
                    </div>
                    <div class="mt-10 flex flex-wrap gap-3">
                        <span
                            class="text-xs px-3 py-1.5 rounded-full bg-white/5 ring-1 ring-white/10 text-slate-300 hover:bg-white/10 transition">TypeScript</span>
                        <span
                            class="text-xs px-3 py-1.5 rounded-full bg-white/5 ring-1 ring-white/10 text-slate-300 hover:bg-white/10 transition">React
                            &amp; Next.js</span>
                        <span
                            class="text-xs px-3 py-1.5 rounded-full bg-white/5 ring-1 ring-white/10 text-slate-300 hover:bg-white/10 transition">NestJS</span>
                    </div>
                </div>
                <div class="order-1 lg:order-2">
                    <div class="relative">
                        <div
                            class="absolute -inset-4 bg-gradient-to-tr from-amber-400/20 via-white/5 to-transparent rounded-3xl blur-2xl">
                        </div>
                        <div class="relative rounded-3xl overflow-hidden ring-1 ring-white/10 bg-white/5">
                            <img src="/_nuxt/assets/profil1.jpg"
                                alt="Portrait professionnel" class="w-full h-[420px] lg:object-contain object-cover">
                        </div>
                        <div
                            class="absolute -bottom-6 -left-6 p-4 rounded-2xl bg-black/60 ring-1 ring-white/10 backdrop-blur">
                            <div class="flex items-center gap-3">
                                <div
                                    class="h-10 w-10 rounded-lg bg-emerald-400/80 flex items-center justify-center text-black font-semibold ring-1 ring-white/20">
                                    <Icon name="mdi:shield-check" class="h-5 w-5" />
                                </div>
                                <div>
                                    <p class="text-sm font-medium text-slate-200">Projets personnels</p>
                                    <p class="text-xs text-slate-400">+3 projets</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
<template>
    <!-- À propos -->
    <section id="a-propos" class="py-20 border-t border-white/10">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid lg:grid-cols-12 gap-10 items-start">
                <div class="lg:col-span-5">
                    <div class="rounded-2xl overflow-hidden ring-1 ring-white/10 bg-white/5">
                        <img src="/_nuxt/assets/profil2.jpg"
                            alt="Espace de travail minimaliste" class="w-full h-80 object-cover">
                    </div>
                    <div class="grid grid-cols-3 gap-3 mt-4">
                        <div class="p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <p class="text-2xl font-semibold tracking-tight text-slate-100">3+</p>
                            <p class="text-xs text-slate-400 mt-1">Années d’expérience</p>
                        </div>
                        <div class="p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <p class="text-2xl font-semibold tracking-tight text-slate-100">3+</p>
                            <p class="text-xs text-slate-400 mt-1">Projets personnels</p>
                        </div>
                        <div class="p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <p class="text-2xl font-semibold tracking-tight text-slate-100">100%</p>
                            <p class="text-xs text-slate-400 mt-1">Satisfaction</p>
                        </div>
                    </div>
                </div>
                <div class="lg:col-span-7">
                    <h2 class="text-3xl font-semibold tracking-tight text-slate-100">À propos de moi</h2>
                    <p class="mt-4 text-slate-400 leading-relaxed">
                        Passionné par l’optimisation de l’expérience utilisateur et par les architectures web
                        modernes, j’accompagne les équipes de l’idéation au déploiement. Mon approche est
                        pragmatique : livrer vite, proprement, et mesurer l’impact.
                    </p>
                    <div class="mt-6 grid sm:grid-cols-2 gap-4">
                        <div class="p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <div class="flex items-center gap-2">
                                <Icon name="mdi:layers" class="h-4 w-4 text-amber-300" />
                                <p class="text-sm font-medium text-slate-200">Stack &amp; Outils</p>
                            </div>
                            <p class="mt-2 text-sm text-slate-400">TypeScript, PHP, NuxtJS, React, Next.js, NestJS,
                                MySQL, Tailwind, Figma.</p>
                        </div>
                        <div class="p-4 rounded-xl bg-white/5 ring-1 ring-white/10">
                            <div class="flex items-center gap-2">
                                <Icon name="mdi:workflow" class="h-4 w-4 text-amber-300" />
                                <p class="text-sm font-medium text-slate-200">Méthodologie</p>
                            </div>
                            <p class="mt-2 text-sm text-slate-400">Découverte, prototypage, itérations rapides,
                                suivi KPI, documentation.</p>
                        </div>
                    </div>
                    <!-- Compétences clés (accent mis sur les skills) -->
                    <div class="mt-6">
                        <h3 class="text-xl font-semibold tracking-tight text-slate-100">Compétences clés</h3>
                        <div class="mt-4 space-y-3">
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>TypeScript / JavaScript</span><span>88%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[88%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>NestJS</span><span>85%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[85%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>NuxtJS / React / Next.js</span><span>80%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[80%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>Base de données</span><span>70%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[70%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>Laravel / PHP</span><span>69%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[69%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                            <div>
                                <div class="flex items-center justify-between text-xs text-slate-400">
                                    <span>Github</span><span>60%</span>
                                </div>
                                <div class="mt-1 h-2 rounded-full bg-white/5 ring-1 ring-white/10 overflow-hidden">
                                    <div class="h-full w-[60%] bg-gradient-to-r from-amber-400/80 to-amber-300/70">
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <!-- Parcours (diplômes, stages, taf) -->
                    <div class="mt-8">
                        <h3 class="text-xl font-semibold tracking-tight text-slate-100">Parcours</h3>
                        <div class="mt-4 grid sm:grid-cols-2 gap-6">
                            <!-- Diplômes -->
                            <div>
                                <p class="text-sm font-medium text-slate-200">Diplômes</p>
                                <ol class="mt-3 space-y-4">
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Diplôme en programmation
                                                d'application web & mobile - Highfive University
                                            </p>
                                            <p class="text-xs text-slate-400 mt-1">Août 2022 - Décembre 2024</p>
                                        </div>
                                    </li>
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Diplôme en Système
                                                Informatique et Logiciel - LCS - Caboma
                                            </p>
                                            <p class="text-xs text-slate-400 mt-1">Octobre 2019 - Juillet 2022</p>
                                        </div>
                                    </li>
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Baccalauréat C - Bon berger de
                                                Godomey</p>
                                            <p class="text-xs text-slate-400 mt-1">Juillet 2019</p>
                                        </div>
                                    </li>
                                </ol>
                            </div>
                            <!-- Stages & Expériences -->
                            <div>
                                <p class="text-sm font-medium text-slate-200">Stages &amp; Expériences</p>
                                <ol class="mt-3 space-y-4">
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Développeur web FullStack &
                                                Coordinateur de projet - Vipp Digital Service</p>
                                            <p class="text-xs text-slate-400 mt-1">Mars 2025 - Jusqu'à présent</p>
                                        </div>
                                    </li>
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Stagiaire développeur web -
                                                Vipp Digital Service</p>
                                            <p class="text-xs text-slate-400 mt-1">Avril 2023 - Février 2025</p>
                                        </div>
                                    </li>
                                    <li class="flex gap-3">
                                        <div class="mt-1.5 h-2 w-2 rounded-full bg-amber-300"></div>
                                        <div>
                                            <p class="text-sm font-medium text-slate-200">Stagiaire dev junior - Trésor
                                                Public du Bénin</p>
                                            <p class="text-xs text-slate-400 mt-1">Février 2022 - Mai 2022</p>
                                        </div>
                                    </li>
                                </ol>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>
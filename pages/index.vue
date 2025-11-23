<template>
    <div>
        <main class="md:pl-72">
            <HomeFirstPart />
            <HomeSecondPart />
            <HomeThirdPart />
            <HomeFourthPart />
            <HomeFifthPart />
            <footer class="border-t border-white/10 py-8">
                <div
                    class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between text-xs text-slate-500">
                    <span>© <span class="text-slate-300">Koladé ABOUDOU Moussè</span> — Tous droits réservés</span>
                    <span class="uppercase tracking-wide">KM</span>
                </div>
            </footer>
        </main>
    </div>
</template>

<script setup>
useSeoMeta({
  title: "Portfolio - Koladé M. ABOUDOU",
  ogTitle: "Portfolio - Koladé M. ABOUDOU",

  description: "Je suis Koladé Moussè ABOUDOU, Développeur web full-stack & coordinateur de projet.",
  ogDescription: "Je suis Koladé Moussè ABOUDOU, Développeur web full-stack & coordinateur de projet.",

  ogImage: "/profil1.jpg",
  twitterCard: "summary_large_image"
})
</script>

<template>
    <!-- Top bar (mobile) -->
    <header class="sticky top-0 z-30 md:hidden bg-[#0b0f14]/80 backdrop-blur-md border-b border-white/10">
        <div class="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
            <a href="#accueil" class="flex items-center gap-2">
                <div
                    class="h-8 w-8 rounded-md bg-gradient-to-tr from-amber-400 to-amber-200 ring-1 ring-white/30 flex items-center justify-center text-black font-semibold">
                    KM</div>
                <span class="text-slate-100 font-semibold tracking-tight">Kolade Moussè</span>
            </a>
            <a href="#contact"
                class="text-sm inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/50 ring-1 ring-white/10 hover:bg-white/10">
                <Icon name="mdi:send" class="h-3 w-3 text-amber-300 mt-0.5" />
                <span>Contact</span>
            </a>
        </div>
    </header>
</template>
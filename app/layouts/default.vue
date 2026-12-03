<template>
  <div class="scheme-light min-h-screen bg-employee-canvas text-employee-ink md:grid md:grid-cols-[222px_minmax(0,1fr)]">
    <aside class="bg-employee-nav px-5 py-4 text-white md:py-7">
      <NuxtLink
        to="/employees"
        class="flex items-center gap-3 font-semibold"
      >
        <span
          aria-hidden="true"
          class="grid size-8 place-items-center rounded-lg bg-employee-brand text-employee-nav md:size-10"
        >P</span>
        <span>
          <span class="md:hidden">People workspace</span>
          <span class="hidden md:block">People</span>
          <span class="hidden text-sm font-normal text-employee-nav-muted md:block">Employee workspace</span>
        </span>
      </NuxtLink>
      <nav
        aria-label="Dashboard"
        class="mt-7 hidden border-t border-white/15 pt-7 md:block"
      >
        <NuxtLink
          to="/employees"
          class="block rounded-lg bg-employee-nav-active px-3 py-3.5 text-sm font-semibold"
        >
          Employees
        </NuxtLink>
      </nav>
    </aside>
    <div class="min-w-0">
      <header class="hidden h-[69px] items-center justify-between border-b border-employee-border bg-white px-9 text-sm md:flex">
        <strong>People workspace</strong>
        <span class="text-employee-muted">Employee management</span>
      </header>
      <main class="mx-auto max-w-6xl px-5 py-6 md:px-9">
        <slot />
      </main>
    </div>
  </div>
</template>

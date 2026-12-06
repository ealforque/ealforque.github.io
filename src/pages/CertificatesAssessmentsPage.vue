<script setup lang="ts">
import PageHeader from '@/components/PageHeader.vue'
import { professionalCertifications, skillsAssessments } from '@/content/portfolio'
import { useScrollReveal } from '@/composables/useScrollReveal'

useScrollReveal()
</script>

<template>
  <section class="container-page pb-24">
    <PageHeader
      eyebrow="Certificates & Assessments"
      title="Verified certifications and professional assessments."
      subtitle="Professional technology certifications and formal assessments recognizing software engineering capabilities."
    />

    <div class="mt-16">
      <div class="reveal">
        <p class="font-mono text-[11px] uppercase tracking-[0.3em] text-accent/80">
          Assessments
        </p>
        <h2 class="heading mt-3 text-3xl sm:text-4xl">Skills assessments</h2>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-6">
        <article
          v-for="assessment in skillsAssessments"
          :key="assessment.anzscoCode"
          class="reveal ui-weld group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/20 sm:p-8"
        >
          <div
            class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-emerald-400/10 blur-3xl transition group-hover:bg-emerald-400/20"
          />

          <div class="relative">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p class="font-mono text-[11px] uppercase tracking-[0.3em] text-accent/80">
                  Skills Assessment
                </p>
                <h3 class="heading mt-3 text-2xl">{{ assessment.occupation }}</h3>
                <p class="mt-2 font-mono text-xs tracking-wide text-ink-300">
                  ANZSCO {{ assessment.anzscoCode }}
                </p>
              </div>
              <span
                class="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
              >
                <span class="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                {{ assessment.outcome }}
              </span>
            </div>

            <dl class="mt-8 grid gap-x-6 gap-y-5 border-t border-white/10 pt-6 sm:grid-cols-2">
              <div class="sm:col-span-2">
                <dt class="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
                  Skills Assessing Authority
                </dt>
                <dd class="mt-2 text-sm text-ink-100">{{ assessment.assessingAuthority }}</dd>
              </div>
              <div class="sm:col-span-2">
                <dt class="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
                  Assessment Type
                </dt>
                <dd class="mt-2 text-sm text-ink-100">{{ assessment.assessmentType }}</dd>
              </div>
              <div>
                <dt class="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
                  Lodgement Date
                </dt>
                <dd class="mt-2 text-sm text-ink-100">{{ assessment.lodgementDate }}</dd>
              </div>
              <div>
                <dt class="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
                  Outcome Date
                </dt>
                <dd class="mt-2 text-sm text-ink-100">{{ assessment.outcomeDate }}</dd>
              </div>
            </dl>
          </div>
        </article>
      </div>
    </div>

    <div class="reveal mt-24">
      <div>
        <p class="font-mono text-[11px] uppercase tracking-[0.3em] text-accent/80">
          Certifications
        </p>
        <h2 class="heading mt-3 text-3xl sm:text-4xl">Professional certifications</h2>
      </div>

      <div class="mt-8 grid grid-cols-1 gap-6">
      <article
        v-for="certification in professionalCertifications"
        :key="certification.title"
        class="reveal ui-weld group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-white/20 sm:p-8"
      >
        <div
          class="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-accent/15 blur-3xl transition group-hover:bg-accent/25"
        />

        <div class="relative">
          <div class="flex flex-wrap items-start justify-between gap-6">
            <div>
              <p class="font-mono text-[11px] uppercase tracking-[0.3em] text-accent/80">
                Professional Certification
              </p>
              <h3 class="heading mt-3 text-2xl">{{ certification.title }}</h3>
              <p class="mt-2 text-sm text-ink-300">{{ certification.issuer }}</p>
            </div>
            <span class="chip">{{ certification.year }}</span>
          </div>

          <dl class="mt-8 border-t border-white/10 pt-6">
            <dt class="font-mono text-[10px] uppercase tracking-[0.25em] text-ink-400">
              Certification Program
            </dt>
            <dd class="mt-2 text-sm text-ink-100">{{ certification.program }}</dd>
          </dl>
        </div>
      </article>
      </div>
    </div>
  </section>
</template>

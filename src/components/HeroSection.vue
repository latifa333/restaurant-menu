<template>
  <section ref="sectionRef" class="bg-[#E8F0F5] py-24 px-6 md:px-20 font-sans antialiased text-[#1E3B4F] overflow-hidden">
    <div class="max-w-7xl mx-auto">
      
      <div class="flex flex-col items-center text-center mb-24">
        <div class="hero-badge opacity-0 translate-y-4 inline-flex items-center px-6 py-2 border border-[#1E3B4F]/10 rounded-full text-[10px] uppercase tracking-[0.4em] text-[#3B8DB5] mb-12 bg-white/50 backdrop-blur-sm">
          Botanical Gastronomy
        </div>
        
        <h1 class="hero-title opacity-0 translate-y-12 text-7xl md:text-9xl font-serif font-light tracking-tight text-[#0F2C3B] leading-[0.85] mb-14">
          The Poetry of <br/>
          <span class="italic font-normal text-[#E67E40]">Wild Greens</span>
        </h1>

        <div class="hero-button opacity-0 scale-90 relative group">
          <button class="relative w-40 h-40 rounded-full bg-[#0F2C3B] text-[#E8F0F5] text-[11px] font-bold uppercase tracking-[0.2em] flex items-center justify-center transition-all duration-500 hover:scale-105 hover:bg-[#E67E40] shadow-lg">
            <span class="text-center leading-relaxed">
              Find Your<br/>Table
            </span>
          </button>
        </div>
      </div>

      <div class="feature-img-container opacity-0 translate-y-20 relative w-full aspect-[21/9] overflow-hidden rounded-sm border border-[#1E3B4F]/5 grayscale-[0.3] hover:grayscale-0 transition-all duration-1000">
        <img 
          ref="parallaxImg"
          src="https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=2070" 
          alt="Culinary Detail"
          class="w-full h-full object-cover scale-110"
        />
        <div class="absolute inset-0 bg-[#E67E40]/5"></div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-12 gap-20 mt-32 items-start">
        <div class="md:col-span-7 content-left opacity-0 -translate-x-10">
          <div class="inline-block px-5 py-1.5 bg-[#D4E3EA] text-[#3B8DB5] text-[9px] uppercase tracking-[0.3em] mb-10 rounded-sm font-bold">
            Ethos — 01
          </div>
          <h2 class="text-5xl md:text-7xl font-serif font-light text-[#0F2C3B] leading-[1.05] mb-12">
            Plating the <span class="italic text-[#E67E40]">unspoken</span> rhythm of the seasons.
          </h2>
          
          <div class="grid grid-cols-2 gap-10 py-10 border-t border-[#1E3B4F]/10 stats-row opacity-0 translate-y-10">
            <div>
              <p class="text-[10px] text-[#3B8DB5] uppercase tracking-[0.2em] mb-3">Philosophy</p>
              <p class="text-lg font-light text-[#0F2C3B]">Earth to Plate</p>
            </div>
            <div>
              <p class="text-[10px] text-[#3B8DB5] uppercase tracking-[0.2em] mb-3">Awards</p>
              <p class="text-lg font-light text-[#0F2C3B]">Green Star 2026</p>
            </div>
          </div>
        </div>

        <div class="md:col-span-5 relative pt-12 content-right opacity-0 translate-x-10">
          <div class="absolute -top-4 -left-4 w-32 h-32 border-l border-t border-[#E67E40]/30 pointer-events-none decorative-line"></div>
          <img 
            src="https://images.unsplash.com/photo-1547592166-23ac45744acd?q=80&w=2071" 
            alt="Hand-picked Ingredients" 
            class="w-full aspect-[4/5] object-cover rounded-sm shadow-xl"
          />
          <p class="mt-6 text-[10px] uppercase tracking-[0.2em] text-[#3B8DB5] text-right font-medium">
            Spring Collection — Wild Ramps
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const sectionRef = ref(null);
const parallaxImg = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out', duration: 1.5 } });
    
    tl.to('.hero-badge', { opacity: 1, y: 0, delay: 0.2 })
      .to('.hero-title', { opacity: 1, y: 0 }, '-=1.2')
      .to('.hero-button', { opacity: 1, scale: 1, ease: 'back.out(1.7)' }, '-=1');

    gsap.to('.feature-img-container', {
      opacity: 1,
      y: 0,
      duration: 1.2,
      scrollTrigger: {
        trigger: '.feature-img-container',
        start: 'top 85%',
      }
    });

    gsap.to(parallaxImg.value, {
      yPercent: -15,
      ease: 'none',
      scrollTrigger: {
        trigger: '.feature-img-container',
        start: 'top bottom',
        end: 'bottom top',
        scrub: true
      }
    });

    gsap.to('.content-left', {
      opacity: 1,
      x: 0,
      duration: 1.2,
      scrollTrigger: {
        trigger: '.content-left',
        start: 'top 80%',
      }
    });

    gsap.to('.content-right', {
      opacity: 1,
      x: 0,
      duration: 1.2,
      scrollTrigger: {
        trigger: '.content-right',
        start: 'top 80%',
      }
    });

    gsap.to('.stats-row', {
      opacity: 1,
      y: 0,
      duration: 1,
      delay: 0.3,
      scrollTrigger: {
        trigger: '.stats-row',
        start: 'top 90%',
      }
    });

    gsap.from('.decorative-line', {
      width: 0,
      height: 0,
      duration: 1.5,
      ease: 'power3.inOut',
      scrollTrigger: {
        trigger: '.content-right',
        start: 'top 75%',
      }
    });
  }, sectionRef.value);
});
</script>
<template>
  <footer ref="footerRef" class="bg-[#0F2C3B] text-[#E8F0F5] py-20 mt-32 overflow-hidden">
    <div class="max-w-7xl mx-auto px-6 md:px-12">
      <div class="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
        
        <div class="md:col-span-4 footer-column opacity-0 translate-y-8">
          <div class="flex items-center gap-3 mb-6 group">
            <div class="w-8 h-8 bg-[#E67E40] rounded-full flex items-center justify-center text-white text-sm">
              D.
            </div>
            <span class="text-2xl font-serif tracking-tighter">DRIZZLE</span>
          </div>
          <p class="text-[#3B8DB5] text-xs uppercase tracking-[0.2em] leading-relaxed max-w-xs">
            Refining the art of seasonal gastronomy through sustainable sourcing and culinary precision.
          </p>
        </div>
        
        <div class="md:col-span-2 footer-column opacity-0 translate-y-8">
          <h4 class="text-[10px] uppercase tracking-[0.4em] text-[#E67E40] mb-8 font-bold">Service</h4>
          <ul class="space-y-4 text-[11px] uppercase tracking-widest text-[#3B8DB5]">
            <li><span class="block text-[#E8F0F5]/40 mb-1">Mon - Thu</span> 11:00 — 22:00</li>
            <li><span class="block text-[#E8F0F5]/40 mb-1">Fri - Sat</span> 11:00 — 23:00</li>
            <li><span class="block text-[#E8F0F5]/40 mb-1">Sunday</span> 12:00 — 21:00</li>
          </ul>
        </div>
        
        <div class="md:col-span-3 footer-column opacity-0 translate-y-8">
          <h4 class="text-[10px] uppercase tracking-[0.4em] text-[#E67E40] mb-8 font-bold">Inquiries</h4>
          <ul class="space-y-4 text-[11px] uppercase tracking-widest text-[#E8F0F5]">
            <li class="hover:text-[#E67E40] transition-colors cursor-pointer">+1 (555) 123-4567</li>
            <li class="hover:text-[#E67E40] transition-colors cursor-pointer underline underline-offset-4">maison@drizzle.com</li>
            <li class="text-[#3B8DB5]">123 Nordic Way, NYC</li>
          </ul>
        </div>
        
        <div class="md:col-span-3 footer-column opacity-0 translate-y-8">
          <h4 class="text-[10px] uppercase tracking-[0.4em] text-[#E67E40] mb-8 font-bold">Journal</h4>
          <ul class="space-y-4 text-[11px] uppercase tracking-widest text-[#E8F0F5]">
            <li class="hover:translate-x-2 transition-transform duration-300"><a href="#">Instagram</a></li>
            <li class="hover:translate-x-2 transition-transform duration-300"><a href="#">Twitter / X</a></li>
            <li class="hover:translate-x-2 transition-transform duration-300"><a href="#">Facebook</a></li>
          </ul>
        </div>
      </div>
      
      <div class="footer-bottom opacity-0 pt-12 mt-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
        <p class="text-[9px] uppercase tracking-[0.5em] text-[#3B8DB5]">
          &copy; 2026 DRIZZLE MAISON. All rights reserved.
        </p>
        <div class="flex gap-8 text-[9px] uppercase tracking-[0.2em] text-[#3B8DB5]">
          <a href="#" class="hover:text-[#E8F0F5]">Privacy</a>
          <a href="#" class="hover:text-[#E8F0F5]">Terms</a>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const footerRef = ref(null);

onMounted(() => {
  const ctx = gsap.context(() => {
    gsap.to('.footer-column', {
      opacity: 1,
      y: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: footerRef.value,
        start: 'top 85%',
        toggleActions: 'play none none none'
      }
    });

    gsap.to('.footer-bottom', {
      opacity: 1,
      duration: 1.5,
      ease: 'power2.inOut',
      delay: 0.5,
      scrollTrigger: {
        trigger: '.footer-bottom',
        start: 'top 95%',
        toggleActions: 'play none none none'
      }
    });
  }, footerRef.value);
});
</script>
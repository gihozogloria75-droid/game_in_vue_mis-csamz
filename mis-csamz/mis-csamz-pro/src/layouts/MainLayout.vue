<template>
<Navbar />
<router-view />
<Footer />
</template>

<script setup lang="ts">
import Navbar from '../components/common/Navbar.vue';
import Footer from '../components/common/Footer.vue'
</script>

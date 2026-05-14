<template>
  <v-app>
    <v-app-bar color="primary" app>
      <v-app-bar-title>📦 InventoryEdge</v-app-bar-title>
      <v-spacer></v-spacer>
      <v-btn href="/" text>Home</v-btn>
    </v-app-bar>

    <v-main>
      <v-container>
        <router-view></router-view>
      </v-container>
    </v-main>
  </v-app>
</template>

<script setup>
// Aquí irá la lógica global si es necesaria
</script>
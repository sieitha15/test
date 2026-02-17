<template>
  <!-- Top Navbar -->
  <Navbar></Navbar>

  <div class="d-flex">
    <!-- Sidebar -->
    <Sidebar></Sidebar>

    <!-- Main Content -->
    <div class="flex-grow-1 content px-4 py-3">
      <!-- Page Title -->
      <div class="d-flex justify-content-between align-items-center mb-4">
        <h3 class="fw-bold mb-0">Article List</h3>

        <!-- <button class="btn btn-primary">
            <i class="bi bi-plus-lg"></i> New Article
          </button> -->
        <input
          type="text"
          class="form-control w-auto"
          v-model="search"
          placeholder="Search articles..."
          @input="articleStore.fetchAritcles({ search: $event.target.value })"
        />
        <select class="form-select w-auto" v-model="sortDir">
          <option value="desc">Descending</option>
          <option value="asc">Ascending</option>
        </select>
      </div>

      <div class="row g-4">
        <BaseCard :articles="articleStore.articles.value"></BaseCard>
      </div>
    </div>
  </div>
</template>

<script setup>
import Navbar from "@/components/layout/Navbar.vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import { useArticleStore } from "@/stores/articles";
import BaseCard from "@/components/ui/BaseCard.vue";
import { onMounted, ref, watch } from "vue";
const sortDir = ref("desc");
let articleStore = useArticleStore();
let search = ref("");
watch([search, sortDir], ([Search, Sort]) => {
  articleStore.fetchAritcles({
    search: Search,
    sortDir: Sort,
  });
});

onMounted(async () => {
  await articleStore.fetchAritcles({ sortDir: sortDir.value });
});
</script>

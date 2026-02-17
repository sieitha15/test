<template>
  <RouterLink :to="`/Detailpage/${article.id} `" style="text-decoration: none;"
    class="col-md-6 col-lg-4 mb-4"
    v-for="article in articles"
    :key="article.id"
  >
    <div
      class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden article-card transition-all"
    >
      <div class="position-relative">
        <img
          :src="
            article.thumbnail ||
            'https://via.placeholder.com/400x200?text=No+Image'
          "
          class="card-img-top"
          alt="article thumbnail"
          style="height: 400px; object-fit: cover"
        />
        <div class="position-absolute top-0 start-0 m-3">
          <span
            class="badge rounded-pill bg-white text-dark shadow-sm px-3 py-2 fw-medium border"
          >
            {{ article.category?.name || "Uncategorized" }}
          </span>
        </div>
      </div>

      <div class="card-body d-flex flex-column p-4">
        <h5 class="fw-bold mb-3 text-dark article-title">
          {{ article.title }}
        </h5>

        <p class="text-muted small flex-grow-1 mb-4 article-preview">
          {{ article.content }}
        </p>

        <div class="d-flex align-items-center pt-3 border-top mt-auto">
          <img
            :src="
              article.creator?.avatar ||
              'https://ui-avatars.com/api/?name=' + article.creator?.firstName
            "
            class="rounded-circle me-3 border shadow-sm"
            width="40"
            height="40"
            alt="author"
          />
          <div class="small author-details">
            <div class="fw-bold text-dark">
              {{ article.creator?.firstName }} {{ article.creator?.lastName }}
            </div>
            <div class="text-muted">
              {{
                new Date(article.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
              }}
            </div>
          </div>
        </div>
      </div>
    </div>
  </RouterLink>
</template>

<script setup>
const props = defineProps({
  articles: {
    type: Array,
    default: () => [],
  },
});
</script>

<style scoped>
.article-card {
  transition: all 0.3s ease-in-out;
}
.article-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 24px rgba(0, 0, 0, 0.1) !important;
}

.article-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.4;
}

.article-preview {
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  line-height: 1.6;
}

.author-details {
  line-height: 1.2;
}
</style>

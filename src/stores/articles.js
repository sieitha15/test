import api from "@/api/http";
import { ref } from "vue";
export const useArticleStore =
  ("article",
  () => {
    let articles = ref([]);
    let ownArticles = ref([]);
    let pagination = ref({
      totalItems: 0,
      totalPages: 0,
      currentPage: 1,
      itemPerPage: 10,
      hasPreviousPage: false,
      hasNextPage: false,
    });
    let sortDir = ref("");
    async function fetchAritcles({
      search = "",
      sortBy = "createdAt",
      sortDir = "desc",
    } = {}) {
      let res = await api.get("/articles", {
        params: { search, sortBy, sortDir },
      });
 
      
      articles.value = res.data.data.items;
      console.log(articles.value);
    }
    async function fetchOwnAritcles(page, per_page) {
      let res = await api.get(
        `/articles/own/?_page=${page}&_per_page=${per_page}`,
      );
      ownArticles.value = res.data.data.items;
      console.log(ownArticles.value);
      pagination.totalItems = res.data.data.meta.totalItems;
      pagination.totalPages = res.data.data.meta.totalPages;
      pagination.currentPage = res.data.data.meta.currentPage;
    }
    return {
      articles,
      ownArticles,
      fetchAritcles,
      fetchOwnAritcles,
      pagination,
    };
  });

import { defineStore } from "pinia";
import { reactive, ref } from "vue";
import api from "@/api/http";
import { toast } from "vue3-toastify";

let isLoading = ref(false);
export const useCategoryStore = defineStore("category", () => {
  const categories = ref([]);
  let pagination = reactive({
    totalItems: 0,
    totalPages: 0,
    currentPage: 1,
    itemPerPage: 10,
    hasPreviousPage: false,
    hasNextPage: false,
  });
  async function fetchCategory(page, per_page) {
    isLoading.value = true;

    try {
      const res = await api.get(
        `/categories?_page=${page}&_per_page=${per_page}`,
      );
      categories.value = res.data.data.items;
      pagination.totalItems = res.data.data.meta.totalItems;
      pagination.totalPages = res.data.data.meta.totalPages;
      pagination.currentPage = res.data.data.meta.currentPage;
      isLoading.value = false;
    } catch (error) {
      console.error("Fetch Error:", error);
    }
  }

  // async function createCategory(name) {
  //   try {
  //     await api.post("/categories", { name });
  //     toast.success("Create success!");
  //     await fetchCategory();
  //     return true;
  //   } catch (error) {
  //     toast.error("Create success!");
  //     return false;
  //   }
  // }

  // async function updateCategory(id, name) {
  //   try {
  //     await api.put(`/categories/${id}`, { name });
  //     toast.success("Edit success!");
  //     await fetchCategory();
  //     return true;
  //   } catch (error) {
  //     toast.error("Edit success");
  //     return false;
  //   }
  // }

  // async function deleteCategory(id) {
  //   try {
  //     await api.delete(`/categories/${id}`);
  //     toast.info("delete success!");
  //     await fetchCategory();
  //   } catch (error) {
  //     toast.error("Can't delete");
  //   }
  // }

  return {
    fetchCategory,
    categories,
    pagination,
    // createCategory,
    // updateCategory,
    // deleteCategory,
    isLoading,
  };
});

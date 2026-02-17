<template>
  <div>
    <Navbar></Navbar>
    <div class="d-flex">
      <Sidebar></Sidebar>

      <div class="content w-100">
        <h3>Category Page</h3>
        <button class="btn btn-primary" @click="openCreate">
          Add Category
        </button>
        <BaseTable
          :columns="columns"
          :rows="categoryStore.categories"
          @edit="onOpenEdit"
          @delete="openDelete"
          :loading = categoryStore.categories
        ></BaseTable>
        <BasePagination
          :totalpages="categoryStore.pagination.totalPages"
        ></BasePagination>
      </div>
    </div>
    <BaseModal :title="titleModal" v-if="showModal" @close="showModal = false">
      <div class="">
        <label for=""> Category Name </label
        ><input type=" " class="form-control" v-model="name" />
      </div>
      <template #footer>
        <button class="btn btn-primary">Cancel</button
        ><button class="btn btn-danger" @click="handleAction">
          {{ titleBtn }}
        </button>
      </template>
    </BaseModal>
    <!-- modal for create and update -->
    <BaseModal
      title="Delete Category"
      v-if="showModalDelete"
      @close="showModalDelete = false"
    >
      <div>
        <p>Are you sure you want to delete</p>
      </div>
      <template #footer>
        <button class="btn btn-primary">Cancel</button
        ><button class="btn btn-danger" @click="handleDelete">Delete</button>
      </template>
    </BaseModal>
  </div>
</template>

<script setup>
import Navbar from "@/components/layout/Navbar.vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import { useCategoryStore } from "@/stores/category";
import { onMounted, ref } from "vue";
import BasePagination from "@/components/ui/BasePagination.vue";
import BaseTable from "@/components/ui/BaseTable.vue";
import BaseModal from "@/components/ui/BaseModal.vue";
import api from "@/api/http";

let isLoading = ref(false);
let showModalDelete = ref(false);
let titleBtn = ref("Create");
let isEdit = ref(false);
let isDelete = ref(null);
let name = ref("");
let showModal = ref(false);
let titleModal = ref("Create category");
let per_page = ref(10);
let categoryStore = useCategoryStore();
const columns = [
  { label: "id", key: "id" },
  { label: "name", key: "name" },
];
// fetch data from API category
onMounted(async () => {
  await categoryStore.fetchCategory(1, per_page.value);
  console.log(categoryStore.categories);
  console.log(categoryStore.pagination);
});
const handleAction = async () => {
  try {
    if (!isEdit.value) {
      let res = await api.post(`/categories/`, {
        name: name.value,
      });
    } else {
      let res = await api.put(`/categories/${isEdit.value}`, {
        name: name.value,
      });
      isEdit.value = false;
    }
    await categoryStore.fetchCategory(1, per_page.value);
  } catch (e) {
    console.error(e);
  } finally {
    showModal.value = false;
    name.value = "";
  }
};

const openCreate = () => {
  showModal.value = true;
  titleBtn.value = "Create";
  titleModal.value = "Create category";
};

const onOpenEdit = async (id) => {
  showModal.value = true;
  isEdit.value = id;
  titleModal.value = "Update Category";
  titleBtn.value = "Update";
  let res = await api.get(`/categories/${id}`);
  name.value = res.data.data.name;
};

const openDelete = (id) => {
  showModalDelete.value = true;
  isDelete.value = id;
};

// Remove 'isDelete' from the parentheses
const handleDelete = async () => {
  // Now it correctly references the ref('isDelete') defined above

  try {
    await api.delete(`/categories/${isDelete.value}`);
    await categoryStore.fetchCategory(1, per_page.value);
    showModalDelete.value = false;
  } catch (e) {
    console.error(e);
  }
};
</script>

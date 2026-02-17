<template>
  <Navbar />
  <div class="d-flex">
    <Sidebar />
    <main class="flex-grow-1 p-4 bg-light min-vh-100">
      <div class="container card border-0 shadow-sm p-4 rounded-4">
        <div class="d-flex justify-content-between align-items-center mb-4">
          <h4 class="fw-bold m-0">Category List</h4>
          <button
            @click="openFormModal()"
            class="btn btn-primary px-4 rounded-pill"
          >
            <i class="bi bi-plus-lg me-2"></i>Add Category
          </button>
        </div>

        <BaseTable
          :columns="columns"
          :rows="catStore.categories"
          @editArticle="openFormModal"
          @deleteArticle="openDeleteConfirm"
        />
      </div>

      <BaseModal ref="formModalRef">
        <template #title>{{
          isEdit ? "Edit category" : "Add Category"
        }}</template>
        <template #body>
          <div class="mb-3">
            <label class="form-label small text-muted">Category Name</label>
            <input
              type="text"
              v-model="form.name"
              class="form-control"
              placeholder="Fill here"
            />
          </div>
        </template>
        <template #footer>
          <button class="btn btn-light rounded-pill" data-bs-dismiss="modal">
            Cancle
          </button>
          <button @click="handleSave" class="btn btn-primary rounded-pill px-4">
            save
          </button>
        </template>
      </BaseModal>

      <BaseModal ref="deleteModalRef">
        <template #title
          ><span class="text-danger">Comfirm Delete</span></template
        >
        <template #body>
          Are you sure you want to delete
          <strong>{{ selectedCat?.name }}</strong> This one
        </template>
        <template #footer>
          <button class="btn btn-light rounded-pill" data-bs-dismiss="modal">
            No
          </button>
          <button
            @click="handleDelete"
            class="btn btn-danger rounded-pill px-4"
          >
            Yes
          </button>
        </template>
      </BaseModal>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, reactive } from "vue";
import { useCategoryStore } from "@/stores/category";
import BaseTable from "@/components/ui/BaseTable.vue";
import Navbar from "@/components/layout/Navbar.vue";
import Sidebar from "@/components/layout/Sidebar.vue";
import BaseModal from "@/components/ui/BaseModal.vue";

const catStore = useCategoryStore();
const columns = [
  { label: "ID", key: "id" },
  { label: "Category Name", key: "name" },
];

const formModalRef = ref(null);
const deleteModalRef = ref(null);
const isEdit = ref(false);
const selectedCat = ref(null);
const form = reactive({ id: null, name: "" });

onMounted(() => catStore.fetchCategory());

const openFormModal = (item = null) => {
  if (item && item.id) {
    isEdit.value = true;
    form.id = item.id;
    form.name = item.name;
  } else {
    isEdit.value = false;
    form.id = null;
    form.name = "";
  }
  formModalRef.value.show();
};

const handleSave = async () => {
  if (!form.name) return;
  const success = isEdit.value
    ? await catStore.updateCategory(form.id, form.name)
    : await catStore.createCategory(form.name);

  if (success) formModalRef.value.hide();
};

const openDeleteConfirm = (item) => {
  selectedCat.value = item;
  deleteModalRef.value.show();
};

const handleDelete = async () => {
  if (selectedCat.value) {
    await catStore.deleteCategory(selectedCat.value.id);
    deleteModalRef.value.hide();
    selectedCat.value = null;
  }
};
</script>

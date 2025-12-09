<template>
    <div class="mt-4">
        <PageHeader title="Danh sách danh mục" />
        <DataTable :headers="['ID', 'Tên danh mục', 'Mô tả']" :items="categories">
            <template #default="{ item }">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.description }}</td>
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import DataTable from '../../components/DataTable.vue';

const categories = ref([
    { id: 1, name: 'Laptop', description: 'Máy tính xách tay cao cấp' },
    { id: 2, name: 'Phụ kiện', description: 'Chuột, bàn phím, túi...' },
    { id: 3, name: 'Màn hình', description: 'Màn hình rời cho laptop' }
]);
</script>
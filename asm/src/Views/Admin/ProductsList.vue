<template>
    <div class="container">
        <div class="mt-4">
            <PageHeader title="Danh sách sản phẩm" />
            <DataTable :headers="['ID', 'Tên sản phẩm', 'Giá', 'Danh mục']" :items="products">
                <template #default="{ item }">
                    <td>{{ item.id }}</td>
                    <td>{{ item.name }}</td>
                    <td>{{ item.price.toLocaleString('vi-VN') }} ₫</td>
                    <td>{{ item.category }}</td>
                </template>
            </DataTable>
        </div>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import PageHeader from '../../components/HeaderAdmin.vue';
import DataTable from '../../components/DataTable.vue';

const products = ref([
    { id: 1, name: 'Laptop Dell XPS 13', price: 25000000, category: 'Laptop' },
    { id: 2, name: 'MacBook Pro 16"', price: 65000000, category: 'Laptop' },
    { id: 3, name: 'HP Pavilion 15', price: 15000000, category: 'Laptop' }
]);
</script>
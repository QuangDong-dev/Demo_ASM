<template>
    <div class="mt-4">
        <PageHeader title="Danh sách giỏ hàng" />
        <DataTable :headers="['ID Giỏ', 'Khách hàng', 'Số sản phẩm', 'Tổng tiền']" :items="carts">
            <template #default="{ item }">
                <td>{{ item.id }}</td>
                <td>{{ item.customer }}</td>
                <td>{{ item.items }}</td>
                <td>{{ item.total.toLocaleString('vi-VN') }} ₫</td>
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import DataTable from '../../components/DataTable.vue';

const carts = ref([
    { id: 1, customer: 'Nguyễn Văn A', items: 2, total: 40000000 },
    { id: 2, customer: 'Trần Thị B', items: 1, total: 15000000 },
    { id: 3, customer: 'Lê Văn C', items: 3, total: 65000000 }
]);
</script>
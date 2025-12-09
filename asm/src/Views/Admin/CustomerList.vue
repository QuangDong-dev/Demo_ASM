<template>
    <div class="mt-4">
        <PageHeader title="Danh sách khách hàng" />
        <DataTable :headers="['ID', 'Tên khách hàng', 'Email', 'Địa chỉ']" :items="customers">
            <template #default="{ item }">
                <td>{{ item.id }}</td>
                <td>{{ item.name }}</td>
                <td>{{ item.email }}</td>
                <td>{{ item.address }}</td>
            </template>
        </DataTable>
    </div>
</template>

<script setup>
import { ref } from 'vue';
import PageHeader from '../../components/PageHeader.vue';
import DataTable from '../../components/DataTable.vue';

const customers = ref([
    { id: 1, name: 'Nguyễn Văn A', email: 'a@example.com', address: 'Cần Thơ' },
    { id: 2, name: 'Trần Thị B', email: 'b@example.com', address: 'Hà Nội' },
    { id: 3, name: 'Lê Văn C', email: 'c@example.com', address: 'TP.HCM' }
]);
</script>
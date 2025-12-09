<template>
    <div class="table-responsive">
        <table class="table table-striped table-hover align-middle">
            <thead class="table-light">
                <tr>
                    <th v-for="header in headers" :key="header">{{ header }}</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="item in items" :key="item.id">
                    <slot :item="item"></slot>
                    <td>
                        <button class="btn btn-sm btn-primary me-1">Sửa</button>
                        <button class="btn btn-sm btn-danger">Xóa</button>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>  
</template>

<script setup>
defineProps({
    headers: Array,
    items: Array
});
</script>
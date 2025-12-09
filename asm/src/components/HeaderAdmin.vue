<template>
    <div class="container">
        <div class="d-flex justify-content-between align-items-center mb-4">
            <h2 class="h4">{{ title }}</h2>
            <button class="btn btn-success">+ Thêm mới</button>
        </div>
    </div>
</template>

<script setup>
defineProps({
    title: String
});
</script>
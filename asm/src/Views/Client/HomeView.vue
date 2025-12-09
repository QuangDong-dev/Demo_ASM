<script setup>
import Banner from '../../components/Banner.vue';
</script>

<template>
    <div class="container my-5">
        <Banner></Banner>

        <h2 class="text-center mb-4">Sản phẩm nổi bật</h2>
        <div class="row">
            <div class="col-md-3 mb-4" v-for="i in 8" :key="i">
                <div class="card h-100">
                    <img src="https://cdn2.fptshop.com.vn/unsafe/800x0/laptop_gaming_tot_nhat_dau_nam_2025_1_5d236689d5.jpg" class="card-img-top" alt="Product">
                    <div class="card-body d-flex flex-column">
                        <h5 class="card-title">Sản phẩm {{ i }}</h5>
                        <p class="text-danger fw-bold">999.000đ</p>
                        <RouterLink to="/detail" class="btn btn-primary mt-auto">Xem chi tiết</RouterLink>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>

<style scoped></style>
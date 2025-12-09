<script setup lang="ts">
import { RouterLink } from 'vue-router';

</script>

<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
        <div class="container">
            <RouterLink class="navbar-brand fw-bold" to="/">FPoly Shop</RouterLink>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto">
                    <li class="nav-item"><RouterLink class="nav-link" to="/">Trang chủ</RouterLink></li>
                    <li class="nav-item"><RouterLink class="nav-link" to="/product">Sản phẩm</RouterLink></li>
                    <li class="nav-item"><RouterLink class="nav-link" to="/contact">Liên hệ</RouterLink></li>
                </ul>
                <ul class="navbar-nav">
                    <li class="nav-item"><RouterLink class="nav-link" to="/cart"><i class="bi bi-cart"></i> Giỏ
                            hàng (3)</RouterLink></li>
                    <li class="nav-item dropdown">
                        <a class="nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown">
                            Tài khoản
                        </a>
                        <ul class="dropdown-menu">
                            <li><RouterLink class="dropdown-item" to="/login">Đăng nhập</RouterLink></li>
                            <li><RouterLink class="dropdown-item" to="/register">Đăng ký</RouterLink></li>
                        </ul>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
</template>
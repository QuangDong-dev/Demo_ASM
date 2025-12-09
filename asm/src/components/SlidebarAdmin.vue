<template>
    <div class="container">
        <nav class="col-md-3 col-lg-2 d-md-block bg-light sidebar">
            <div class="position-sticky pt-3">
                <h5 class="sidebar-heading px-3">Admin Dashboard</h5>
                <ul class="nav flex-column">
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/products">Danh sách sản phẩm</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/categories">Danh sách danh mục</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/customers">Danh sách khách hàng</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/carts">Danh sách giỏ hàng</RouterLink>
                    </li>
                    <li class="nav-item">
                        <RouterLink class="nav-link" to="/variants">Danh sách biến thể</RouterLink>
                    </li>
                </ul>
            </div>
        </nav>
    </div>
</template>

<style scoped>
.sidebar {
    height: 100vh;
    border-right: 1px solid #dee2e6;
}

.sidebar-heading {
    font-weight: bold;
    color: #495057;
}

.nav-link {
    color: #495057;
}

.nav-link:hover,
.nav-link.router-link-active {
    color: #0d6efd;
    background-color: #f8f9fa;
}
</style>
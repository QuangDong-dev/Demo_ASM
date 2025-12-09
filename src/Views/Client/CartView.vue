<script setup>
</script>

<template>
    <div class="container my-5">
        <h2>Giỏ hàng của bạn</h2>
        <table class="table table-bordered">
            <thead>
                <tr>
                    <th>Hình ảnh</th>
                    <th>Tên sản phẩm</th>
                    <th>Giá</th>
                    <th>Số lượng</th>
                    <th>Thành tiền</th>
                    <th>Xóa</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="i in 3" :key="i">
                    <td><img src="https://cdn2.fptshop.com.vn/unsafe/800x0/laptop_gaming_tot_nhat_dau_nam_2025_1_5d236689d5.jpg" alt="" width="50" height="50"></td>
                    <td>Sản phẩm {{ i }}</td>
                    <td>1.500.000đ</td>
                    <td><input type="number" class="form-control w-50" value="1"></td>
                    <td>1.500.000đ</td>
                    <td><button class="btn btn-danger">X</button></td>
                </tr>
            </tbody>
        </table>
        <div class="text-end">
            <h4>Tổng tiền: <span class="text-danger">4.500.000đ</span></h4>
            <button class="btn btn-success btn-lg">Thanh toán</button>
        </div>
    </div>
</template>

<style scoped></style>
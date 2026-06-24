# Brief — Chi tiêu gia đình

**App:** expense-demo  
**Đối tượng:** Gia đình muốn theo dõi chi tiêu hàng ngày

## User stories

1. **Xem danh sách** — Given đã có khoản chi, When mở app, Then thấy danh sách và tổng tháng
2. **Thêm chi tiêu** — Given form trống, When nhập tên + số tiền, Then khoản mới xuất hiện
3. **Xóa chi tiêu** — Given có khoản chi, When bấm xóa, Then khoản biến mất khỏi danh sách

## Entities

- `Expense`: id, name, amount, createdAt

## Màn hình

- Trang chủ: danh sách + form thêm + tổng tháng

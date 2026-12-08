-- Món ăn có trạng thái hiển thị giống FAQ/Media, để ẩn khỏi public mà không xoá.
ALTER TABLE `cuisines` ADD COLUMN `is_active` BOOLEAN NOT NULL DEFAULT true;

DROP INDEX `cuisines_sort_order_idx` ON `cuisines`;
CREATE INDEX `cuisines_is_active_sort_order_idx` ON `cuisines`(`is_active`, `sort_order`);

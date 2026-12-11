/**
 * Dữ liệu ảnh gọn để chọn ảnh bìa trong admin (datalist cũ → picker).
 * Không chứa metadata nặng; chỉ đủ cho thumbnail, tiêu đề và giá trị URL.
 */
export type MediaImageOption = {
  id: number;
  url: string;
  thumbnailUrl: string | null;
  title: string | null;
  alt: string | null;
};

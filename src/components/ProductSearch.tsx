import { useSelector } from "react-redux";
import type { RootState } from "../app/store";

interface Props {
  keyword: string;
  categoryId: string;
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
}

export default function ProductSearch({
  keyword,
  categoryId,
  onKeywordChange,
  onCategoryChange,
}: Props) {
  const categories = useSelector(
    (state: RootState) => state.categories.items
  );

  return (
    <div style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Tìm theo tên sản phẩm"
        value={keyword}
        onChange={(e) => onKeywordChange(e.target.value)}
        style={{ marginRight: "10px" }}
      />

      <select
        value={categoryId}
        onChange={(e) => onCategoryChange(e.target.value)}
      >
        <option value="">-- Tất cả loại --</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  );
}

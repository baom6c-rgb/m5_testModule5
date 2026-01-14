import * as yup from "yup";

export interface ProductFormValues {
  id: string;
  name: string;
  importDate: string;
  quantity: number;
  categoryId: string;
}

export const productSchema: yup.ObjectSchema<ProductFormValues> = yup.object({
  id: yup.string().required(),

  name: yup
    .string()
    .required("Tên sản phẩm bắt buộc")
    .max(100, "Tên sản phẩm không quá 100 ký tự"),

  importDate: yup
    .string()
    .required("Ngày nhập bắt buộc")
    .test(
      "not-future",
      "Ngày nhập không được lớn hơn ngày hiện tại",
      (value) => !!value && new Date(value) <= new Date()
    ),

  quantity: yup
    .number()
    .typeError("Số lượng phải là số")
    .integer("Số lượng phải là số nguyên")
    .min(1, "Số lượng phải lớn hơn 0")
    .required("Số lượng bắt buộc"),

  categoryId: yup.string().required("Vui lòng chọn loại sản phẩm"),
});

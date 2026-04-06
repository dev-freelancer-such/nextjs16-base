import { toast } from "sonner";

const STATUS_ERRORS = new Map([
  [400, "Dữ liệu không hợp lệ"],
  [401, "Không có quyền truy cập"],
  [403, "Bị cấm truy cập"],
  [404, "Không tìm thấy tài nguyên"],
  [422, "Dữ liệu không đúng định dạng"],
  [500, "Lỗi máy chủ nội bộ"],
]);

const isNetworkError = (err: unknown): boolean => {
  const e = err as { code?: string; message?: string };
  return e?.code === "NETWORK_ERROR" || !!e?.message?.includes("Network");
};

const getErrorTitle = (err: unknown): string => {
  const e = err as { response?: { status?: number } };
  if (e?.response?.status) {
    return (
      STATUS_ERRORS.get(e.response.status) || `Lỗi HTTP ${e.response.status}`
    );
  }
  return isNetworkError(err) ? "Lỗi kết nối mạng" : "Lỗi không xác định";
};

const getErrorMessage = (err: unknown): { message: string; title: string } => {
  const e = err as { response?: { data?: { message?: string } } };
  let message = e.response?.data?.message || "Đã xảy ra lỗi không xác định";

  if (typeof message === "string") {
    message = message
      .replace(/^"|"$/g, "")
      .replace(/\\"/g, '"')
      .replace(/\n/g, "")
      .replace(/\\n/g, "")
      .trim();
  }

  return {
    message,
    title: "Lỗi: " + getErrorTitle(err),
  };
};

export const handleError = (err: unknown, enableFlashMessageError: string) => {
  if (isNetworkError(err)) {
    toast.error("Lỗi kết nối mạng", {
      description: "Vui lòng kiểm tra kết nối mạng",
    });
    return;
  }
  const { title, message } = getErrorMessage(err);
  toast.error(title, {
    description: enableFlashMessageError || message,
  });
};

export const handleSuccess = (enableFlashMessageSuccess: string) => {
  if (enableFlashMessageSuccess) {
    toast.success("Thành công", {
      description: enableFlashMessageSuccess,
    });
  }
};

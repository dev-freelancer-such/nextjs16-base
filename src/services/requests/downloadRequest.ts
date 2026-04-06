import { RequestOptionsInterface } from "@/models/common.model";
import axiosInstance from "@/services/base/axiosInstance";
import webStorageClient from "@/utils/webStorageClient";
import { handleError, handleSuccess } from "./common";

export const downloadRequest = async (
  url: string,
  options?: RequestOptionsInterface & {
    filename?: string;
  }
): Promise<void> => {
  const {
    setIsLoading,
    params: optionParams,
    enableFlashMessageSuccess = "",
    enableFlashMessageError = "",
    filename,
  } = options || {};

  try {
    // Prepare request config
    const tokenClient = webStorageClient.getToken();
    const params = { ...optionParams };

    const headers: Record<string, string> = {
      Accept: "application/octet-stream",
    };

    if (tokenClient) {
      headers.Authorization = tokenClient;
    }

    // Make request with responseType: 'blob' for file downloads
    const response = await axiosInstance.get(url, {
      params,
      headers,
      responseType: "blob",
    });

    // Get filename from response headers or use provided filename
    let downloadFilename = filename || "download";
    const disposition = response.headers["content-disposition"];
    if (disposition) {
      const filenameMatch = disposition.match(/filename="([^"]*)"/);
      if (filenameMatch) {
        downloadFilename = filenameMatch[1];
      }
    }

    // Create blob and download
    const blob = new Blob([response.data]);
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);

    // Handle success
    handleSuccess(enableFlashMessageSuccess);
  } catch (err: any) {
    // Handle error
    handleError(err, enableFlashMessageError);
    throw err;
  } finally {
    // Cleanup
    setIsLoading?.(false);
  }
};

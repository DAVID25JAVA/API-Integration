import axios from "axios";

const API = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://fakestoreapi.com",
  timeout: 8000,
});

// ***************
// MAIN API METHOD
// ***************
export const apiRequest = async ({ method = "", route, data = {}, params = {} }) => {
  try {
    const response = await API({
      method,
      url: route,
      data,
      params,
    });

    return { success: true, data: response.data };
  } catch (error) {
    return {
      success: false,
      message: error?.response?.data?.message || error?.message || "API Error",
    };
  }
};

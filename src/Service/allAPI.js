import axiosConfig from "./axiosConfig";
import { BaseUrl, expenseUrl } from "./baseURL";

export const createCommunity = async (reqBody) => {
    return axiosConfig('Post',`${BaseUrl}/community`,reqBody)
}

export const getCommunity = () => {
    return axiosConfig('Get',`${BaseUrl}/community`,"")
}
export const deleteCommunity = (id) => {
    return axiosConfig('Delete',`${BaseUrl}/community/${id}`,{})
}
export const updateCommunity = (id,reqBody) => {
    return axiosConfig("Put", `${BaseUrl}/community/${id}`, reqBody)
}
export const createExpense = (reqBody) => {
    return axiosConfig("Post", `${BaseUrl}/expenses`, reqBody)
}
export const getExpense = () => {
    return axiosConfig("Get", `${BaseUrl}/expenses`, "")
}
export const deleteExpense = (id) => {
    return axiosConfig("Delete", `${BaseUrl}/expenses/${id}`, {})
}

export const updateExpense = (id, reqBody) => {
    return axiosConfig("Put", `${BaseUrl}/expenses/${id}`, reqBody)
}

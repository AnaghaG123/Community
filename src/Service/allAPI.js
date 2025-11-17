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
    return axiosConfig("Post", `${expenseUrl}/expenses`, reqBody)
}
export const getExpense = () => {
    return axiosConfig("Get", `${expenseUrl}/expenses`, "")
}
export const deleteExpense = (id) => {
    return axiosConfig("Delete", `${expenseUrl}/expenses/${id}`, {})
}

export const updateExpense = (id, reqBody) => {
    return axiosConfig("Put", `${expenseUrl}/expenses/${id}`, reqBody)
}

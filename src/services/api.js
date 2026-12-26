import axios from 'axios';

const API_BASE_URL = 'http://localhost:8090/api'; // This is my backend API URL

// create an Axios instance with default configuration
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add token to request headers if available. 
// Whenever a user is connected, the token is collected and stored in localStorage. 
// This interceptor will add the token to every request made using this Axios instance.
api.interceptors.request.use(
    async (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// api methods
export const apiService = {

    // *** AUTHENTICATION MANAGEMENT ***
    // saves token and roles to localStorage, which effectively logs the user in
    saveAuthData: (token, roles) => {
        localStorage.setItem('token', token);
        localStorage.setItem('roles', JSON.stringify(roles));
    },

    // removes token and roles from localStorage, which effectively logs the user out
    logout: () => {
        localStorage.removeItem('token');
        localStorage.removeItem('roles');
    },

    // returns true if user has the specified role, false otherwise
    hasRole: (role) => {
        const roles = localStorage.getItem('roles');
        return roles ? JSON.parse(roles).includes(role) : false;
    },

    // returns true if token exists, false otherwise
    isAuthenticated: () => {
        return localStorage.getItem('token') !== null;
    },

    // checks if the user is admin by checking if he has the 'ADMIN' role
    isAdmin: () => {
        const roles = localStorage.getItem('roles');
        return roles ? JSON.parse(roles).includes('ADMIN') : false;
    },

    // checks if the user is a regular user by checking if he has the 'CUSTOMER' role
    isCustomer: () => {
        return this.hasRole('CUSTOMER');
    },

    // checks if the user is an auditor by checking if he has the 'AUDITOR' role
    isAuditor: () => {
        const roles = localStorage.getItem('roles');
        return roles ? JSON.parse(roles).includes('AUDITOR') : false;
    },

    // *** PROFILE MANAGEMENT ***
    // login method that sends a POST request to the backend API with the user's credentials
    login: (body) => {
        return api.post('/auth/login', body);
    },

    // register method that sends a POST request to the backend API with the user's registration data
    register: (body) => {
        return api.post('/auth/register', body);
    },

    // forget password method that sends a POST request to the backend API with the user's email
    forgetPassword: (body) => {
        return api.post('/auth/forgot-password', body);
    },

    // reset password method that sends a POST request to the backend API with the user's new password and reset token
    resetPassword: (body) => {
        return api.post('/auth/reset-password', body);
    },

    // get my profile method that sends a GET request to the backend API to retrieve the user's profile data
    getMyProfile: () => {
        return api.get('/users/me');
    },

    // update profile method that sends a PUT request to the backend API with the user's updated profile data
    // Marco: remember to add this method in the backend controller and service, and also add the route in the backend router
    updateProfile: (body) => {
        return api.put('/users/me', body);
    },

    // update password method that sends a PUT request to the backend API with the user's old and new passwords
    updatePassword: (oldPassword, newPassword) => {
        return api.put('/users/update-password', { oldPassword, newPassword });
    },

    // upload profile picture method that sends a PUT request to the backend API with the user's new profile picture
    uploadProfilePicture: (file) => {
        const formData = new FormData();
        formData.append('file', file);

        return api.put('/users/profile-picture', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },

    // *** ACCOUNT MANAGEMENT ***
    // Account management methods for admin users
    getMyAccounts: () => {
        return api.get('/accounts/me');
    },

    // makeTransfer method that sends a POST request to the backend API with the transfer details
    makeTransfer: (transferData) => {
        return api.post('/transactions', transferData);
    },

    // makeDeposit method that sends a POST request to the backend API with the deposit details
    makeDeposit: (depositData) => {
        return api.post('/transactions', depositData);
    },

    // getTransactions method that sends a GET request to the backend API to retrieve transactions for a specific account
    getTransactions: (accountNumber, page = 0, size = 10) => {
        return api.get(`/transactions/${accountNumber}?page=${page}&size=${size}`);
    },

    // *** AUDIT MANAGEMENT ***
    // getSystemStats method that sends a GET request to the backend API to retrieve system statistics
    getSystemLogs: () => {
        return api.get('/audit/totals');
    },

    // findUserByEmail method that sends a GET request to the backend API to find a user by their email
    findUserByEmail: (email) => {
        return api.get(`/audit/users?email=${email}`);
    },

    // findAccountByAccountNumber method that sends a GET request to the backend API to find an account by its account number
    findAccountByAccountNumber: (accountNumber) => {
        return api.get(`/audit/accounts?accountNumber=${accountNumber}`);
    },

    // getTransactionsByAccountNumber method that sends a GET request to the backend API to retrieve transactions for a specific account
    getTransactionsByAccountNumber: (accountNumber) => {
        return api.get(`/audit/transactions/by-account?accountNumber=${accountNumber}`);
    },

    // getTransactionById method that sends a GET request to the backend API to retrieve a transaction by its ID
    getTransactionById: (id) => {
        return api.get(`/audit/transactions/by-id?id=${id}`);
    }

}
export default api;


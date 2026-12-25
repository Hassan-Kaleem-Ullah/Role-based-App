import axios from 'axios';

export async function registerUser(userData) {

    const response = await axios.post(
        '/api/auth/register',
        userData
    )

    return response.data;
}

export async function loginUser(userData) {

    const response = await axios.post(
        '/api/auth/login',
        userData,
        {withCredentials: true}
    )

    return response.data;

}
import axios from 'axios';


const api_url = import.meta.env.VITE_API_URL;
export const signin = async (payload : any) => {
    try {
        // Make API request to authenticate user

        // const response = await axios.post(api_url + 'token/', payload);
        const response = await axios.post('/api/token/', payload);
        // console.log(response , "response");
        const { access } = response.data;
        // console.log(access , "access");
        localStorage.setItem('authToken', access);
        sessionStorage.setItem('authToken', access);
        if (access) localStorage.setItem('user', payload.username);
        return response.data;
    } catch (error) {
        console.error(error);
        // return error.response;
    }
    
   

};

export const logout = () => {
    try {
        
        localStorage.removeItem('authToken');
        sessionStorage.removeItem('authToken');
        localStorage.removeItem('user');

    } catch (error) {
        console.error(error);
    }
};

export const isAuthenticated = () => {
    return localStorage.getItem('authToken') || sessionStorage.getItem('authToken');
};

export const getDevices = async () => {
    try {
        const token = (localStorage.getItem('authToken') || sessionStorage.getItem('authToken'))?.replace(/['"]/g, '');
        // console.log(token);
        // let response = await axios.get(api_url + 'devices/', {
        let response = await axios.get('/api/devices/', {
        // const response = await axios.get('/api/data', {
        // const response = await axios.get('/api/device/register', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });   
        // console.log(response.data);
        const devices = response.data;
        let devicesData = [];
        for (let i = 0; i < devices.length; i++) {
            const data = await getDevicesData(devices[i].device_id);
            devicesData.push(...data);
        }
        // console.log(devicesData);
        return devicesData;

    } catch (error) {
        console.error(error);
    }

};
export const getDevicesData = async (deviceId : String ) => {
    try {
        const token = (localStorage.getItem('authToken') || sessionStorage.getItem('authToken'))?.replace(/['"]/g, '');
        // console.log(token);
        // const response = await axios.get(api_url + 'devices/' + deviceId + '/data/', {
        const response = await axios.get('/api/devices/' + deviceId + '/data/', {
        // const response = await axios.get('/api/data', {
        // const response = await axios.get('/api/device/register', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });   
        // console.log(response.data);
        return response.data;

    } catch (error) {
        console.error(error);
    }

};
export const getProfile = async () => {
    try {
        const token = (localStorage.getItem('authToken') || sessionStorage.getItem('authToken'))?.replace(/['"]/g, '');
        
        const response = await axios.get('/api/profile/', {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        });   
        return response.data.consumption_threshold;

    } catch (error) {
        console.error(error);
    }

};

export const setProfile = async (threshold : string) => {
    try {
        const token = (localStorage.getItem('authToken') || sessionStorage.getItem('authToken'))?.replace(/['"]/g, '');
        
        const response = await axios.patch('/api/profile/', 
            { consumption_threshold: parseFloat(threshold) },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                }
            }
        );   
        return response.data;

    } catch (error) {
        console.error(error);
    }

};

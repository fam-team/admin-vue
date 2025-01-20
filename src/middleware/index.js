import { useUser } from '@/stores/user';

const authMiddleware = async (to, from) => {
    let token = window.localStorage.getItem('token');
    let expiration = window.localStorage.getItem('expiration');
    let now = new Date().getTime();

    if (!token || token == null) {
        window.localStorage.clear();
        return { path: '/login' };
    } else if (!expiration || now > expiration) {
        window.localStorage.clear();
        return { path: '/login' };
    } else {
        const userStore = useUser();
        await userStore.getMe();
    }
};

const unAuthMiddleware = (to, from) => {
    let authPages = ['/login', '/register'];

    if (authPages.includes(to.path)) {
        let token = window.localStorage.getItem('token');
        let expiration = window.localStorage.getItem('expiration');
        let now = new Date().getTime();

        if (token) {
            return { path: '/' };
        } else if (now < expiration) {
            return { path: '/' };
        }
    }
};

export { authMiddleware, unAuthMiddleware };

import { GoogleLogin } from '@react-oauth/google';

<GoogleLogin
    onSuccess={(credentialResponse) => {
        const token = credentialResponse.credential; // chính là id_token

        // gọi API backend /auth/google-login với token này
        fetch('/api/auth/google-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ id_token: token })
        })
    }}
    onError={() => {
        console.log('Login Failed');
    }}
/>

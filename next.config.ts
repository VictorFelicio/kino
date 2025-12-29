import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
    /* config options here */
    async redirects() {
        return [
            {
                source: '/',
                destination: '/catalog',
                permanent: true,
            },
        ];
    },
    images: {
        remotePatterns: [{ protocol: 'https', hostname: 'image.tmdb.org', port: '' }],
    },
};

export default nextConfig;

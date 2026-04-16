import 'dotenv/config';
export default {
    expo: {
        name: 'BeritaApp',
        extra: {
            apiBaseUrl: process.env.NEWS_API_BASE_URL,
            apiKey: process.env.NEWS_API_KEY,
        },
    },
};
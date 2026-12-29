// Project ID dan nama dataset bersifat publik, jadi aman ditulis sebagai nilai default.
export const projectId = import.meta.env.VITE_SANITY_PROJECT_ID || 'e2grc3kx';
export const dataset = import.meta.env.VITE_SANITY_DATASET || 'production';
export const apiVersion = '2025-02-19';
export const adminPath = '/zaqlyneroth';
export const studioPath = `${adminPath}/studio`;

import axios from 'axios';

const API_KEY = '56163267-d67680dfcd9b48fc177fcac91';

export async function getImagesByQuery(query, currentPage) {
  const response = await axios
    .get('https://pixabay.com/api/', {
      params: {
        key: API_KEY,
        q: query,
        image_type: 'photo',
        orientation: 'horizontal',
        safesearch: true,
        page:currentPage,
        per_page: 15,
      },
    });
    return response.data;
}



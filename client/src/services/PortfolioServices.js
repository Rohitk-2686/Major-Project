const baseURL = 'http://localhost:5000/api/shares/'
const getAuthHeaders = () => {
    const token = localStorage.getItem('authToken');
    return token
      ? {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        }
      : { 'Content-Type': 'application/json' };
}

export const getHeldShares = () => {
    return fetch(baseURL, {
        headers: getAuthHeaders()
    })
    .then(res => res.json())
}

export const postNewShareAdd = (payload) => {
    return fetch(baseURL, {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: getAuthHeaders()
    })
    .then(res => res.json())
}

export const editCurrentSharesDB = (id, payload) => {
    return fetch(baseURL + id, {
        method: 'PUT',
        body: JSON.stringify(payload),
        headers: getAuthHeaders()
    })
    .then(res => res.json())
}


export const deleteShares = (id) => {
    return fetch(baseURL + id, {
        method: 'DELETE',
        headers: getAuthHeaders()
    })
}



import axios from 'axios'

const pending = new Map()

function fetchRecord(url) {
  if (!pending.has(url)) {
    const request = axios.get(url, { timeout: 15000 })
      .catch(error => {
        throw new Error(error.response?.data?.error || 'Could not reach the record collection. Please try again.')
      })
      .finally(() => pending.delete(url))
    pending.set(url, request)
  }
  return pending.get(url)
}

export function fetchFromDiscogs() {
  return fetchRecord('/api/records')
}

export async function fetchReleaseData(id) {
  const response = await fetchRecord(`/api/records/${encodeURIComponent(id)}`)
  return response.data
}

export async function fetchLastFmData(){
    try{
        const response = await axios.get('http://localhost:3000/api/lastfm')
        return response
    }catch(error){
        console.error("error fetching LastFM data", error); 
        throw error;

    }
  };

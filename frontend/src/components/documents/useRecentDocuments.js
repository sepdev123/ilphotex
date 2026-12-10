import { useEffect, useState } from 'react';
import api from '../../utils/api';

export default function useRecentDocuments() {
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    api.get('/recent-documents')
      .then(({ data }) => {
        if (active) {
          setDocuments(data.documents || []);
          setError('');
        }
      })
      .catch((requestError) => {
        if (active) setError(requestError.response?.data?.message || 'Recent Documents are temporarily unavailable.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, []);

  return { documents, loading, error };
}

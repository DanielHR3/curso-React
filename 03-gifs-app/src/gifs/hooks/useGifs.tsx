import { useRef, useState } from 'react';
import { getGifsByQuery } from '../actions/get-gifs-by-query.action';
import type { Gif } from '../interfaces/gif.interface';

export const useGifs = () => {
  const [previousTerms, setPreviousTerms] = useState<string[]>([]);
    const [gifs, setGifs] = useState<Gif[]>([]);

    const gifsCache = useRef<Record<string, Gif[]>>({});

    const handleTermClicked = async (term: string) => {
      if (gifsCache.current[term]) {
        setGifs(gifsCache.current[term]);
        return;
      }
    };

    const handleSearch = async (raw: string = "") => {
      if (!raw.trim()) return;

      const query = raw.trim().toLowerCase();
      if (previousTerms.includes(query)) return;

      setPreviousTerms((prev) => [query, ...prev].slice(0, 8));

        const gifs = await getGifsByQuery(query);
        setGifs(gifs);
        gifsCache.current[query] = gifs;
    };




    return {
        //Properties
        gifs,

        // Methods
        handleSearch,
        handleTermClicked,
        previousTerms,

    }
}

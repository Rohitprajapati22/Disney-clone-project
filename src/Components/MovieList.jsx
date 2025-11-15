import React, { useEffect, useRef, useState } from 'react';
import GlobalApi from '../Services/GlobalApi';
import MovieCard from './MovieCard';
import { IoChevronBackOutline, IoChevronForwardOutline } from 'react-icons/io5';
import HrMovieCard from './HrMovieCard';

function MovieList({ genreId, index_ }) {
    const [movieList, setMovieList] = useState([]);
    const elementRef = useRef(null);

    useEffect(() => {
        getMovieByGenreId();
    }, []);

    const getMovieByGenreId = () => {
        GlobalApi.getMovieByGenreId(genreId).then(resp => {
            setMovieList(resp.data.results);
        });
    };

    const slideRight = (element) => {
        element.scrollLeft += 500;
    };

    const slideLeft = (element) => {
        element.scrollLeft -= 500;
    };

    return (
        <div className='relative'>

            {/* LEFT BUTTON */}
            <IoChevronBackOutline onClick={() => slideLeft(elementRef.current)} className={`text-[50px] text-white p-2 z-10 cursor-pointer hidden md:block  absolute left-0 top-1/2 -translate-y-1/2`} />

            {/* MOVIE SCROLLER */}
            <div ref={elementRef} className='flex overflow-x-auto gap-8 scrollbar-none scroll-smooth pt-4 px-3 pb-4'>
                {movieList.map((item) =>
                    index_ % 3 === 0 ? <HrMovieCard key={item.id} movie={item} /> : <MovieCard key={item.id} movie={item} />
                )}
            </div>

            {/* RIGHT BUTTON */}
            <IoChevronForwardOutline onClick={() => slideRight(elementRef.current)} className={`text-[50px] text-white p-2 z-10 cursor-pointer hidden md:block  absolute right-0 top-1/2 -translate-y-1/2`} />
        </div>
    );
}

export default MovieList;

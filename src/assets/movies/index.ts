import { MovieAsset, MovieAssets } from '@/types'

export const nowShowingMovies: MovieAssets = {
    avengers: {
        id: 'avengers',
        title: 'Avengers: Endgame',
        poster: '/images/NowShowing/Avengers_poster.jpg',
        genre: ['Adventure', 'Drama'],
        duration: 181,
        rating: '13+'
    },
    ballerina: {
        id: 'ballerina',
        title: 'Ballerina',
        poster: '/images/NowShowing/Ballerina_poster.jpg',
        genre: ['Action', 'Criminal'],
        duration: 125,
        rating: '17+'
    },
    conjuring: {
        id: 'the_conjuring',
        title: 'The Conjuring',
        poster: '/images/NowShowing/Conjuring_poster.jpg',
        genre: ['Horror', 'Thriller'],
        duration: 125,
        rating: '17+'
    },
    driftingHome: {
        id: 'drifting_home',
        title: 'Drifting Home',
        poster: '/images/NowShowing/Drifting_Home_Poster.jpg',
        genre: ['Adventure', 'Drama'],
        duration: 120,
        rating: '13+'
    },
    johnWick: {
        id: 'john_wick',
        title: 'John Wick',
        poster: '/images/NowShowing/John_wick_poster.jpg',
        genre: ['Action', 'Thriller'],
        duration: 101,
        rating: '17+'
    },
    limaCm: {
        id: 'lima_cm',
        title: '5 CM',
        poster: '/images/NowShowing/Lima_cm_poster.jpg',
        genre: ['Adventure', 'Drama'],
        duration: 125,
        rating: '13+'
    },
    mufasa: {
        id: 'mufasa',
        title: 'Mufasa: The Lion King',
        poster: '/images/NowShowing/Mufasa_poster.jpg',
        genre: ['Adventure', 'Animation', 'Musical'],
        duration: 118,
        rating: 'G'
    },
    paranormalActivity: {
        id: 'paranormal_activity',
        title: 'Paranormal Activity',
        poster: '/images/NowShowing/Paranormal_activity_poster.jpg',
        genre: ['Horror', 'Thriller'],
        duration: 86,
        rating: '17+'
    },
    pengabdiSetan: {
        id: 'pengabdi_setan',
        title: 'Pengabdi Setan',
        poster: '/images/NowShowing/Pengabdi_Setan_poster.jpg',
        genre: ['Horror', 'Thriller'],
        duration: 107,
        rating: '17+'
    },
    spyFamily: {
        id: 'spy_x_family',
        title: 'Spy X Family Code: White',
        poster: '/images/NowShowing/Spy_X_Family_poster.jpg',
        genre: ['Action', 'Animation', 'Comedy'],
        duration: 110,
        rating: '11+'
    },
    stampede: {
        id: 'stampede',
        title: 'One Piece: Stampede',
        poster: '/images/NowShowing/Stampede_poster.jpg',
        genre: ['Adventure', 'Animation', 'Drama'],
        duration: 101,
        rating: '14+'
    },
    terrifier: {
        id: 'terrifier',
        title: 'Terrifier 3',
        poster: '/images/NowShowing/Terrifier_poster.jpg',
        genre: ['Horror', 'Thriller'],
        duration: 125,
        rating: '21+'
    }
}

export const getMovieById = (id: string): MovieAsset | undefined => {
    return Object.values(nowShowingMovies).find(movie => movie.id === id);
} 

export const getMoviesByGenre = (genre: string): MovieAsset[] => {
    return Object.values(nowShowingMovies).filter(movie => 
        movie.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    )
}

export const getAllMovies = (): MovieAsset[] => {
    return Object.values(nowShowingMovies);
}

export const comingSoonMovies: MovieAssets = {
    avatarCs: {
        id: 'avatar',
        title: 'Avatar 3',
        poster: '/images/ComingSoon/Avatar_cs.jpg',
        genre: ['Adventure', 'Animation']
    },
    exorcism: {
        id: 'exorcism',
        title: 'Exorcism',
        poster: '/images/ComingSoon/Exorcism_poster.jpg',
        genre: ['Horror', 'Thriller']
    },
    demonSlayer: {
        id: 'demon_slayer',
        title: 'Kimetsu no Yaiba',
        poster: '/images/ComingSoon/KimetsuNoYaiba_poster.png',
        genre: ['Animation', 'Fiction']
    },
    materialists: {
        id: 'materialists',
        title: 'Materialists',
        poster: '/images/ComingSoon/Materialists_poster.jpg',
        genre: ['Drama', 'Romance']
    },
    nowYouSeeMe: {
        id: 'now_you_see_me',
        title: 'Now You See Me 3',
        poster: '/images/ComingSoon/Now_You_See_Me_cs.jpeg',
        genre: ['Drama']
    },
    pamali: {
        id: 'pamali',
        title: 'Pamali',
        poster: '/images/ComingSoon/Pamali_poster.jpg',
        genre: ['Horror', 'Thriller']
    },
    theLife: {
        id: 'the life', 
        title: 'The Life of Chuck',
        poster: '/images/ComingSoon/TheLife_poster.jpg',
        genre: ['Adventure', 'Drama']
    },
    wakanda: {
        id: 'wakanda',
        title: 'Wakanda',
        poster: '/images/ComingSoon/Wakanda_poster.jpg',
        genre: ['Animation']
    },
    wicked_2: {
        id: 'wicked_2',
        title: 'Wicked 2',
        poster: '/images/ComingSoon/Wicked_2_cs.jpg',
        genre: ['Drama', 'Musical']
    }
}

export const getComingSoonMovieById = (id: string): MovieAsset | undefined => {
    return Object.values(comingSoonMovies).find(movie => movie.id === id);
} 

export const getComingSoonMoviesByGenre = (genre: string): MovieAsset[] => {
    return Object.values(comingSoonMovies).filter(movie => 
        movie.genre.some(g => g.toLowerCase() === genre.toLowerCase())
    )
}

export const getComingSoonAllMovies = (): MovieAsset[] => {
    return Object.values(comingSoonMovies);
}
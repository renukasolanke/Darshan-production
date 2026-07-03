import maajImg from '../assets/movies/maaj.png';
import ishwariImg from '../assets/movies/ishwari.png';
import dishabhoolImg from '../assets/movies/dishabhool.png';
import ajobachiImg from '../assets/movies/ajobachi-preyasi.png';

export const movies = [
  {
    id: 'maaj',
    title: 'माज',
    tagline: 'MAAJ',
    genre: 'Action, Drama',
    year: 2024,
    accent: '#2a4a5c',
    image: maajImg,
    imagePosition: 'center top',
  },
  {
    id: 'ishwari',
    title: 'ईश्वरी',
    tagline: 'ISHWARI',
    genre: 'Drama, Family',
    year: 2023,
    accent: '#3a2f22',
    image: ishwariImg,
    imagePosition: 'center top',
  },
  {
    id: 'dishabhool',
    title: 'दिशाभूल',
    tagline: 'DISHABHOOL',
    genre: 'Drama, Mystery',
    year: 2022,
    accent: '#1c1a1a',
    image: dishabhoolImg,
    imagePosition: 'center center',
  },
  {
    id: 'ajobachi-preyasi',
    title: 'आजोबाची प्रेयसी',
    tagline: 'A Sweet Family Tale',
    genre: 'Comedy, Family',
    year: 2023,
    accent: '#5c3a4a',
    image: ajobachiImg,
    imagePosition: 'center center',
  },
];

export const nataks = ['Aadhura Sach', 'Rangmanch', 'Ek Aur Dastaan', 'Khamooshiyan'];

export const stats = [
  { icon: 'film', value: '4+', label: 'Movies Released' },
  { icon: 'masks', value: '15+', label: 'Nataks Performed' },
  { icon: 'users', value: '10K+', label: 'Happy Audience' },
  { icon: 'award', value: '5+', label: 'Awards Won' },
];
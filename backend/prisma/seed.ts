import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Начинаю заполнение базы данных...');

  // Очистка существующих данных
  console.log('🧹 Очистка существующих данных...');
  await prisma.$executeRaw`TRUNCATE TABLE "movie_tags" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "movie_actors" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "movie_countries" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "movie_genres" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "movies" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "actors" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "tags" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "countries" CASCADE`;
  await prisma.$executeRaw`TRUNCATE TABLE "genres" CASCADE`;

  // Создание жанров
  console.log('🎭 Создание жанров...');
  const genres = await Promise.all([
    prisma.genre.create({
      data: {
        name: 'Боевик',
        nameEn: 'Action',
        slug: 'action',
        icon: 'sword',
        color: '#ff4444',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Комедия',
        nameEn: 'Comedy',
        slug: 'comedy',
        icon: 'laugh',
        color: '#44ff44',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Драма',
        nameEn: 'Drama',
        slug: 'drama',
        icon: 'theater',
        color: '#4444ff',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Фантастика',
        nameEn: 'Sci-Fi',
        slug: 'sci-fi',
        icon: 'rocket',
        color: '#ff8844',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Триллер',
        nameEn: 'Thriller',
        slug: 'thriller',
        icon: 'ghost',
        color: '#8844ff',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Ужасы',
        nameEn: 'Horror',
        slug: 'horror',
        icon: 'skull',
        color: '#ff4488',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Романтика',
        nameEn: 'Romance',
        slug: 'romance',
        icon: 'heart',
        color: '#ff44cc',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Приключения',
        nameEn: 'Adventure',
        slug: 'adventure',
        icon: 'compass',
        color: '#44ccff',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Детектив',
        nameEn: 'Mystery',
        slug: 'mystery',
        icon: 'magnifying-glass',
        color: '#cc44ff',
      },
    }),
    prisma.genre.create({
      data: {
        name: 'Анимация',
        nameEn: 'Animation',
        slug: 'animation',
        icon: 'film',
        color: '#44ffcc',
      },
    }),
  ]);

  // Создание стран
  console.log('🌍 Создание стран...');
  const countries = await Promise.all([
    prisma.country.create({
      data: {
        name: 'США',
        nameEn: 'United States',
        code: 'US',
        flag: '🇺🇸',
      },
    }),
    prisma.country.create({
      data: {
        name: 'Россия',
        nameEn: 'Russia',
        code: 'RU',
        flag: '🇷🇺',
      },
    }),
    prisma.country.create({
      data: {
        name: 'Великобритания',
        nameEn: 'United Kingdom',
        code: 'GB',
        flag: '🇬🇧',
      },
    }),
    prisma.country.create({
      data: {
        name: 'Франция',
        nameEn: 'France',
        code: 'FR',
        flag: '🇫🇷',
      },
    }),
    prisma.country.create({
      data: {
        name: 'Германия',
        nameEn: 'Germany',
        code: 'DE',
        flag: '🇩🇪',
      },
    }),
  ]);

  // Создание тегов
  console.log('🏷️ Создание тегов...');
  const tags = await Promise.all([
    prisma.tag.create({
      data: {
        name: 'Оскар',
        nameEn: 'Oscar',
        slug: 'oscar',
        color: '#ffd700',
      },
    }),
    prisma.tag.create({
      data: {
        name: 'Блокбастер',
        nameEn: 'Blockbuster',
        slug: 'blockbuster',
        color: '#ff6b35',
      },
    }),
    prisma.tag.create({
      data: {
        name: 'Культовый',
        nameEn: 'Cult',
        slug: 'cult',
        color: '#6b35ff',
      },
    }),
    prisma.tag.create({
      data: {
        name: 'Независимый',
        nameEn: 'Independent',
        slug: 'independent',
        color: '#35ff6b',
      },
    }),
    prisma.tag.create({
      data: {
        name: 'Документальный',
        nameEn: 'Documentary',
        slug: 'documentary',
        color: '#ff35a8',
      },
    }),
  ]);

  // Создание актеров
  console.log('🎬 Создание актеров...');
  const actors = await Promise.all([
    prisma.actor.create({
      data: {
        firstName: 'Леонардо',
        lastName: 'ДиКаприо',
        fullName: 'Леонардо ДиКаприо',
        fullNameEn: 'Leonardo DiCaprio',
        biography: 'Американский актер, продюсер и эколог',
        biographyEn: 'American actor, producer and environmentalist',
        birthDate: new Date('1974-11-11'),
        photo: '/api/actors/1/photo',
      },
    }),
    prisma.actor.create({
      data: {
        firstName: 'Том',
        lastName: 'Хэнкс',
        fullName: 'Том Хэнкс',
        fullNameEn: 'Tom Hanks',
        biography: 'Американский актер, продюсер и режиссер',
        biographyEn: 'American actor, producer and director',
        birthDate: new Date('1956-07-09'),
        photo: '/api/actors/2/photo',
      },
    }),
    prisma.actor.create({
      data: {
        firstName: 'Мэрил',
        lastName: 'Стрип',
        fullName: 'Мэрил Стрип',
        fullNameEn: 'Meryl Streep',
        biography: 'Американская актриса театра и кино',
        biographyEn: 'American stage and film actress',
        birthDate: new Date('1949-06-22'),
        photo: '/api/actors/3/photo',
      },
    }),
  ]);

  // Создание фильмов
  console.log('🎥 Создание фильмов...');
  const movies = await Promise.all([
    prisma.movie.create({
      data: {
        title: 'Интерстеллар',
        titleEn: 'Interstellar',
        description: 'Группа исследователей путешествует через червоточину в космосе в попытке обеспечить выживание человечества.',
        descriptionEn: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival.',
        releaseDate: new Date('2014-11-07'),
        duration: 169,
        ageRating: '12+',
        poster: '/api/movies/1/poster',
        backdrop: '/api/movies/1/backdrop',
        trailer: 'https://www.youtube.com/watch?v=2LqzF5WauAw',
        imdbRating: 8.6,
        kinopoiskRating: 8.6,
        isSeries: false,
        status: 'ACTIVE',
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Начало',
        titleEn: 'Inception',
        description: 'Вор, который крадет корпоративные секреты с помощью технологии совместных сновидений, получает задание внедрить идею в подсознание генерального директора.',
        descriptionEn: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
        releaseDate: new Date('2010-07-16'),
        duration: 148,
        ageRating: '12+',
        poster: '/api/movies/2/poster',
        backdrop: '/api/movies/2/backdrop',
        trailer: 'https://www.youtube.com/watch?v=YoHD9XEInc0',
        imdbRating: 8.8,
        kinopoiskRating: 8.8,
        isSeries: false,
        status: 'ACTIVE',
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Матрица',
        titleEn: 'The Matrix',
        description: 'Программист обнаруживает, что реальность, которую он знает, является симуляцией, созданной машинами, и присоединяется к восстанию, чтобы освободить человечество.',
        descriptionEn: 'A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to break free.',
        releaseDate: new Date('1999-03-31'),
        duration: 136,
        ageRating: '16+',
        poster: '/api/movies/3/poster',
        backdrop: '/api/movies/3/backdrop',
        trailer: 'https://www.youtube.com/watch?v=vKQi3bBA1y8',
        imdbRating: 8.7,
        kinopoiskRating: 8.7,
        isSeries: false,
        status: 'ACTIVE',
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Дюна: Часть вторая',
        titleEn: 'Dune: Part Two',
        description: 'Пол Атрейдес объединяется с Чаньи и фременами, чтобы вести войну против заговорщиков, которые убили его семью.',
        descriptionEn: 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.',
        releaseDate: new Date('2024-03-01'),
        duration: 166,
        ageRating: '12+',
        poster: '/api/movies/4/poster',
        backdrop: '/api/movies/4/backdrop',
        trailer: 'https://www.youtube.com/watch?v=U2Qp5pL3ovA',
        imdbRating: 8.4,
        kinopoiskRating: 8.4,
        isSeries: false,
        status: 'ACTIVE',
      },
    }),
    prisma.movie.create({
      data: {
        title: 'Оппенгеймер',
        titleEn: 'Oppenheimer',
        description: 'История американского ученого Дж. Роберта Оппенгеймера и его роли в разработке атомной бомбы.',
        descriptionEn: 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.',
        releaseDate: new Date('2023-07-21'),
        duration: 180,
        ageRating: '16+',
        poster: '/api/movies/5/poster',
        backdrop: '/api/movies/5/backdrop',
        trailer: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
        imdbRating: 8.4,
        kinopoiskRating: 8.4,
        isSeries: false,
        status: 'ACTIVE',
      },
    }),
  ]);

  // Связывание фильмов с жанрами
  console.log('🔗 Связывание фильмов с жанрами...');
  await Promise.all([
    // Интерстеллар
    prisma.movieGenre.create({
      data: {
        movieId: movies[0].id,
        genreId: genres[3].id, // Фантастика
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[0].id,
        genreId: genres[2].id, // Драма
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[0].id,
        genreId: genres[7].id, // Приключения
      },
    }),
    // Начало
    prisma.movieGenre.create({
      data: {
        movieId: movies[1].id,
        genreId: genres[3].id, // Фантастика
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[1].id,
        genreId: genres[4].id, // Триллер
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[1].id,
        genreId: genres[0].id, // Боевик
      },
    }),
    // Матрица
    prisma.movieGenre.create({
      data: {
        movieId: movies[2].id,
        genreId: genres[3].id, // Фантастика
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[2].id,
        genreId: genres[0].id, // Боевик
      },
    }),
    // Дюна 2
    prisma.movieGenre.create({
      data: {
        movieId: movies[3].id,
        genreId: genres[3].id, // Фантастика
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[3].id,
        genreId: genres[2].id, // Драма
      },
    }),
    prisma.movieGenre.create({
      data: {
        movieId: movies[3].id,
        genreId: genres[7].id, // Приключения
      },
    }),
    // Оппенгеймер
    prisma.movieGenre.create({
      data: {
        movieId: movies[4].id,
        genreId: genres[2].id, // Драма
      },
    }),
  ]);

  // Связывание фильмов со странами
  console.log('🌍 Связывание фильмов со странами...');
  await Promise.all([
    // Интерстеллар
    prisma.movieCountry.create({
      data: {
        movieId: movies[0].id,
        countryId: countries[0].id, // США
      },
    }),
    prisma.movieCountry.create({
      data: {
        movieId: movies[0].id,
        countryId: countries[2].id, // Великобритания
      },
    }),
    // Начало
    prisma.movieCountry.create({
      data: {
        movieId: movies[1].id,
        countryId: countries[0].id, // США
      },
    }),
    prisma.movieCountry.create({
      data: {
        movieId: movies[1].id,
        countryId: countries[2].id, // Великобритания
      },
    }),
    // Матрица
    prisma.movieCountry.create({
      data: {
        movieId: movies[2].id,
        countryId: countries[0].id, // США
      },
    }),
    // Дюна 2
    prisma.movieCountry.create({
      data: {
        movieId: movies[3].id,
        countryId: countries[0].id, // США
      },
    }),
    // Оппенгеймер
    prisma.movieCountry.create({
      data: {
        movieId: movies[4].id,
        countryId: countries[0].id, // США
      },
    }),
  ]);

  // Связывание фильмов с актерами
  console.log('🎭 Связывание фильмов с актерами...');
  await Promise.all([
    prisma.movieActor.create({
      data: {
        movieId: movies[0].id,
        actorId: actors[0].id,
        role: 'Купер',
      },
    }),
    prisma.movieActor.create({
      data: {
        movieId: movies[1].id,
        actorId: actors[0].id,
        role: 'Кобб',
      },
    }),
    prisma.movieActor.create({
      data: {
        movieId: movies[2].id,
        actorId: actors[1].id,
        role: 'Нео',
      },
    }),
    prisma.movieActor.create({
      data: {
        movieId: movies[3].id,
        actorId: actors[0].id,
        role: 'Пол Атрейдес',
      },
    }),
    prisma.movieActor.create({
      data: {
        movieId: movies[4].id,
        actorId: actors[0].id,
        role: 'Оппенгеймер',
      },
    }),
  ]);

  // Связывание фильмов с тегами
  console.log('🏷️ Связывание фильмов с тегами...');
  await Promise.all([
    prisma.movieTag.create({
      data: {
        movieId: movies[0].id,
        tagId: tags[0].id, // Оскар
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[0].id,
        tagId: tags[1].id, // Блокбастер
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[1].id,
        tagId: tags[0].id, // Оскар
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[1].id,
        tagId: tags[1].id, // Блокбастер
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[2].id,
        tagId: tags[2].id, // Культовый
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[3].id,
        tagId: tags[1].id, // Блокбастер
      },
    }),
    prisma.movieTag.create({
      data: {
        movieId: movies[4].id,
        tagId: tags[0].id, // Оскар
      },
    }),
  ]);

  console.log('✅ База данных успешно заполнена!');
  console.log(`📊 Создано:`);
  console.log(`   - ${genres.length} жанров`);
  console.log(`   - ${countries.length} стран`);
  console.log(`   - ${tags.length} тегов`);
  console.log(`   - ${actors.length} актеров`);
  console.log(`   - ${movies.length} фильмов`);
}

main()
  .catch((e) => {
    console.error('❌ Ошибка при заполнении базы данных:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

-- Инициализация базы данных Kino Kinomir

-- Создание расширений
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Вставка базовых жанров
INSERT INTO genres (id, name, name_en, slug, icon, color, created_at, updated_at) VALUES
('clx1a2b3c4d5e6f7g8h9i0j1', 'Боевик', 'Action', 'action', 'sword', '#ff4444', NOW(), NOW()),
('clx2b3c4d5e6f7g8h9i0j1k2', 'Комедия', 'Comedy', 'comedy', 'laugh', '#44ff44', NOW(), NOW()),
('clx3c4d5e6f7g8h9i0j1k2l3', 'Драма', 'Drama', 'drama', 'theater', '#4444ff', NOW(), NOW()),
('clx4d5e6f7g8h9i0j1k2l3m4', 'Фантастика', 'Sci-Fi', 'sci-fi', 'rocket', '#ff8844', NOW(), NOW()),
('clx5e6f7g8h9i0j1k2l3m4n5', 'Триллер', 'Thriller', 'thriller', 'ghost', '#8844ff', NOW(), NOW()),
('clx6f7g8h9i0j1k2l3m4n5o6', 'Ужасы', 'Horror', 'horror', 'skull', '#ff4488', NOW(), NOW()),
('clx7g8h9i0j1k2l3m4n5o6p7', 'Романтика', 'Romance', 'romance', 'heart', '#ff44cc', NOW(), NOW()),
('clx8h9i0j1k2l3m4n5o6p7q8', 'Приключения', 'Adventure', 'adventure', 'compass', '#44ccff', NOW(), NOW()),
('clx9i0j1k2l3m4n5o6p7q8r9', 'Детектив', 'Mystery', 'mystery', 'magnifying-glass', '#cc44ff', NOW(), NOW()),
('clx0j1k2l3m4n5o6p7q8r9s0', 'Анимация', 'Animation', 'animation', 'film', '#44ffcc', NOW(), NOW());

-- Вставка базовых стран
INSERT INTO countries (id, name, name_en, code, flag, created_at, updated_at) VALUES
('cly1k2l3m4n5o6p7q8r9s0t1', 'США', 'United States', 'US', '🇺🇸', NOW(), NOW()),
('cly2l3m4n5o6p7q8r9s0t1u2', 'Россия', 'Russia', 'RU', '🇷🇺', NOW(), NOW()),
('cly3m4n5o6p7q8r9s0t1u2v3', 'Великобритания', 'United Kingdom', 'GB', '🇬🇧', NOW(), NOW()),
('cly4n5o6p7q8r9s0t1u2v3w4', 'Франция', 'France', 'FR', '🇫🇷', NOW(), NOW()),
('cly5o6p7q8r9s0t1u2v3w4x5', 'Германия', 'Germany', 'DE', '🇩🇪', NOW(), NOW()),
('cly6p7q8r9s0t1u2v3w4x5y6', 'Италия', 'Italy', 'IT', '🇮🇹', NOW(), NOW()),
('cly7q8r9s0t1u2v3w4x5y6z7', 'Испания', 'Spain', 'ES', '🇪🇸', NOW(), NOW()),
('cly8r9s0t1u2v3w4x5y6z7a8', 'Канада', 'Canada', 'CA', '🇨🇦', NOW(), NOW()),
('cly9s0t1u2v3w4x5y6z7a8b9', 'Австралия', 'Australia', 'AU', '🇦🇺', NOW(), NOW()),
('cly0t1u2v3w4x5y6z7a8b9c0', 'Япония', 'Japan', 'JP', '🇯🇵', NOW(), NOW());

-- Вставка базовых тегов
INSERT INTO tags (id, name, name_en, slug, color, created_at, updated_at) VALUES
('clz1u2v3w4x5y6z7a8b9c0d1', 'Оскар', 'Oscar', 'oscar', '#ffd700', NOW(), NOW()),
('clz2v3w4x5y6z7a8b9c0d1e2', 'Блокбастер', 'Blockbuster', 'blockbuster', '#ff6b35', NOW(), NOW()),
('clz3w4x5y6z7a8b9c0d1e2f3', 'Культовый', 'Cult', 'cult', '#6b35ff', NOW(), NOW()),
('clz4x5y6z7a8b9c0d1e2f3g4', 'Независимый', 'Independent', 'independent', '#35ff6b', NOW(), NOW()),
('clz5y6z7a8b9c0d1e2f3g4h5', 'Документальный', 'Documentary', 'documentary', '#ff35a8', NOW(), NOW()),
('clz6z7a8b9c0d1e2f3g4h5i6', 'Биография', 'Biography', 'biography', '#35a8ff', NOW(), NOW()),
('clz7a8b9c0d1e2f3g4h5i6j7', 'Исторический', 'Historical', 'historical', '#a8ff35', NOW(), NOW()),
('clz8b9c0d1e2f3g4h5i6j7k8', 'Военный', 'War', 'war', '#ff8f35', NOW(), NOW()),
('clz9c0d1e2f3g4h5i6j7k8l9', 'Вестерн', 'Western', 'western', '#8f35ff', NOW(), NOW()),
('clz0d1e2f3g4h5i6j7k8l9m0', 'Мюзикл', 'Musical', 'musical', '#35ff8f', NOW(), NOW());

-- Вставка базовых актеров
INSERT INTO actors (id, first_name, last_name, full_name, full_name_en, biography, biography_en, birth_date, photo, created_at, updated_at) VALUES
('cla1e2f3g4h5i6j7k8l9m0n1', 'Леонардо', 'ДиКаприо', 'Леонардо ДиКаприо', 'Leonardo DiCaprio', 'Американский актер, продюсер и эколог', 'American actor, producer and environmentalist', '1974-11-11', '/api/actors/1/photo', NOW(), NOW()),
('cla2f3g4h5i6j7k8l9m0n1o2', 'Том', 'Хэнкс', 'Том Хэнкс', 'Tom Hanks', 'Американский актер, продюсер и режиссер', 'American actor, producer and director', '1956-07-09', '/api/actors/2/photo', NOW(), NOW()),
('cla3g4h5i6j7k8l9m0n1o2p3', 'Мэрил', 'Стрип', 'Мэрил Стрип', 'Meryl Streep', 'Американская актриса театра и кино', 'American stage and film actress', '1949-06-22', '/api/actors/3/photo', NOW(), NOW()),
('cla4h5i6j7k8l9m0n1o2p3q4', 'Джонни', 'Депп', 'Джонни Депп', 'Johnny Depp', 'Американский актер, продюсер и музыкант', 'American actor, producer and musician', '1963-06-09', '/api/actors/4/photo', NOW(), NOW()),
('cla5i6j7k8l9m0n1o2p3q4r5', 'Анджелина', 'Джоли', 'Анджелина Джоли', 'Angelina Jolie', 'Американская актриса, режиссер и гуманитарий', 'American actress, director and humanitarian', '1975-06-04', '/api/actors/5/photo', NOW(), NOW());

-- Вставка базовых фильмов
INSERT INTO movies (id, title, title_en, description, description_en, release_date, duration, age_rating, poster, backdrop, trailer, imdb_rating, kinopoisk_rating, is_series, status, created_at, updated_at) VALUES
('clb1j2k3l4m5n6o7p8q9r0s1', 'Интерстеллар', 'Interstellar', 'Группа исследователей путешествует через червоточину в космосе в попытке обеспечить выживание человечества.', 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity''s survival.', '2014-11-07', 169, '12+', '/api/movies/1/poster', '/api/movies/1/backdrop', 'https://www.youtube.com/watch?v=2LqzF5WauAw', 8.6, 8.6, false, 'ACTIVE', NOW(), NOW()),
('clb2k3l4m5n6o7p8q9r0s1t2', 'Начало', 'Inception', 'Вор, который крадет корпоративные секреты с помощью технологии совместных сновидений, получает задание внедрить идею в подсознание генерального директора.', 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.', '2010-07-16', 148, '12+', '/api/movies/2/poster', '/api/movies/2/backdrop', 'https://www.youtube.com/watch?v=YoHD9XEInc0', 8.8, 8.8, false, 'ACTIVE', NOW(), NOW()),
('clb3l4m5n6o7p8q9r0s1t2u3', 'Матрица', 'The Matrix', 'Программист обнаруживает, что реальность, которую он знает, является симуляцией, созданной машинами, и присоединяется к восстанию, чтобы освободить человечество.', 'A computer programmer discovers that reality as he knows it is a simulation created by machines, and joins a rebellion to break free.', '1999-03-31', 136, '16+', '/api/movies/3/poster', '/api/movies/3/backdrop', 'https://www.youtube.com/watch?v=vKQi3bBA1y8', 8.7, 8.7, false, 'ACTIVE', NOW(), NOW()),
('clb4m5n6o7p8q9r0s1t2u3v4', 'Дюна: Часть вторая', 'Dune: Part Two', 'Пол Атрейдес объединяется с Чаньи и фременами, чтобы вести войну против заговорщиков, которые убили его семью.', 'Paul Atreides unites with Chani and the Fremen while seeking revenge against the conspirators who destroyed his family.', '2024-03-01', 166, '12+', '/api/movies/4/poster', '/api/movies/4/backdrop', 'https://www.youtube.com/watch?v=U2Qp5pL3ovA', 8.4, 8.4, false, 'ACTIVE', NOW(), NOW()),
('clb5n6o7p8q9r0s1t2u3v4w5', 'Оппенгеймер', 'Oppenheimer', 'История американского ученого Дж. Роберта Оппенгеймера и его роли в разработке атомной бомбы.', 'The story of American scientist J. Robert Oppenheimer and his role in the development of the atomic bomb.', '2023-07-21', 180, '16+', '/api/movies/5/poster', '/api/movies/5/backdrop', 'https://www.youtube.com/watch?v=uYPbbksJxIg', 8.4, 8.4, false, 'ACTIVE', NOW(), NOW());

-- Связывание фильмов с жанрами
INSERT INTO movie_genres (movie_id, genre_id) VALUES
('clb1j2k3l4m5n6o7p8q9r0s1', 'clx4d5e6f7g8h9i0j1k2l3m4'), -- Интерстеллар - Фантастика
('clb1j2k3l4m5n6o7p8q9r0s1', 'clx3c4d5e6f7g8h9i0j1k2l3'), -- Интерстеллар - Драма
('clb1j2k3l4m5n6o7p8q9r0s1', 'clx8h9i0j1k2l3m4n5o6p7q8'), -- Интерстеллар - Приключения
('clb2k3l4m5n6o7p8q9r0s1t2', 'clx4d5e6f7g8h9i0j1k2l3m4'), -- Начало - Фантастика
('clb2k3l4m5n6o7p8q9r0s1t2', 'clx5e6f7g8h9i0j1k2l3m4n5'), -- Начало - Триллер
('clb2k3l4m5n6o7p8q9r0s1t2', 'clx1a2b3c4d5e6f7g8h9i0j1'), -- Начало - Боевик
('clb3l4m5n6o7p8q9r0s1t2u3', 'clx4d5e6f7g8h9i0j1k2l3m4'), -- Матрица - Фантастика
('clb3l4m5n6o7p8q9r0s1t2u3', 'clx1a2b3c4d5e6f7g8h9i0j1'), -- Матрица - Боевик
('clb4m5n6o7p8q9r0s1t2u3v4', 'clx4d5e6f7g8h9i0j1k2l3m4'), -- Дюна 2 - Фантастика
('clb4m5n6o7p8q9r0s1t2u3v4', 'clx3c4d5e6f7g8h9i0j1k2l3'), -- Дюна 2 - Драма
('clb4m5n6o7p8q9r0s1t2u3v4', 'clx8h9i0j1k2l3m4n5o6p7q8'), -- Дюна 2 - Приключения
('clb5n6o7p8q9r0s1t2u3v4w5', 'clx3c4d5e6f7g8h9i0j1k2l3'), -- Оппенгеймер - Драма
('clb5n6o7p8q9r0s1t2u3v4w5', 'clx6f7g8h9i0j1k2l3m4n5o6'), -- Оппенгеймер - Биография
('clb5n6o7p8q9r0s1t2u3v4w5', 'clx7g8h9i0j1k2l3m4n5o6p7'); -- Оппенгеймер - Исторический

-- Связывание фильмов со странами
INSERT INTO movie_countries (movie_id, country_id) VALUES
('clb1j2k3l4m5n6o7p8q9r0s1', 'cly1k2l3m4n5o6p7q8r9s0t1'), -- Интерстеллар - США
('clb1j2k3l4m5n6o7p8q9r0s1', 'cly2l3m4n5o6p7q8r9s0t1u2'), -- Интерстеллар - Великобритания
('clb2k3l4m5n6o7p8q9r0s1t2', 'cly1k2l3m4n5o6p7q8r9s0t1'), -- Начало - США
('clb2k3l4m5n6o7p8q9r0s1t2', 'cly2l3m4n5o6p7q8r9s0t1u2'), -- Начало - Великобритания
('clb3l4m5n6o7p8q9r0s1t2u3', 'cly1k2l3m4n5o6p7q8r9s0t1'), -- Матрица - США
('clb4m5n6o7p8q9r0s1t2u3v4', 'cly1k2l3m4n5o6p7q8r9s0t1'), -- Дюна 2 - США
('clb4m5n6o7p8q9r0s1t2u3v4', 'cly2l3m4n5o6p7q8r9s0t1u2'), -- Дюна 2 - Канада
('clb5n6o7p8q9r0s1t2u3v4w5', 'cly1k2l3m4n5o6p7q8r9s0t1'), -- Оппенгеймер - США
('clb5n6o7p8q9r0s1t2u3v4w5', 'cly2l3m4n5o6p7q8r9s0t1u2'); -- Оппенгеймер - Великобритания

-- Связывание фильмов с актерами
INSERT INTO movie_actors (movie_id, actor_id, role) VALUES
('clb1j2k3l4m5n6o7p8q9r0s1', 'cla1e2f3g4h5i6j7k8l9m0n1', 'Купер'),
('clb2k3l4m5n6o7p8q9r0s1t2', 'cla1e2f3g4h5i6j7k8l9m0n1', 'Кобб'),
('clb3l4m5n6o7p8q9r0s1t2u3', 'cla2f3g4h5i6j7k8l9m0n1o2', 'Нео'),
('clb4m5n6o7p8q9r0s1t2u3v4', 'cla1e2f3g4h5i6j7k8l9m0n1', 'Пол Атрейдес'),
('clb5n6o7p8q9r0s1t2u3v4w5', 'cla1e2f3g4h5i6j7k8l9m0n1', 'Оппенгеймер');

-- Связывание фильмов с тегами
INSERT INTO movie_tags (movie_id, tag_id) VALUES
('clb1j2k3l4m5n6o7p8q9r0s1', 'clz1u2v3w4x5y6z7a8b9c0d1'), -- Интерстеллар - Оскар
('clb1j2k3l4m5n6o7p8q9r0s1', 'clz2v3w4x5y6z7a8b9c0d1e2'), -- Интерстеллар - Блокбастер
('clb2k3l4m5n6o7p8q9r0s1t2', 'clz1u2v3w4x5y6z7a8b9c0d1'), -- Начало - Оскар
('clb2k3l4m5n6o7p8q9r0s1t2', 'clz2v3w4x5y6z7a8b9c0d1e2'), -- Начало - Блокбастер
('clb3l4m5n6o7p8q9r0s1t2u3', 'clz3w4x5y6z7a8b9c0d1e2f3'), -- Матрица - Культовый
('clb4m5n6o7p8q9r0s1t2u3v4', 'clz2v3w4x5y6z7a8b9c0d1e2'), -- Дюна 2 - Блокбастер
('clb5n6o7p8q9r0s1t2u3v4w5', 'clz1u2v3w4x5y6z7a8b9c0d1'), -- Оппенгеймер - Оскар
('clb5n6o7p8q9r0s1t2u3v4w5', 'clz6z7a8b9c0d1e2f3g4h5i6'); -- Оппенгеймер - Биография

COMMIT;

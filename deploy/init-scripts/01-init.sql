-- Создание расширения для работы с геоданными
CREATE EXTENSION IF NOT EXISTS postgis;

-- Таблица пользователей
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    login VARCHAR(50) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL, -- Хэшированный пароль
    email VARCHAR(255) UNIQUE,
    full_name VARCHAR(150),
    role VARCHAR(20) NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'moderator', 'admin')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT TRUE
);

-- Справочник типов объектов
CREATE TABLE object_types (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) NOT NULL UNIQUE, 
    description TEXT
);

-- Основная таблица объектов
CREATE TABLE objects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title VARCHAR(200) NOT NULL,
    description TEXT,
    address VARCHAR(500) NOT NULL,
    location GEOGRAPHY(Point, 4326) NOT NULL, -- Геометрическая точка (широта, долгота)
    type_id UUID REFERENCES object_types(id) ON DELETE SET NULL,
	vision_impaired BOOLEAN NOT NULL,
	hearing_impaired BOOLEAN NOT NULL,
	speech_impaired BOOLEAN NOT NULL,
	mobility_impaired BOOLEAN NOT NULL,
	mental_impaired BOOLEAN NOT NULL,
	behavior_impaired BOOLEAN NOT NULL,
	wheelchair BOOLEAN NOT NULL,
    creator_id UUID REFERENCES users(id) ON DELETE SET NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected', 'archived')),
    average_rating DECIMAL(3,2) DEFAULT 0.00, -- Вычисляемое поле для кэширования
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    moderated_at TIMESTAMP WITH TIME ZONE,
    moderator_id UUID REFERENCES users(id) ON DELETE SET NULL
);

-- Таблица отзывов и оценок
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    object_id UUID NOT NULL REFERENCES objects(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    rating SMALLINT CHECK (rating >= 1 AND rating <= 5),
    comment TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(object_id, user_id) -- Один пользователь - один отзыв на объект
);

-- История модерации
CREATE TABLE moderation_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    object_id UUID NOT NULL REFERENCES objects(id) ON DELETE CASCADE,
    moderator_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    old_status VARCHAR(20),
    new_status VARCHAR(20) NOT NULL,
    comment TEXT, -- Причина отклонения или комментарий модератора
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Индексы
CREATE INDEX idx_objects_location ON objects USING GIST(location);
CREATE INDEX idx_objects_status ON objects(status);
CREATE INDEX idx_objects_type ON objects(type_id);
CREATE INDEX idx_reviews_object ON reviews(object_id);
CREATE INDEX idx_reviews_user ON reviews(user_id);
CREATE INDEX idx_moderation_history_object ON moderation_history(object_id);
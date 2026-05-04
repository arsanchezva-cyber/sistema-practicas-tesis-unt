-- Tabla de usuarios (sistema de autenticación)
CREATE TABLE usuarios (
    id SERIAL PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    nombres VARCHAR(100) NOT NULL,
    apellidos VARCHAR(100) NOT NULL,
    rol VARCHAR(50) NOT NULL CHECK (rol IN ('admin', 'coordinador', 'docente', 'estudiante', 'empresa')),
    activo BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de estudiantes
CREATE TABLE estudiantes (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    codigo_universitario VARCHAR(20) UNIQUE NOT NULL,
    escuela VARCHAR(100) NOT NULL,
    semestre INTEGER NOT NULL,
    telefono VARCHAR(15),
    direccion TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de docentes
CREATE TABLE docentes (
    id SERIAL PRIMARY KEY,
    usuario_id INTEGER NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    especialidad VARCHAR(100),
    departamento VARCHAR(100),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de empresas
CREATE TABLE empresas (
    id SERIAL PRIMARY KEY,
    ruc VARCHAR(11) UNIQUE NOT NULL,
    razon_social VARCHAR(200) NOT NULL,
    direccion TEXT,
    telefono VARCHAR(15),
    email_contacto VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de ofertas de práctica
CREATE TABLE ofertas_practica (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER NOT NULL REFERENCES empresas(id),
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT NOT NULL,
    requisitos TEXT,
    fecha_inicio DATE NOT NULL,
    fecha_fin DATE NOT NULL,
    horas_requeridas INTEGER NOT NULL,
    vacantes INTEGER DEFAULT 1,
    estado VARCHAR(50) DEFAULT 'activa' CHECK (estado IN ('activa', 'cerrada', 'cancelada')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de postulaciones
CREATE TABLE postulaciones (
    id SERIAL PRIMARY KEY,
    oferta_id INTEGER NOT NULL REFERENCES ofertas_practica(id),
    estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id),
    fecha_postulacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    estado VARCHAR(50) DEFAULT 'pendiente' CHECK (estado IN ('pendiente', 'aceptada', 'rechazada')),
    observaciones TEXT,
    UNIQUE(oferta_id, estudiante_id)
);

-- Tabla de prácticas
CREATE TABLE practicas (
    id SERIAL PRIMARY KEY,
    oferta_id INTEGER NOT NULL REFERENCES ofertas_practica(id),
    estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id),
    asesor_academico_id INTEGER REFERENCES docentes(id),
    fecha_inicio DATE,
    fecha_fin DATE,
    horas_completadas INTEGER DEFAULT 0,
    estado VARCHAR(50) DEFAULT 'activa' CHECK (estado IN ('activa', 'completada', 'cancelada')),
    calificacion_final DECIMAL(5,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de informes de práctica
CREATE TABLE informes_practica (
    id SERIAL PRIMARY KEY,
    practica_id INTEGER NOT NULL REFERENCES practicas(id),
    numero_informe INTEGER NOT NULL,
    fecha DATE NOT NULL,
    descripcion TEXT,
    horas DECIMAL(5,2) NOT NULL,
    archivo_url VARCHAR(500),
    estado VARCHAR(50) DEFAULT 'pendiente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de tesis
CREATE TABLE tesis (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(300) NOT NULL,
    resumen TEXT,
    estudiante_id INTEGER NOT NULL REFERENCES estudiantes(id),
    asesor_principal_id INTEGER REFERENCES docentes(id),
    asesor_secundario_id INTEGER REFERENCES docentes(id),
    fecha_registro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    fecha_inicio DATE,
    fecha_sustentacion DATE,
    estado VARCHAR(50) DEFAULT 'en_desarrollo' CHECK (estado IN ('en_desarrollo', 'sustentada', 'aprobada', 'rechazada')),
    notaL_final DECIMAL(5,2)
);

-- Tabla de jurados de tesis
CREATE TABLE jurados_tesis (
    id SERIAL PRIMARY KEY,
    tesis_id INTEGER NOT NULL REFERENCES tesis(id),
    docente_id INTEGER NOT NULL REFERENCES docentes(id),
    rol VARCHAR(50) CHECK (rol IN ('presidente', 'secretario', 'vocal')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(tesis_id, docente_id)
);

-- Tabla de avances de tesis
CREATE TABLE avances_tesis (
    id SERIAL PRIMARY KEY,
    tesis_id INTEGER NOT NULL REFERENCES tesis(id),
    titulo VARCHAR(200) NOT NULL,
    descripcion TEXT,
    fecha_entrega DATE NOT NULL,
    archivo_url VARCHAR(500),
    calificacion DECIMAL(5,2),
    observaciones TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de actas de sustentación
CREATE TABLE actas_sustentacion (
    id SERIAL PRIMARY KEY,
    tesis_id INTEGER NOT NULL REFERENCES tesis(id),
    fecha_sustentacion DATE NOT NULL,
    hora TIME NOT NULL,
    lugar VARCHAR(200),
    observaciones TEXT,
    url_acta_pdf VARCHAR(500),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de convenios empresa-universidad
CREATE TABLE convenios (
    id SERIAL PRIMARY KEY,
    empresa_id INTEGER NOT NULL REFERENCES empresas(id),
    numero_convenio VARCHAR(50) UNIQUE NOT NULL,
    fecha_firma DATE NOT NULL,
    fecha_vencimiento DATE,
    alcance TEXT,
    archivo_url VARCHAR(500),
    estado VARCHAR(50) DEFAULT 'vigente',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Índices para optimización
CREATE INDEX idx_ofertas_estado ON ofertas_practica(estado);
CREATE INDEX idx_postulaciones_estado ON postulaciones(estado);
CREATE INDEX idx_practicas_estado ON practicas(estado);
CREATE INDEX idx_tesis_estado ON tesis(estado);
CREATE INDEX idx_avances_tesis_fecha ON avances_tesis(fecha_entrega);
CREATE INDEX idx_informes_practica_fecha ON informes_practica(fecha);

-- Vistas para reportes
CREATE VIEW vw_estadisticas_practicas AS
SELECT 
    COUNT(DISTINCT p.id) as total_practicas,
    COUNT(DISTINCT CASE WHEN p.estado = 'activa' THEN p.id END) as practicas_activas,
    COUNT(DISTINCT CASE WHEN p.estado = 'completada' THEN p.id END) as practicas_completadas,
    AVG(p.calificacion_final) as promedio_calificacion
FROM practicas p;

-- Triggers para actualizar timestamps
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_usuarios_updated_at BEFORE UPDATE ON usuarios
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
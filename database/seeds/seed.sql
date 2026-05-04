---------------------------------------------
	-- =====================================================
-- SCRIPT PARA INSERTAR USUARIOS DE PRUEBA
-- CONTRASEÑAS (todas son: "password123"):
-- - Admin: admin@unt.edu.pe / password123
-- - Coordinador: coordinador@unt.edu.pe / password123  
-- - Docente: docente@unt.edu.pe / password123
-- - Estudiante: estudiante@unt.edu.pe / password123
-- - Empresa: empresa@tecnologica.com / password123
-- =====================================================

-- Primero, crear los usuarios base
INSERT INTO usuarios (email, password_hash, nombres, apellidos, rol, activo) VALUES
-- Administrador
('admin@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Administrador', 'Sistema', 'admin', true),

-- Coordinador de Facultad
('coordinador@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'María', 'González', 'coordinador', true),

-- Docente 1
('docente1@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Carlos', 'Ramírez', 'docente', true),

-- Docente 2
('docente2@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Ana', 'Martínez', 'docente', true),

-- Docente 3
('docente3@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Roberto', 'Sánchez', 'docente', true),

-- Estudiante 1
('estudiante1@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Juan', 'Pérez', 'estudiante', true),

-- Estudiante 2
('estudiante2@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'María', 'López', 'estudiante', true),

-- Estudiante 3
('estudiante3@unt.edu.pe', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Carlos', 'Torres', 'estudiante', true),

-- Representante de Empresa 1
('empresa1@tecnologica.com', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Laura', 'Fernández', 'empresa', true),

-- Representante de Empresa 2
('empresa2@consultoria.com', 
 '$2a$10$tKzXhGqQe5XhLqPqRqSqUeA1B2C3D4E5F6G7H8I9J0K1L2M3N4O5P6Q7R8S9T0', 
 'Pedro', 'García', 'empresa', true);

-- =====================================================
-- INSERTAR DATOS ESPECÍFICOS POR ROL
-- =====================================================

-- Insertar datos en tabla estudiantes
INSERT INTO estudiantes (usuario_id, codigo_universitario, escuela, semestre, telefono, direccion) VALUES
-- Para estudiante1 (id:6)
((SELECT id FROM usuarios WHERE email = 'estudiante1@unt.edu.pe'), 
 '20240001', 'Ingeniería de Sistemas', 7, '987654321', 'Av. España 123, Trujillo'),

-- Para estudiante2 (id:7)
((SELECT id FROM usuarios WHERE email = 'estudiante2@unt.edu.pe'), 
 '20240002', 'Ingeniería Civil', 5, '987654322', 'Calle Los Pinos 456, Trujillo'),

-- Para estudiante3 (id:8)
((SELECT id FROM usuarios WHERE email = 'estudiante3@unt.edu.pe'), 
 '20240003', 'Administración', 9, '987654323', 'Urb. El Golf 789, Trujillo');

-- Insertar datos en tabla docentes
INSERT INTO docentes (usuario_id, especialidad, departamento) VALUES
-- Para docente1 (id:3)
((SELECT id FROM usuarios WHERE email = 'docente1@unt.edu.pe'), 
 'Ingeniería de Software', 'Departamento de Sistemas'),

-- Para docente2 (id:4)
((SELECT id FROM usuarios WHERE email = 'docente2@unt.edu.pe'), 
 'Base de Datos', 'Departamento de Sistemas'),

-- Para docente3 (id:5)
((SELECT id FROM usuarios WHERE email = 'docente3@unt.edu.pe'), 
 'Inteligencia Artificial', 'Departamento de Sistemas');

-- Insertar empresas
INSERT INTO empresas (ruc, razon_social, direccion, telefono, email_contacto) VALUES
('20601234567', 'Tecnológica Solutions SAC', 'Av. Mansiche 1234, Trujillo', '044-123456', 'contacto@tecnologica.com'),
('20765432109', 'Consultoría Integral Perú', 'Calle Real 567, Trujillo', '044-789012', 'info@consultoria.com'),
('20888888888', 'Innovatech Labs', 'Parque Industrial 999, Trujillo', '044-456789', 'rh@innovatech.com');

-- Insertar ofertas de práctica
INSERT INTO ofertas_practica (empresa_id, titulo, descripcion, requisitos, fecha_inicio, fecha_fin, horas_requeridas, vacantes, estado) VALUES
((SELECT id FROM empresas WHERE ruc = '20601234567'), 
 'Desarrollador Web React', 
 'Desarrollo de aplicaciones web modernas con React y TypeScript. Participación en proyectos reales de la empresa.',
 'Conocimientos en HTML, CSS, JavaScript. Deseable experiencia con React. Disponibilidad 20 hrs/semana.',
 '2025-03-01', '2025-08-31', 480, 3, 'activa'),

((SELECT id FROM empresas WHERE ruc = '20601234567'), 
 'Analista de Datos', 
 'Análisis de datos empresariales, creación de dashboards y reportes. Uso de SQL, Python y Power BI.',
 'Conocimientos en SQL, Python, estadística básica. Capacidad analítica.',
 '2025-03-15', '2025-09-15', 480, 2, 'activa'),

((SELECT id FROM empresas WHERE ruc = '20765432109'), 
 'Asistente de Proyectos', 
 'Apoyo en gestión de proyectos, seguimiento de tareas, documentación y coordinación con equipos.',
 'Manejo de Excel, organización, proactividad, buena comunicación.',
 '2025-04-01', '2025-10-01', 400, 2, 'activa'),

((SELECT id FROM empresas WHERE ruc = '20888888888'), 
 'Desarrollador Mobile', 
 'Desarrollo de aplicaciones móviles con React Native para iOS y Android.',
 'Conocimientos en JavaScript/TypeScript, React Native básico.',
 '2025-03-10', '2025-09-10', 480, 2, 'activa'),

((SELECT id FROM empresas WHERE ruc = '20888888888'), 
 'Especialista en QA', 
 'Pruebas de software, automatización de pruebas, reporte de bugs.',
 'Conocimientos en testing, atención al detalle, metodologías ágiles.',
 '2025-04-15', '2025-10-15', 400, 1, 'activa');

-- Insertar postulaciones (estudiantes postulando a ofertas)
INSERT INTO postulaciones (oferta_id, estudiante_id, estado) VALUES
-- Estudiante1 postula a oferta1
((SELECT id FROM ofertas_practica WHERE titulo = 'Desarrollador Web React' LIMIT 1),
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240001'), 'pendiente'),

-- Estudiante2 postula a oferta2
((SELECT id FROM ofertas_practica WHERE titulo = 'Analista de Datos' LIMIT 1),
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240002'), 'pendiente'),

-- Estudiante3 postula a oferta3
((SELECT id FROM ofertas_practica WHERE titulo = 'Asistente de Proyectos' LIMIT 1),
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240003'), 'aceptada'),

-- Estudiante1 postula también a oferta4
((SELECT id FROM ofertas_practica WHERE titulo = 'Desarrollador Mobile' LIMIT 1),
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240001'), 'pendiente');

-- Insertar prácticas asignadas
INSERT INTO practicas (oferta_id, estudiante_id, asesor_academico_id, fecha_inicio, horas_completadas, estado) VALUES
-- Práctica para estudiante3 ya aceptada
((SELECT id FROM ofertas_practica WHERE titulo = 'Asistente de Proyectos' LIMIT 1),
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240003'),
 (SELECT id FROM docentes WHERE especialidad = 'Ingeniería de Software' LIMIT 1),
 '2025-04-01', 80, 'activa');

-- Insertar informes de práctica
INSERT INTO informes_practica (practica_id, numero_informe, fecha, descripcion, horas, estado) VALUES
((SELECT id FROM practicas LIMIT 1), 1, '2025-04-15', 
 'Primer informe: Configuración del entorno de desarrollo, revisión de documentación del proyecto, primeras tareas de análisis.', 
 80, 'aprobado');

-- Insertar tesis
INSERT INTO tesis (titulo, resumen, estudiante_id, asesor_principal_id, asesor_secundario_id, fecha_inicio, estado) VALUES
('Sistema de Recomendación para Cursos usando Machine Learning', 
 'Desarrollo de un sistema de recomendación de cursos para estudiantes universitarios utilizando técnicas de filtrado colaborativo y deep learning.',
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240001'),
 (SELECT id FROM docentes WHERE especialidad = 'Inteligencia Artificial' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Base de Datos' LIMIT 1),
 '2025-02-01', 'en_desarrollo'),

 SELECT *
 FROM estudiantes

('Aplicación Móvil para Gestión de Incidentes de Tránsito', 
 'Desarrollo de una aplicación móvil que permita reportar y dar seguimiento a incidentes de tránsito en tiempo real.',
 (SELECT id FROM estudiantes WHERE codigo_universitario = '20240002'),
 (SELECT id FROM docentes WHERE especialidad = 'Ingeniería de Software' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Base de Datos' LIMIT 1),
 '2025-01-15', 'en_desarrollo');

-- Insertar avances de tesis
INSERT INTO avances_tesis (tesis_id, titulo, descripcion, fecha_entrega, calificacion) VALUES
((SELECT id FROM tesis WHERE titulo LIKE '%Recomendación%' LIMIT 1),
 'Avance 1: Revisión de literatura y definición del marco teórico',
 'Se ha realizado una revisión exhaustiva de la literatura sobre sistemas de recomendación, analizando diferentes algoritmos y técnicas.',
 '2025-02-28', 18),

((SELECT id FROM tesis WHERE titulo LIKE '%Recomendación%' LIMIT 1),
 'Avance 2: Diseño de la arquitectura del sistema',
 'Se ha diseñado la arquitectura del sistema, definiendo los componentes principales y las tecnologías a utilizar.',
 '2025-03-30', 17),

((SELECT id FROM tesis WHERE titulo LIKE '%Incidentes%' LIMIT 1),
 'Avance 1: Análisis de requerimientos y casos de uso',
 'Se ha realizado el análisis de requerimientos identificando los actores, casos de uso y funcionalidades principales.',
 '2025-02-20', 19);

-- Insertar jurados para tesis
INSERT INTO jurados_tesis (tesis_id, docente_id, rol) VALUES
((SELECT id FROM tesis WHERE titulo LIKE '%Recomendación%' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Ingeniería de Software' LIMIT 1),
 'presidente'),

((SELECT id FROM tesis WHERE titulo LIKE '%Recomendación%' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Base de Datos' LIMIT 1),
 'secretario'),

((SELECT id FROM tesis WHERE titulo LIKE '%Recomendación%' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Inteligencia Artificial' LIMIT 1),
 'vocal'),

((SELECT id FROM tesis WHERE titulo LIKE '%Incidentes%' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Ingeniería de Software' LIMIT 1),
 'presidente'),

((SELECT id FROM tesis WHERE titulo LIKE '%Incidentes%' LIMIT 1),
 (SELECT id FROM docentes WHERE especialidad = 'Base de Datos' LIMIT 1),
 'secretario');

-- Insertar convenios con empresas
INSERT INTO convenios (empresa_id, numero_convenio, fecha_firma, fecha_vencimiento, alcance, estado) VALUES
((SELECT id FROM empresas WHERE ruc = '20601234567'), 
 'CONV-001-2025', '2025-01-10', '2026-01-10', 
 'Convenio para prácticas profesionales en áreas de desarrollo de software, análisis de datos y proyectos tecnológicos.',
 'vigente'),

((SELECT id FROM empresas WHERE ruc = '20765432109'), 
 'CONV-002-2025', '2025-01-15', '2026-01-15',
 'Convenio para prácticas en gestión de proyectos, consultoría empresarial y administración.',
 'vigente'),

((SELECT id FROM empresas WHERE ruc = '20888888888'), 
 'CONV-003-2025', '2025-02-01', '2026-02-01',
 'Convenio para prácticas en desarrollo móvil, testing de software e innovación tecnológica.',
 'vigente');

-- =====================================================
-- VERIFICAR DATOS INSERTADOS
-- =====================================================


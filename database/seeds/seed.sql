-- Usuario administrador por defecto
INSERT INTO usuarios (email, password_hash, nombres, apellidos, rol) 
VALUES (
    'admin@unt.edu.pe',
    '$2a$10$rQYKhHjRrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrXrX',
    'Administrador',
    'Sistema',
    'admin'
);

-- Insertar datos de prueba para empresas
INSERT INTO empresas (ruc, razon_social, direccion, telefono, email_contacto) VALUES
('20123456789', 'Empresa Tecnológica SAC', 'Av. Principal 123', '923456789', 'contacto@tecnologica.com'),
('20987654321', 'Consultoría Empresarial', 'Calle Comercio 456', '987654321', 'info@consultoria.com');

-- Insertar ofertas de práctica de ejemplo
INSERT INTO ofertas_practica (empresa_id, titulo, descripcion, requisitos, fecha_inicio, fecha_fin, horas_requeridas, vacantes) VALUES
(1, 'Desarrollador Web Frontend', 'Desarrollo de interfaces web con React', 'Conocimientos en React, TypeScript', '2024-03-01', '2024-08-31', 480, 3),
(1, 'Data Analyst', 'Análisis de datos empresariales', 'SQL, Python, Power BI', '2024-03-15', '2024-09-15', 480, 2),
(2, 'Asistente de Proyectos', 'Apoyo en gestión de proyectos', 'Excel, organización, proactividad', '2024-04-01', '2024-10-01', 400, 2);
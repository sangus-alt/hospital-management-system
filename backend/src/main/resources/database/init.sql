```sql
-- backend/src/main/resources/database/init.sql

-- Drop database if it exists to ensure a clean state
DROP DATABASE IF EXISTS hospitaldb;
CREATE DATABASE hospitaldb;

-- Connect to the database
\c hospitaldb

-- Log start of execution
\echo 'Starting database initialization...'

-- Create Users table first (used by multiple modules)
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL
);

-- Create User Roles table
CREATE TABLE user_roles (
    user_id INTEGER NOT NULL REFERENCES users(id),
    role VARCHAR(50) NOT NULL,
    PRIMARY KEY (user_id, role)
);

\echo 'Users and User Roles tables created.'

-- Create Departments table
CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

\echo 'Departments table created.'

-- Create Queue Services table (moved up to resolve dependency with prestation_services)
CREATE TABLE queue_services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

\echo 'Queue Services table created.'

-- Create Patients table
CREATE TABLE patients (
    id SERIAL PRIMARY KEY,
    unique_id VARCHAR(36) NOT NULL UNIQUE,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    gender VARCHAR(10),
    date_of_birth DATE NOT NULL,
    nationality VARCHAR(100),
    id_type VARCHAR(50),
    id_number VARCHAR(50),
    address VARCHAR(255),
    phone VARCHAR(20),
    email VARCHAR(100),
    emergency_contact_phone VARCHAR(20),
    photo_path VARCHAR(255),
    department_id INTEGER REFERENCES departments(id)
);

\echo 'Patients table created.'

-- Create Consultations table
CREATE TABLE consultations (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    consultation_type VARCHAR(50) NOT NULL,
    start_time TIMESTAMP NOT NULL,
    end_time TIMESTAMP,
    department_id INTEGER REFERENCES departments(id),
    doctor_name VARCHAR(100),
    accompanying_person_name VARCHAR(100),
    accompanying_person_phone VARCHAR(20),
    origin VARCHAR(50),
    patient_status VARCHAR(50),
    clinical_document JSONB
);

\echo 'Consultations table created.'

-- Create Assurances table
CREATE TABLE assurances (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

\echo 'Assurances table created.'

-- Create Ticket Moderateurs table
CREATE TABLE ticket_moderateurs (
    id SERIAL PRIMARY KEY,
    assurance_id INTEGER NOT NULL REFERENCES assurances(id),
    prestation_type VARCHAR(100) NOT NULL,
    patient_percentage DOUBLE PRECISION NOT NULL,
    assurance_percentage DOUBLE PRECISION NOT NULL
);

\echo 'Ticket Moderateurs table created.'

-- Create Patient Assurances table
CREATE TABLE patient_assurances (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    assurance_id INTEGER REFERENCES assurances(id),
    assurance_number VARCHAR(50),
    ticket_moderateur_id INTEGER REFERENCES ticket_moderateurs(id),
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

\echo 'Patient Assurances table created.'

-- Create Prestations table
CREATE TABLE prestations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    default_price DOUBLE PRECISION NOT NULL,
    supplement DOUBLE PRECISION,
    prestation_class VARCHAR(50) NOT NULL,
    prestation_type VARCHAR(50) NOT NULL,
    prestation_family VARCHAR(50) NOT NULL
);

\echo 'Prestations table created.'

-- Create Prestation Services table
CREATE TABLE prestation_services (
    prestation_id INTEGER NOT NULL REFERENCES prestations(id),
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    PRIMARY KEY (prestation_id, service_id)
);

\echo 'Prestation Services table created.'

-- Create Prestation Groups table
CREATE TABLE prestation_groups (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    group_price DOUBLE PRECISION NOT NULL
);

\echo 'Prestation Groups table created.'

-- Create Prestation Group Items table
CREATE TABLE prestation_group_items (
    group_id INTEGER NOT NULL REFERENCES prestation_groups(id),
    prestation_id INTEGER NOT NULL REFERENCES prestations(id),
    PRIMARY KEY (group_id, prestation_id)
);

\echo 'Prestation Group Items table created.'

-- Create Factures table
CREATE TABLE factures (
    id SERIAL PRIMARY KEY,
    facture_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    praticien_name VARCHAR(100) NOT NULL,
    primary_assurance_id INTEGER REFERENCES patient_assurances(id),
    complementary_assurance_id INTEGER REFERENCES patient_assurances(id),
    total_amount DOUBLE PRECISION NOT NULL,
    patient_amount DOUBLE PRECISION,
    assurance_amount DOUBLE PRECISION,
    remaining_amount DOUBLE PRECISION,
    status VARCHAR(20) NOT NULL,
    cashier_name VARCHAR(100),
    additional_info TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP
);

\echo 'Factures table created.'

-- Create Facture Prestations table
CREATE TABLE facture_prestations (
    facture_id INTEGER NOT NULL REFERENCES factures(id),
    prestation_id INTEGER NOT NULL REFERENCES prestations(id),
    PRIMARY KEY (facture_id, prestation_id)
);

\echo 'Facture Prestations table created.'

-- Create Facture Prestation Groups table
CREATE TABLE facture_prestation_groups (
    facture_id INTEGER NOT NULL REFERENCES factures(id),
    group_id INTEGER NOT NULL REFERENCES prestation_groups(id),
    PRIMARY KEY (facture_id, group_id)
);

\echo 'Facture Prestation Groups table created.'

-- Create Audit Logs table
CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

\echo 'Audit Logs table created.'

-- Create Cash Registers table
CREATE TABLE cash_registers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    cashier_id INTEGER REFERENCES users(id),
    status VARCHAR(20) NOT NULL,
    opened_at TIMESTAMP NOT NULL,
    closed_at TIMESTAMP
);

\echo 'Cash Registers table created.'

-- Create Cash Transactions table
CREATE TABLE cash_transactions (
    id SERIAL PRIMARY KEY,
    cash_register_id INTEGER NOT NULL REFERENCES cash_registers(id),
    facture_id INTEGER NOT NULL REFERENCES factures(id),
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    assurance_id INTEGER REFERENCES assurances(id),
    practitioner_id INTEGER REFERENCES users(id),
    amount DOUBLE PRECISION NOT NULL,
    patient_amount DOUBLE PRECISION,
    assurance_amount DOUBLE PRECISION,
    payment_method VARCHAR(20) NOT NULL,
    transaction_type VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Cash Transactions table created.'

-- Create Cash Reports table
CREATE TABLE cash_reports (
    id SERIAL PRIMARY KEY,
    total_amount DOUBLE PRECISION NOT NULL,
    generated_at TIMESTAMP NOT NULL,
    generated_by INTEGER NOT NULL REFERENCES users(id)
);

\echo 'Cash Reports table created.'

-- Create Cash Report Registers table
CREATE TABLE cash_report_registers (
    report_id INTEGER NOT NULL REFERENCES cash_reports(id),
    cash_register_id INTEGER NOT NULL REFERENCES cash_registers(id),
    PRIMARY KEY (report_id, cash_register_id)
);

\echo 'Cash Report Registers table created.'

-- Create LIMS Departments table
CREATE TABLE lims_departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

\echo 'LIMS Departments table created.'

-- Create LIMS Tests table
CREATE TABLE lims_tests (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    unit VARCHAR(50) NOT NULL,
    department_id INTEGER NOT NULL REFERENCES lims_departments(id)
);

\echo 'LIMS Tests table created.'

-- Create LIMS Reference Ranges table
CREATE TABLE lims_reference_ranges (
    id SERIAL PRIMARY KEY,
    test_id INTEGER NOT NULL REFERENCES lims_tests(id),
    min_age INTEGER NOT NULL,
    max_age INTEGER NOT NULL,
    sex VARCHAR(10) NOT NULL,
    min_value DOUBLE PRECISION NOT NULL,
    max_value DOUBLE PRECISION NOT NULL,
    unit VARCHAR(50) NOT NULL
);

\echo 'LIMS Reference Ranges table created.'

-- Create LIMS Exam Orders table
CREATE TABLE lims_exam_orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    prescriber_id INTEGER REFERENCES users(id),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'LIMS Exam Orders table created.'

-- Create Exam Order Tests table
CREATE TABLE exam_order_tests (
    exam_order_id INTEGER NOT NULL REFERENCES lims_exam_orders(id),
    test_id INTEGER NOT NULL REFERENCES lims_tests(id),
    PRIMARY KEY (exam_order_id, test_id)
);

\echo 'Exam Order Tests table created.'

-- Create LIMS Test Results table
CREATE TABLE lims_test_results (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES lims_exam_orders(id),
    test_id INTEGER NOT NULL REFERENCES lims_tests(id),
    result_value DOUBLE PRECISION NOT NULL,
    status VARCHAR(20) NOT NULL,
    comments TEXT,
    recorded_at TIMESTAMP NOT NULL
);

\echo 'LIMS Test Results table created.'

-- Create RIS Imaging Types table
CREATE TABLE ris_imaging_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    body_part VARCHAR(100)
);

\echo 'RIS Imaging Types table created.'

-- Create RIS Exam Orders table
CREATE TABLE ris_exam_orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    prescriber_id INTEGER REFERENCES users(id),
    imaging_type_id INTEGER NOT NULL REFERENCES ris_imaging_types(id),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'RIS Exam Orders table created.'

-- Create RIS Images table
CREATE TABLE ris_images (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES ris_exam_orders(id),
    file_path VARCHAR(255) NOT NULL,
    file_type VARCHAR(10) NOT NULL,
    dicom_metadata TEXT,
    uploaded_at TIMESTAMP NOT NULL
);

\echo 'RIS Images table created.'

-- Create RIS Imaging Results table
CREATE TABLE ris_imaging_results (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES ris_exam_orders(id),
    report TEXT NOT NULL,
    annotations TEXT,
    recorded_at TIMESTAMP NOT NULL
);

\echo 'RIS Imaging Results table created.'

-- Create Rooms table
CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    number VARCHAR(50) NOT NULL,
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    type VARCHAR(20) NOT NULL
);

\echo 'Rooms table created.'

-- Create Beds table
CREATE TABLE beds (
    id SERIAL PRIMARY KEY,
    number VARCHAR(50) NOT NULL,
    room_id INTEGER NOT NULL REFERENCES rooms(id),
    status VARCHAR(20) NOT NULL
);

\echo 'Beds table created.'

-- Create Hospitalizations table
CREATE TABLE hospitalizations (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    bed_id INTEGER NOT NULL REFERENCES beds(id),
    admission_date TIMESTAMP NOT NULL,
    discharge_date TIMESTAMP,
    reason TEXT
);

\echo 'Hospitalizations table created.'

-- Create Clinical Documents table
CREATE TABLE clinical_documents (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    document_type VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Clinical Documents table created.'

-- Create Admission Forms table
CREATE TABLE admission_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Admission Forms table created.'

-- Create Discharge Forms table
CREATE TABLE discharge_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    discharge_reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Discharge Forms table created.'

-- Create Hospitalization Forms table
CREATE TABLE hospitalization_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    summary TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Hospitalization Forms table created.'

-- Create Transfer Forms table
CREATE TABLE transfer_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    destination_service_id INTEGER REFERENCES queue_services(id),
    destination_hospital TEXT,
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Transfer Forms table created.'

-- Create Birth Certificates table
CREATE TABLE birth_certificates (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    child_name VARCHAR(100) NOT NULL,
    birth_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Birth Certificates table created.'

-- Create Death Certificates table
CREATE TABLE death_certificates (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    death_date TIMESTAMP NOT NULL,
    cause TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Death Certificates table created.'

-- Create Release Forms table
CREATE TABLE release_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Release Forms table created.'

-- Create Medications table
CREATE TABLE medications (
    id SERIAL PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    stock INTEGER NOT NULL,
    manufacturer VARCHAR(100)
);

\echo 'Medications table created.'

-- Create Medication Lots table
CREATE TABLE medication_lots (
    id SERIAL PRIMARY KEY,
    medication_id INTEGER NOT NULL REFERENCES medications(id),
    lot_number VARCHAR(50) NOT NULL,
    quantity INTEGER NOT NULL,
    entry_date DATE NOT NULL,
    expiration_date DATE NOT NULL
);

\echo 'Medication Lots table created.'

-- Create Dispensations table
CREATE TABLE dispensations (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    medication_id INTEGER NOT NULL REFERENCES medications(id),
    quantity INTEGER NOT NULL,
    dispensation_date TIMESTAMP NOT NULL,
    prescription_id INTEGER
);

\echo 'Dispensations table created.'

-- Create Drug Interactions table
CREATE TABLE drug_interactions (
    id SERIAL PRIMARY KEY,
    medication_a_id INTEGER NOT NULL REFERENCES medications(id),
    medication_b_id INTEGER NOT NULL REFERENCES medications(id),
    description TEXT NOT NULL,
    severity VARCHAR(20) NOT NULL
);

\echo 'Drug Interactions table created.'

-- Create Certificate Templates table
CREATE TABLE certificate_templates (
    id SERIAL PRIMARY KEY,
    certificate_type VARCHAR(50) NOT NULL,
    default_content TEXT NOT NULL
);

\echo 'Certificate Templates table created.'

-- Create Medical Certificates table
CREATE TABLE medical_certificates (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    certificate_type VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    doctor_id INTEGER NOT NULL REFERENCES users(id)
);

\echo 'Medical Certificates table created.'

-- Create Report Templates table
CREATE TABLE report_templates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    module VARCHAR(50) NOT NULL,
    fields TEXT NOT NULL,
    filters TEXT NOT NULL,
    format VARCHAR(20) NOT NULL,
    created_by INTEGER NOT NULL REFERENCES users(id),
    created_at TIMESTAMP NOT NULL
);

\echo 'Report Templates table created.'

-- Create Reports table
CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    template_id INTEGER NOT NULL REFERENCES report_templates(id),
    data TEXT NOT NULL,
    generated_at TIMESTAMP NOT NULL,
    generated_by INTEGER NOT NULL REFERENCES users(id)
);

\echo 'Reports table created.'

-- Create System Configs table
CREATE TABLE system_configs (
    id SERIAL PRIMARY KEY,
    key VARCHAR(50) NOT NULL,
    value TEXT NOT NULL,
    description TEXT
);

\echo 'System Configs table created.'

-- Create Dashboards table
CREATE TABLE dashboards (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL REFERENCES users(id),
    name VARCHAR(100) NOT NULL,
    widgets TEXT NOT NULL
);

\echo 'Dashboards table created.'

-- Create Queue Tickets table
CREATE TABLE queue_tickets (
    id SERIAL PRIMARY KEY,
    ticket_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    order_number INTEGER NOT NULL,
    priority VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

\echo 'Queue Tickets table created.'

-- Create Queue Notifications table
CREATE TABLE queue_notifications (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES queue_tickets(id),
    user_id INTEGER NOT NULL REFERENCES users(id),
    message TEXT NOT NULL,
    sent_at TIMESTAMP NOT NULL
);

\echo 'Queue Notifications table created.'

-- Insert initial data
\echo 'Inserting initial data...'

INSERT INTO users (username, password, full_name) VALUES
('admin', '$2a$10$XURPShlNbj.9hEsXbO0G6uL4cZ3X9bW8jV3Y2z8z4b9f8g7h6j5k', 'Administrateur'),
('doctor1', '$2a$10$XURPShlNbj.9hEsXbO0G6uL4cZ3X9bW8jV3Y2z8z4b9f8g7h6j5k', 'Dr. Jean Dupont'),
('pharmacist1', '$2a$10$XURPShlNbj.9hEsXbO0G6uL4cZ3X9bW8jV3Y2z8z4b9f8g7h6j5k', 'Pharmacien Paul'),
('cashier1', '$2a$10$XURPShlNbj.9hEsXbO0G6uL4cZ3X9bW8jV3Y2z8z4b9f8g7h6j5k', 'Caissier Marie');

INSERT INTO user_roles (user_id, role) VALUES
(1, 'admin'),
(2, 'doctor'),
(3, 'pharmacist'),
(4, 'cashier');

INSERT INTO departments (name) VALUES
('Cardiology'), ('Neurology'), ('Orthopedics'), ('Pediatrics'), ('Maternity');

INSERT INTO queue_services (name, description) VALUES
('Consultation', 'Consultations médicales'),
('Laboratoire', 'Analyses de laboratoire'),
('Radiologie', 'Examens d’imagerie'),
('Infirmerie', 'Soins infirmiers');

INSERT INTO patients (unique_id, first_name, last_name, gender, date_of_birth, nationality, id_type, id_number, address, phone, email, emergency_contact_phone, photo_path, department_id) VALUES
('uuid-1234-5678', 'Jean', 'Dupont', 'MALE', '1990-01-01', 'French', 'ID_CARD', '123456789', '123 Rue de Paris', '0123456789', 'jean.dupont@example.com', '0987654321', '/photos/jean.jpg', 1),
('uuid-5678-9012', 'Marie', 'Curie', 'FEMALE', '1985-05-15', 'French', 'PASSPORT', '987654321', '456 Rue de Lyon', '0123456790', 'marie.curie@example.com', '0987654322', '/photos/marie.jpg', 2);

INSERT INTO assurances (name, description) VALUES
('Assurance A', 'Assurance de base'),
('Assurance B', 'Assurance premium');

INSERT INTO ticket_moderateurs (assurance_id, prestation_type, patient_percentage, assurance_percentage) VALUES
(1, 'Consultation Générale', 20.0, 80.0),
(1, 'Hospitalisation', 30.0, 70.0),
(2, 'Consultation Spécialisée', 15.0, 85.0),
(2, 'Chirurgie', 25.0, 75.0);

INSERT INTO patient_assurances (patient_id, assurance_id, assurance_number, ticket_moderateur_id, is_active) VALUES
(1, 1, 'ASS123', 1, TRUE),
(2, 2, 'ASS456', 3, TRUE);

INSERT INTO prestations (name, description, default_price, supplement, prestation_class, prestation_type, prestation_family) VALUES
('Consultation Générale', 'Consultation de base', 50.0, 0.0, 'Standard', 'Consultation', 'Médecine Générale'),
('Échographie', 'Examen par ultrasons', 100.0, 20.0, 'Premium', 'Examen', 'Imagerie'),
('Chirurgie Mineure', 'Petite intervention chirurgicale', 500.0, 50.0, 'Premium', 'Chirurgie', 'Chirurgie');

INSERT INTO prestation_services (prestation_id, service_id) VALUES
(1, 1),
(2, 3);

INSERT INTO prestation_groups (name, description, group_price) VALUES
('Pack Consultation + Échographie', 'Consultation et échographie combinées', 130.0);

INSERT INTO prestation_group_items (group_id, prestation_id) VALUES
(1, 1),
(1, 2);

INSERT INTO factures (facture_number, patient_id, praticien_name, primary_assurance_id, total_amount, patient_amount, assurance_amount, remaining_amount, status, cashier_name, additional_info, created_at) VALUES
('FACT001', 1, 'Dr. Jean Dupont', 1, 150.0, 30.0, 120.0, 0.0, 'PAID', 'Marie', 'Consultation + Échographie', '2025-08-03 09:00:00'),
('FACT002', 2, 'Dr. Jean Dupont', 2, 500.0, 125.0, 375.0, 0.0, 'PENDING', NULL, 'Chirurgie Mineure', '2025-08-03 10:00:00');

INSERT INTO facture_prestations (facture_id, prestation_id) VALUES
(1, 1),
(1, 2),
(2, 3);

INSERT INTO facture_prestation_groups (facture_id, group_id) VALUES
(1, 1);

INSERT INTO audit_logs (event_type, event_data) VALUES
('FACTURE_CREATED', '{"facture_id": 1, "patient_id": 1, "total_amount": 150.0}'),
('FACTURE_CREATED', '{"facture_id": 2, "patient_id": 2, "total_amount": 500.0}');

INSERT INTO cash_registers (name, service_id, cashier_id, status, opened_at) VALUES
('Caisse 1', 1, 4, 'OPEN', '2025-08-03 08:00:00'),
('Caisse 2', 3, 4, 'OPEN', '2025-08-03 08:00:00');

INSERT INTO cash_transactions (cash_register_id, facture_id, patient_id, assurance_id, practitioner_id, amount, patient_amount, assurance_amount, payment_method, transaction_type, created_at) VALUES
(1, 1, 1, 1, 2, 150.0, 30.0, 120.0, 'CASH', 'PAYMENT', '2025-08-03 09:30:00');

INSERT INTO cash_reports (total_amount, generated_at, generated_by) VALUES
(150.0, '2025-08-03 10:00:00', 4);

INSERT INTO cash_report_registers (report_id, cash_register_id) VALUES
(1, 1);

INSERT INTO lims_departments (name, description) VALUES
('Biochimie', 'Analyses biochimiques'),
('Sérologie', 'Tests sérologiques'),
('Hématologie', 'Analyses hématologiques'),
('Microbiologie', 'Cultures et antibiogrammes');

INSERT INTO lims_tests (name, description, unit, department_id) VALUES
('Glycémie', 'Mesure du glucose sanguin', 'mg/dL', 1),
('Cholestérol Total', 'Mesure du cholestérol', 'mg/dL', 1),
('HIV', 'Test sérologique HIV', 'Qualitatif', 2),
('NFS', 'Numération formule sanguine', '10^9/L', 3);

INSERT INTO lims_reference_ranges (test_id, min_age, max_age, sex, min_value, max_value, unit) VALUES
(1, 18, 60, 'Both', 60, 100, 'mg/dL'),
(1, 0, 17, 'Both', 70, 110, 'mg/dL'),
(2, 18, 60, 'Both', 100, 200, 'mg/dL'),
(3, 0, 100, 'Both', 0, 0, 'Qualitatif');

INSERT INTO lims_exam_orders (order_number, patient_id, prescriber_id, status, created_at) VALUES
('LIMS001', 1, 2, 'PENDING', '2025-08-03 09:00:00'),
('LIMS002', 2, 2, 'COMPLETED', '2025-08-03 10:00:00');

INSERT INTO exam_order_tests (exam_order_id, test_id) VALUES
(1, 1),
(1, 2),
(2, 3);

INSERT INTO lims_test_results (exam_order_id, test_id, result_value, status, comments, recorded_at) VALUES
(1, 1, 85.0, 'NORMAL', 'Résultat dans la norme', '2025-08-03 09:30:00'),
(2, 3, 0.0, 'NEGATIVE', 'Test HIV négatif', '2025-08-03 10:30:00');

INSERT INTO ris_imaging_types (name, description, body_part) VALUES
('IRM', 'Imagerie par résonance magnétique', 'Cerveau'),
('Scanner', 'Tomographie par ordinateur', 'Thorax'),
('Radiographie', 'Radiographie standard', 'Os'),
('Échographie', 'Imagerie par ultrasons', 'Abdomen');

INSERT INTO ris_exam_orders (order_number, patient_id, prescriber_id, imaging_type_id, status, created_at) VALUES
('RIS001', 1, 2, 1, 'PENDING', '2025-08-03 09:30:00'),
('RIS002', 2, 2, 2, 'COMPLETED', '2025-08-03 11:00:00');

INSERT INTO ris_images (exam_order_id, file_path, file_type, dicom_metadata, uploaded_at) VALUES
(1, '/images/ris001.dcm', 'DICOM', '{}', '2025-08-03 09:45:00'),
(2, '/images/ris002.dcm', 'DICOM', '{}', '2025-08-03 11:15:00');

INSERT INTO ris_imaging_results (exam_order_id, report, annotations, recorded_at) VALUES
(2, 'Résultats normaux, aucune anomalie détectée', 'Aucune', '2025-08-03 11:30:00');

INSERT INTO rooms (number, service_id, type) VALUES
('101', 1, 'SINGLE'),
('102', 1, 'DOUBLE');

INSERT INTO beds (number, room_id, status) VALUES
('101A', 1, 'OCCUPIED'),
('102A', 2, 'AVAILABLE');

INSERT INTO hospitalizations (patient_id, bed_id, admission_date, reason) VALUES
(1, 1, '2025-08-03 08:00:00', 'Consultation cardiologique'),
(2, 2, '2025-08-03 09:00:00', 'Examen neurologique');

INSERT INTO clinical_documents (hospitalization_id, document_type, content, created_at) VALUES
(1, 'NOTE', 'Patient stable, sous observation', '2025-08-03 08:30:00');

INSERT INTO admission_forms (hospitalization_id, reason, created_at) VALUES
(1, 'Consultation cardiologique', '2025-08-03 08:00:00');

INSERT INTO certificate_templates (certificate_type, default_content) VALUES
('WORK_EXCUSE', 'Certificat d’arrêt de travail pour {patient_name}.'),
('FITNESS', 'Certificat d’aptitude pour {patient_name}.');

INSERT INTO medical_certificates (patient_id, certificate_type, content, created_at, doctor_id) VALUES
(1, 'WORK_EXCUSE', 'Certificat d’arrêt de travail pour Jean Dupont.', '2025-08-03 09:00:00', 2),
(2, 'FITNESS', 'Certificat d’aptitude pour Marie Curie.', '2025-08-03 10:00:00', 2);

INSERT INTO report_templates (name, module, fields, filters, format, created_by, created_at) VALUES
('Taux Occupation', 'HOSPITALIZATION', '{"fields": ["number", "status"]}', '{"status": "OCCUPIED"}', 'PDF', 1, '2025-08-03 08:00:00'),
('Stock Médicaments', 'PHARMACY', '{"fields": ["name", "stock"]}', '{"stock": {"lt": 500}}', 'EXCEL', 1, '2025-08-03 08:00:00');

INSERT INTO reports (template_id, data, generated_at, generated_by) VALUES
(1, '{"data": [{"number": "101A", "status": "OCCUPIED"}]}', '2025-08-03 08:30:00', 2);

INSERT INTO system_configs (key, value, description) VALUES
('LOGO', '/path/to/hospital_logo.png', 'Chemin du logo de l’hôpital'),
('HOSPITAL_NAME', 'Hôpital Général', 'Nom de l’hôpital'),
('CURRENCY', 'EUR', 'Devise utilisée');

INSERT INTO dashboards (user_id, name, widgets) VALUES
(1, 'Tableau de Bord Admin', '{"widgets": [{"type": "chart", "module": "HOSPITALIZATION", "title": "Taux d’occupation"}]}'),
(2, 'Tableau de Bord Médecin', '{"widgets": [{"type": "chart", "module": "PATIENT", "title": "Patients suivis"}]}');

INSERT INTO queue_tickets (ticket_number, patient_id, service_id, order_number, priority, status, created_at) VALUES
('TICKET001', 1, 1, 1, 'HIGH', 'WAITING', '2025-08-03 08:00:00'),
('TICKET002', 2, 3, 2, 'MEDIUM', 'IN_PROGRESS', '2025-08-03 09:00:00');

INSERT INTO queue_notifications (ticket_id, user_id, message, sent_at) VALUES
(1, 2, 'Patient Jean Dupont en attente pour consultation', '2025-08-03 08:05:00');

INSERT INTO medications (code, name, description, stock, manufacturer) VALUES
('MED001', 'Paracetamol', 'Pain reliever', 1000, 'PharmaCorp'),
('MED002', 'Ibuprofen', 'Anti-inflammatory', 500, 'Medico');

INSERT INTO medication_lots (medication_id, lot_number, quantity, entry_date, expiration_date) VALUES
(1, 'LOT001', 500, '2025-01-01', '2026-01-01'),
(2, 'LOT002', 200, '2025-02-01', '2026-02-01');

INSERT INTO dispensations (patient_id, medication_id, quantity, dispensation_date) VALUES
(1, 1, 10, '2025-08-03 09:00:00'),
(2, 2, 5, '2025-08-03 10:00:00');

INSERT INTO drug_interactions (medication_a_id, medication_b_id, description, severity) VALUES
(1, 2, 'Interaction modérée entre Paracetamol et Ibuprofen', 'MODERATE');

\echo 'Database initialization completed.'
```

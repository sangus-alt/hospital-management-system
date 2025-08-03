CREATE DATABASE hospitaldb;

CREATE TABLE departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL
);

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

CREATE TABLE assurances (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT
);

CREATE TABLE ticket_moderateurs (
    id SERIAL PRIMARY KEY,
    assurance_id INTEGER NOT NULL REFERENCES assurances(id),
    prestation_type VARCHAR(100) NOT NULL,
    patient_percentage DOUBLE PRECISION NOT NULL,
    assurance_percentage DOUBLE PRECISION NOT NULL
);

CREATE TABLE patient_assurances (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    assurance_id INTEGER REFERENCES assurances(id),
    assurance_number VARCHAR(50),
    ticket_moderateur_id INTEGER REFERENCES ticket_moderateurs(id),
    is_active BOOLEAN NOT NULL DEFAULT TRUE
);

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

CREATE TABLE prestation_services (
    prestation_id INTEGER NOT NULL REFERENCES prestations(id),
    service_id INTEGER NOT NULL
);

CREATE TABLE prestation_groups (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    group_price DOUBLE PRECISION NOT NULL
);

CREATE TABLE prestation_group_items (
    group_id INTEGER NOT NULL REFERENCES prestation_groups(id),
    prestation_id INTEGER NOT NULL REFERENCES prestations(id)
);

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

CREATE TABLE facture_prestations (
    facture_id INTEGER NOT NULL REFERENCES factures(id),
    prestation_id INTEGER NOT NULL REFERENCES prestations(id)
);

CREATE TABLE facture_prestation_groups (
    facture_id INTEGER NOT NULL REFERENCES factures(id),
    group_id INTEGER NOT NULL REFERENCES prestation_groups(id)
);

CREATE TABLE audit_logs (
    id SERIAL PRIMARY KEY,
    event_type VARCHAR(50) NOT NULL,
    event_data JSONB NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO departments (name) VALUES ('Cardiology'), ('Neurology'), ('Orthopedics'), ('Pediatrics'), ('Maternity');
INSERT INTO assurances (name, description) VALUES ('Assurance A', 'Assurance de base'), ('Assurance B', 'Assurance premium');
INSERT INTO ticket_moderateurs (assurance_id, prestation_type, patient_percentage, assurance_percentage) 
VALUES 
(1, 'Consultation Générale', 20.0, 80.0),
(1, 'Hospitalisation', 30.0, 70.0),
(2, 'Consultation Spécialisée', 15.0, 85.0),
(2, 'Chirurgie', 25.0, 75.0);
INSERT INTO prestations (name, description, default_price, supplement, prestation_class, prestation_type, prestation_family) 
VALUES 
('Consultation Générale', 'Consultation de base', 50.0, 0.0, 'Standard', 'Consultation', 'Médecine Générale'),
('Échographie', 'Examen par ultrasons', 100.0, 20.0, 'Premium', 'Examen', 'Imagerie'),
('Chirurgie Mineure', 'Petite intervention chirurgicale', 500.0, 50.0, 'Premium', 'Chirurgie', 'Chirurgie');
INSERT INTO prestation_groups (name, description, group_price) 
VALUES ('Pack Consultation + Échographie', 'Consultation et échographie combinées', 130.0);
INSERT INTO prestation_group_items (group_id, prestation_id) VALUES (1, 1), (1, 2);
-- Existing tables from previous modules (patients, assurances, factures, etc.) are assumed to be present
-- Adding LIMS tables
CREATE TABLE lims_departments (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

CREATE TABLE lims_tests (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    unit VARCHAR(50) NOT NULL,
    department_id INTEGER NOT NULL REFERENCES lims_departments(id)
);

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

CREATE TABLE lims_exam_orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    prescriber_id INTEGER REFERENCES users(id),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE exam_order_tests (
    exam_order_id INTEGER NOT NULL REFERENCES lims_exam_orders(id),
    test_id INTEGER NOT NULL REFERENCES lims_tests(id)
);

CREATE TABLE lims_test_results (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES lims_exam_orders(id),
    test_id INTEGER NOT NULL REFERENCES lims_tests(id),
    result_value DOUBLE PRECISION NOT NULL,
    status VARCHAR(20) NOT NULL,
    comments TEXT,
    recorded_at TIMESTAMP NOT NULL
);

-- Insert initial data
INSERT INTO lims_departments (name, description) VALUES 
('Biochimie', 'Analyses biochimiques'),
('Sérologie', 'Tests sérologiques'),
('Hématologie', 'Analyses hématologiques'),
('Microbiologie', 'Cultures et antibiogrammes'),
('Immunologie', 'Tests immunologiques'),
('Hormonologie', 'Dosages hormonaux'),
('Anatomo-pathologie', 'Analyse de tissus'),
('Génétique/Moléculaire', 'Tests PCR et séquençage');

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
-- Existing tables from previous modules (patients, assurances, factures, lims_*, etc.) are assumed to be present
-- Adding RIS tables
CREATE TABLE ris_imaging_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    body_part VARCHAR(100)
);

CREATE TABLE ris_exam_orders (
    id SERIAL PRIMARY KEY,
    order_number VARCHAR(50) NOT NULL UNIQUE,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    prescriber_id INTEGER REFERENCES users(id),
    imaging_type_id INTEGER NOT NULL REFERENCES ris_imaging_types(id),
    status VARCHAR(20) NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE ris_images (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES ris_exam_orders(id),
    file_path VARCHAR(255) NOT NULL,
    file_type VARCHAR(10) NOT NULL,
    dicom_metadata TEXT,
    uploaded_at TIMESTAMP NOT NULL
);

CREATE TABLE ris_imaging_results (
    id SERIAL PRIMARY KEY,
    exam_order_id INTEGER NOT NULL REFERENCES ris_exam_orders(id),
    report TEXT NOT NULL,
    annotations TEXT,
    recorded_at TIMESTAMP NOT NULL
);

-- Insert initial data
INSERT INTO ris_imaging_types (name, description, body_part) VALUES 
('IRM', 'Imagerie par résonance magnétique', 'Cerveau'),
('Scanner', 'Tomographie par ordinateur', 'Thorax'),
('Radiographie', 'Radiographie standard', 'Os'),
('Échographie', 'Imagerie par ultrasons', 'Abdomen');
-- Existing tables from previous modules (patients, assurances, factures, lims_*, ris_*, etc.) are assumed to be present
-- Adding Queue tables

CREATE TABLE queue_services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT
);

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

CREATE TABLE queue_notifications (
    id SERIAL PRIMARY KEY,
    ticket_id INTEGER NOT NULL REFERENCES queue_tickets(id),
    user_id INTEGER NOT NULL REFERENCES users(id),
    message TEXT NOT NULL,
    sent_at TIMESTAMP NOT NULL
);

-- Insert initial data
INSERT INTO queue_services (name, description) VALUES 
('Consultation', 'Consultations médicales'),
('Laboratoire', 'Analyses de laboratoire'),
('Radiologie', 'Examens d’imagerie'),
('Infirmerie', 'Soins infirmiers');

-- Existing tables from previous modules (patients, assurances, factures, lims_*, ris_*, queue_*, etc.) are assumed to be present
-- Adding Cash tables

CREATE TABLE cash_registers (
    id SERIAL PRIMARY KEY,
    name VARCHAR(50) NOT NULL UNIQUE,
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    cashier_id INTEGER REFERENCES users(id),
    status VARCHAR(20) NOT NULL,
    opened_at TIMESTAMP NOT NULL,
    closed_at TIMESTAMP
);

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

CREATE TABLE cash_reports (
    id SERIAL PRIMARY KEY,
    total_amount DOUBLE PRECISION NOT NULL,
    generated_at TIMESTAMP NOT NULL,
    generated_by VARCHAR(100) NOT NULL
);

CREATE TABLE cash_report_registers (
    report_id INTEGER NOT NULL REFERENCES cash_reports(id),
    cash_register_id INTEGER NOT NULL REFERENCES cash_registers(id),
    PRIMARY KEY (report_id, cash_register_id)
);
-- Existing tables from previous modules (patients, assurances, factures, lims_*, ris_*, queue_*, cash_*, etc.) are assumed to be present
-- Adding Hospitalization tables

CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    number VARCHAR(50) NOT NULL,
    service_id INTEGER NOT NULL REFERENCES queue_services(id),
    type VARCHAR(20) NOT NULL
);

CREATE TABLE beds (
    id SERIAL PRIMARY KEY,
    number VARCHAR(50) NOT NULL,
    room_id INTEGER NOT NULL REFERENCES rooms(id),
    status VARCHAR(20) NOT NULL
);

CREATE TABLE hospitalizations (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    bed_id INTEGER NOT NULL REFERENCES beds(id),
    admission_date TIMESTAMP NOT NULL,
    discharge_date TIMESTAMP,
    reason TEXT
);

CREATE TABLE clinical_documents (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    document_type VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE admission_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE discharge_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    discharge_reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE hospitalization_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    summary TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE transfer_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    destination_service_id INTEGER REFERENCES queue_services(id),
    destination_hospital TEXT,
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE birth_certificates (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    child_name VARCHAR(100) NOT NULL,
    birth_date TIMESTAMP NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE death_certificates (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    death_date TIMESTAMP NOT NULL,
    cause TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE release_forms (
    id SERIAL PRIMARY KEY,
    hospitalization_id INTEGER NOT NULL REFERENCES hospitalizations(id),
    reason TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL
);

-- Existing tables from previous modules (patients, hospitalizations, etc.) are assumed to be present
-- Adding Pharmacy tables
CREATE TABLE medications (
    id SERIAL PRIMARY KEY,
    code VARCHAR(50) NOT NULL UNIQUE,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    stock INTEGER NOT NULL,
    manufacturer VARCHAR(100)
);

CREATE TABLE medication_lots (
    id SERIAL PRIMARY KEY,
    medication_id INTEGER NOT NULL REFERENCES medications(id),
    lot_number VARCHAR(50) NOT NULL,
    quantity INTEGER NOT NULL,
    entry_date DATE NOT NULL,
    expiration_date DATE NOT NULL
);

CREATE TABLE dispensations (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    medication_id INTEGER NOT NULL REFERENCES medications(id),
    quantity INTEGER NOT NULL,
    dispensation_date TIMESTAMP NOT NULL,
    prescription_id INTEGER
);

CREATE TABLE drug_interactions (
    id SERIAL PRIMARY KEY,
    medication_a_id INTEGER NOT NULL REFERENCES medications(id),
    medication_b_id INTEGER NOT NULL REFERENCES medications(id),
    description TEXT NOT NULL,
    severity VARCHAR(20) NOT NULL
);

-- Adding Certificates tables
CREATE TABLE certificate_templates (
    id SERIAL PRIMARY KEY,
    certificate_type VARCHAR(50) NOT NULL,
    default_content TEXT NOT NULL
);

CREATE TABLE medical_certificates (
    id SERIAL PRIMARY KEY,
    patient_id INTEGER NOT NULL REFERENCES patients(id),
    certificate_type VARCHAR(50) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP NOT NULL,
    doctor_id INTEGER NOT NULL
);
-- Existing tables from previous modules (patients, hospitalizations, medications, etc.) are assumed to be present
-- Adding Reports tables
CREATE TABLE report_templates (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    module VARCHAR(50) NOT NULL,
    fields TEXT NOT NULL,
    filters TEXT NOT NULL,
    format VARCHAR(20) NOT NULL,
    created_by INTEGER NOT NULL,
    created_at TIMESTAMP NOT NULL
);

CREATE TABLE reports (
    id SERIAL PRIMARY KEY,
    template_id INTEGER NOT NULL REFERENCES report_templates(id),
    data TEXT NOT NULL,
    generated_at TIMESTAMP NOT NULL,
    generated_by INTEGER NOT NULL
);

-- Adding Config tables
CREATE TABLE system_configs (
    id SERIAL PRIMARY KEY,
    key VARCHAR(50) NOT NULL,
    value TEXT NOT NULL,
    description TEXT
);

CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL
);

CREATE TABLE user_roles (
    user_id INTEGER NOT NULL REFERENCES users(id),
    role VARCHAR(50) NOT NULL
);

-- Adding Dashboard tables
CREATE TABLE dashboards (
    id SERIAL PRIMARY KEY,
    user_id INTEGER NOT NULL,
    name VARCHAR(100) NOT NULL,
    widgets TEXT NOT NULL
);
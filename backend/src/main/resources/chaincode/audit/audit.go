package main

import (
    "encoding/json"
    "fmt"
    "github.com/hyperledger/fabric-contract-api-go/contractapi"
)

type SmartContract struct {
    contractapi.Contract
}

type AuditLog struct {
    EventType string `json:"eventType"`
    PatientId string `json:"patientId"`
    Details   string `json:"details"`
    Timestamp string `json:"timestamp"`
}

func (s *SmartContract) LogPatientCreation(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_CREATION",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientUpdate(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_UPDATE",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientDeletion(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_DELETION",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConsultationCreation(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "CONSULTATION_CREATION",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConsultationUpdate(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "CONSULTATION_UPDATE",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConsultationDeletion(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "CONSULTATION_DELETION",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogAssuranceCreation(ctx contractapi.TransactionContextInterface, assuranceId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "ASSURANCE_CREATION",
        PatientId: assuranceId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(assuranceId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogAssuranceUpdate(ctx contractapi.TransactionContextInterface, assuranceId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "ASSURANCE_UPDATE",
        PatientId: assuranceId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(assuranceId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogAssuranceDeletion(ctx contractapi.TransactionContextInterface, assuranceId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "ASSURANCE_DELETION",
        PatientId: assuranceId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(assuranceId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientAssuranceAssignment(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_ASSURANCE_ASSIGNMENT",
        PatientId: patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPrestationCreation(ctx contractapi.TransactionContextInterface, prestationId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PRESTATION_CREATION",
        PatientId: prestationId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(prestationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPrestationGroupCreation(ctx contractapi.TransactionContextInterface, groupId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PRESTATION_GROUP_CREATION",
        PatientId: groupId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(groupId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogFactureCreation(ctx contractapi.TransactionContextInterface, factureNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "FACTURE_CREATION",
        PatientId: patientId,
        Details:   factureNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogFactureVerification(ctx contractapi.TransactionContextInterface, factureNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "FACTURE_VERIFICATION",
        PatientId: patientId,
        Details:   factureNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogFactureValidation(ctx contractapi.TransactionContextInterface, factureNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "FACTURE_VALIDATION",
        PatientId: patientId,
        Details:   factureNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogFacturePayment(ctx contractapi.TransactionContextInterface, factureNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "FACTURE_PAYMENT",
        PatientId: patientId,
        Details:   factureNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogFactureCancellation(ctx contractapi.TransactionContextInterface, factureNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "FACTURE_CANCELLATION",
        PatientId: patientId,
        Details:   factureNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}
package main

import (
    "encoding/json"
    "fmt"
    "github.com/hyperledger/fabric-contract-api-go/contractapi"
)

type SmartContract struct {
    contractapi.Contract
}

type AuditLog struct {
    EventType string `json:"eventType"`
    EntityId  string `json:"entityId"`
    Details   string `json:"details"`
    Timestamp string `json:"timestamp"`
}

func (s *SmartContract) LogPatientCreation(ctx contractapi.TransactionContextInterface, patientId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_CREATION",
        EntityId:  patientId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(patientId+"_"+timestamp, logBytes)
}

// ... (other existing methods for Patient, Consultation, Assurance, Facturation)

func (s *SmartContract) LogDepartmentCreation(ctx contractapi.TransactionContextInterface, departmentId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "DEPARTMENT_CREATION",
        EntityId:  departmentId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(departmentId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogTestCreation(ctx contractapi.TransactionContextInterface, testId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "TEST_CREATION",
        EntityId:  testId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(testId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogReferenceRangeCreation(ctx contractapi.TransactionContextInterface, rangeId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "REFERENCE_RANGE_CREATION",
        EntityId:  rangeId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(rangeId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogExamOrderCreation(ctx contractapi.TransactionContextInterface, orderNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "EXAM_ORDER_CREATION",
        EntityId:  orderNumber,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(orderNumber+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogTestResult(ctx contractapi.TransactionContextInterface, resultId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "TEST_RESULT",
        EntityId:  resultId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(resultId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}

// Existing methods for Patient, Consultation, Assurance, Facturation, LIMS...

func (s *SmartContract) LogImagingTypeCreation(ctx contractapi.TransactionContextInterface, imagingTypeId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "IMAGING_TYPE_CREATION",
        EntityId:  imagingTypeId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(imagingTypeId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogExamOrderCreation(ctx contractapi.TransactionContextInterface, orderNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "IMAGING_EXAM_ORDER_CREATION",
        EntityId:  orderNumber,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(orderNumber+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogImageUpload(ctx contractapi.TransactionContextInterface, imageId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "IMAGE_UPLOAD",
        EntityId:  imageId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(imageId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogImagingResult(ctx contractapi.TransactionContextInterface, resultId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "IMAGING_RESULT",
        EntityId:  resultId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(resultId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}

func (s *SmartContract) LogServiceCreation(ctx contractapi.TransactionContextInterface, serviceId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "SERVICE_CREATION",
        EntityId:  serviceId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(serviceId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogTicketCreation(ctx contractapi.TransactionContextInterface, ticketNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "TICKET_CREATION",
        EntityId:  ticketNumber,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(ticketNumber+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogTicketStatusUpdate(ctx contractapi.TransactionContextInterface, ticketNumber string, status string, timestamp string) error {
    log := AuditLog{
        EventType: "TICKET_STATUS_UPDATE",
        EntityId:  ticketNumber,
        Details:   status,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(ticketNumber+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogTicketCall(ctx contractapi.TransactionContextInterface, ticketNumber string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "TICKET_CALL",
        EntityId:  ticketNumber,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(ticketNumber+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}

// Existing methods for Patient, Consultation, Assurance, Facturation, LIMS, RIS, Queue...

func (s *SmartContract) LogCashRegisterCreation(ctx contractapi.TransactionContextInterface, registerName string, serviceName string, timestamp string) error {
    log := AuditLog{
        EventType: "CASH_REGISTER_CREATION",
        EntityId:  registerName,
        Details:   serviceName,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(registerName+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogCashRegisterClosure(ctx contractapi.TransactionContextInterface, registerName string, timestamp string) error {
    log := AuditLog{
        EventType: "CASH_REGISTER_CLOSURE",
        EntityId:  registerName,
        Details:   "Closed",
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(registerName+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogCashTransaction(ctx contractapi.TransactionContextInterface, transactionId string, patientId string, transactionType string, timestamp string) error {
    log := AuditLog{
        EventType: "CASH_TRANSACTION",
        EntityId:  transactionId,
        Details:   patientId + ":" + transactionType,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(transactionId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogCashReport(ctx contractapi.TransactionContextInterface, reportId string, generatedBy string, timestamp string) error {
    log := AuditLog{
        EventType: "CASH_REPORT",
        EntityId:  reportId,
        Details:   generatedBy,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(reportId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}
// Existing methods for Patient, Consultation, Assurance, Facturation, LIMS, RIS, Queue, Cash...

func (s *SmartContract) LogRoomCreation(ctx contractapi.TransactionContextInterface, roomId string, roomNumber string, timestamp string) error {
    log := AuditLog{
        EventType: "ROOM_CREATION",
        EntityId:  roomId,
        Details:   roomNumber,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(roomId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogBedCreation(ctx contractapi.TransactionContextInterface, bedId string, bedDetails string, timestamp string) error {
    log := AuditLog{
        EventType: "BED_CREATION",
        EntityId:  bedId,
        Details:   bedDetails,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(bedId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientAdmission(ctx contractapi.TransactionContextInterface, hospitalizationId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_ADMISSION",
        EntityId:  hospitalizationId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(hospitalizationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientDischarge(ctx contractapi.TransactionContextInterface, hospitalizationId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_DISCHARGE",
        EntityId:  hospitalizationId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(hospitalizationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogPatientTransfer(ctx contractapi.TransactionContextInterface, hospitalizationId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "PATIENT_TRANSFER",
        EntityId:  hospitalizationId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(hospitalizationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogBirthCertificate(ctx contractapi.TransactionContextInterface, certificateId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "BIRTH_CERTIFICATE",
        EntityId:  certificateId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(certificateId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogDeathCertificate(ctx contractapi.TransactionContextInterface, certificateId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "DEATH_CERTIFICATE",
        EntityId:  certificateId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(certificateId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogReleaseForm(ctx contractapi.TransactionContextInterface, formId string, patientId string, timestamp string) error {
    log := AuditLog{
        EventType: "RELEASE_FORM",
        EntityId:  formId,
        Details:   patientId,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(formId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogClinicalDocument(ctx contractapi.TransactionContextInterface, documentId string, patientId string, documentType string, timestamp string) error {
    log := AuditLog{
        EventType: "CLINICAL_DOCUMENT",
        EntityId:  documentId,
        Details:   patientId + ":" + documentType,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(documentId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}
// Existing methods for Patient, Hospitalization, etc...

func (s *SmartContract) LogMedicationCreation(ctx contractapi.TransactionContextInterface, medicationId string, code string, timestamp string) error {
    log := AuditLog{
        EventType: "MEDICATION_CREATION",
        EntityId:  medicationId,
        Details:   code,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(medicationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogMedicationLotAddition(ctx contractapi.TransactionContextInterface, lotId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "MEDICATION_LOT_ADDITION",
        EntityId:  lotId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(lotId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogDispensation(ctx contractapi.TransactionContextInterface, dispensationId string, patientId string, medicationCode string, timestamp string) error {
    log := AuditLog{
        EventType: "DISPENSATION",
        EntityId:  dispensationId,
        Details:   patientId + ":" + medicationCode,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(dispensationId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogDrugInteraction(ctx contractapi.TransactionContextInterface, interactionId string, details string, timestamp string) error {
    log := AuditLog{
        EventType: "DRUG_INTERACTION",
        EntityId:  interactionId,
        Details:   details,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(interactionId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogMedicalCertificate(ctx contractapi.TransactionContextInterface, certificateId string, patientId string, certificateType string, timestamp string) error {
    log := AuditLog{
        EventType: "MEDICAL_CERTIFICATE",
        EntityId:  certificateId,
        Details:   patientId + ":" + certificateType,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(certificateId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogCertificateTemplate(ctx contractapi.TransactionContextInterface, templateId string, certificateType string, timestamp string) error {
    log := AuditLog{
        EventType: "CERTIFICATE_TEMPLATE",
        EntityId:  templateId,
        Details:   certificateType,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(templateId+"_"+timestamp, logBytes)
}

func main() {
    chaincode, err := contractapi.NewChaincode(&SmartContract{})
    if err != nil {
        fmt.Printf("Error creating audit chaincode: %s", err.Error())
        return
    }
    if err := chaincode.Start(); err != nil {
        fmt.Printf("Error starting audit chaincode: %s", err.Error())
    }
}

kubernetes/opa-poli
// Existing methods for Patient, Hospitalization, Pharmacy, Certificates...

func (s *SmartContract) LogReportTemplateCreation(ctx contractapi.TransactionContextInterface, templateId string, name string, timestamp string) error {
    log := AuditLog{
        EventType: "REPORT_TEMPLATE_CREATION",
        EntityId:  templateId,
        Details:   name,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(templateId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogReportGeneration(ctx contractapi.TransactionContextInterface, reportId string, templateName string, timestamp string) error {
    log := AuditLog{
        EventType: "REPORT_GENERATION",
        EntityId:  reportId,
        Details:   templateName,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(reportId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogReportTemplateDeletion(ctx contractapi.TransactionContextInterface, templateId string, timestamp string) error {
    log := AuditLog{
        EventType: "REPORT_TEMPLATE_DELETION",
        EntityId:  templateId,
        Details:   "",
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(templateId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConfigCreation(ctx contractapi.TransactionContextInterface, configId string, key string, timestamp string) error {
    log := AuditLog{
        EventType: "CONFIG_CREATION",
        EntityId:  configId,
        Details:   key,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(configId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConfigUpdate(ctx contractapi.TransactionContextInterface, configId string, key string, timestamp string) error {
    log := AuditLog{
        EventType: "CONFIG_UPDATE",
        EntityId:  configId,
        Details:   key,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(configId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogConfigDeletion(ctx contractapi.TransactionContextInterface, configId string, timestamp string) error {
    log := AuditLog{
        EventType: "CONFIG_DELETION",
        EntityId:  configId,
        Details:   "",
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(configId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogUserCreation(ctx contractapi.TransactionContextInterface, userId string, username string, timestamp string) error {
    log := AuditLog{
        EventType: "USER_CREATION",
        EntityId:  userId,
        Details:   username,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(userId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogUserUpdate(ctx contractapi.TransactionContextInterface, userId string, username string, timestamp string) error {
    log := AuditLog{
        EventType: "USER_UPDATE",
        EntityId:  userId,
        Details:   username,
        Timestamp: timestamp,
    }
    logBytes, _ := json.Marshal(log)
    return ctx.GetStub().PutState(userId+"_"+timestamp, logBytes)
}

func (s *SmartContract) LogUserDeletion(ctx contractapi.TransactionContextInterface, userId string, timestamp string) error {
    log := AuditLog{
        EventType: "USER_DELETION",
        EntityId:  userId,
        Details:   "",
        Timestamp: timestamp,
    }
    logBytes, _
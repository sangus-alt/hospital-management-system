package authz

default allow = false

allow {
    input.method == "GET"
    input.path == "/actuator/health"
}

allow {
    input.method == "GET"
    input.path == "/actuator/prometheus"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/patients"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/patients"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/consultations"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/consultations"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "GET"
    input.path == "/api/assurances"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "POST"
    input.path == "/api/assurances"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/factures"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "POST"
    input.path == "/api/factures"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "PUT"
    input.path == "/api/factures/verify"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "PUT"
    input.path == "/api/factures/validate"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "PUT"
    input.path == "/api/factures/pay"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "PUT"
    input.path == "/api/factures/cancel"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "GET"
    input.path == "/api/lims/departments"
    input.user.roles[_] == "lab_technician"
}

allow {
    input.method == "POST"
    input.path == "/api/lims/department"
    input.user.roles[_] == "lab_admin"
}

allow {
    input.method == "GET"
    input.path == "/api/lims/tests"
    input.user.roles[_] == "lab_technician"
}

allow {
    input.method == "POST"
    input.path == "/api/lims/test"
    input.user.roles[_] == "lab_admin"
}

allow {
    input.method == "POST"
    input.path == "/api/lims/reference-range"
    input.user.roles[_] == "lab_admin"
}

allow {
    input.method == "GET"
    input.path == "/api/lims/exam-orders"
    input.user.roles[_] == "lab_technician"
}

allow {
    input.method == "POST"
    input.path == "/api/lims/exam-order"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/lims/test-result"
    input.user.roles[_] == "lab_technician"
}

allow {
    input.method == "GET"
    input.path == "/api/ris/imaging-types"
    input.user.roles[_] == "radiologist"
}

allow {
    input.method == "POST"
    input.path == "/api/ris/imaging-type"
    input.user.roles[_] == "radiology_admin"
}

allow {
    input.method == "GET"
    input.path == "/api/ris/exam-orders"
    input.user.roles[_] == "radiologist"
}

allow {
    input.method == "POST"
    input.path == "/api/ris/exam-order"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/ris/exam-order/{examOrderId}/image"
    input.user.roles[_] == "radiologist"
}

allow {
    input.method == "POST"
    input.path == "/api/ris/result"
    input.user.roles[_] == "radiologist"
}

allow {
    input.method == "GET"
    input.path == "/api/ris/exam-orders/{examOrderId}/images"
    input.user.roles[_] == "radiologist"
}

allow {
    input.method == "GET"
    input.path == "/api/queue/services"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "POST"
    input.path == "/api/queue/service"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/queue/tickets"
    input.user.roles[_] == ["admin", "doctor", "nurse", "lab_technician", "radiologist"]
}

allow {
    input.method == "POST"
    input.path == "/api/queue/ticket"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "PUT"
    input.path == "/api/queue/ticket/{ticketId}/status"
    input.user.roles[_] == ["doctor", "nurse", "lab_technician", "radiologist"]
}

allow {
    input.method == "POST"
    input.path == "/api/queue/service/{serviceId}/call-next"
    input.user.roles[_] == ["doctor", "nurse", "lab_technician", "radiologist"]
}

allow {
    input.method == "GET"
    input.path == "/api/cash/registers"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "POST"
    input.path == "/api/cash/register"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "PUT"
    input.path == "/api/cash/register/{cashRegisterId}/close"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "POST"
    input.path == "/api/cash/transaction"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "POST"
    input.path == "/api/cash/report"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "GET"
    input.path == "/api/cash/transactions"
    input.user.roles[_] == "cashier"
}
package authz

default allow = false

allow {
    input.method == "GET"
    input.path == "/actuator/health"
}

allow {
    input.method == "GET"
    input.path == "/actuator/prometheus"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/patients"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/patients"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/consultations"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/consultations"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "GET"
    input.path == "/api/assurances"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "POST"
    input.path == "/api/assurances"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/factures"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "POST"
    input.path == "/api/factures"
    input.user.roles[_] == "cashier"
}

allow {
    input.method == "PUT"
    input.path == "/api/factures/verify

package authz

default allow = false

allow {
    input.method == "GET"
    input.path == "/actuator/health"
}

allow {
    input.method == "GET"
    input.path == "/actuator/prometheus"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/patients"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/patients"
    input.user.roles[_] == "admin"
}

allow {
    input.method == "GET"
    input.path == "/api/hospitalization/rooms"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/hospitalization/admit"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "GET"
    input.path == "/api/pharmacy/medications"
    input.user.roles[_] == "pharmacist"
}

allow {
    input.method == "POST"
    input.path == "/api/pharmacy/medication"
    input.user.roles[_] == "pharmacist"
}

allow {
    input.method == "POST"
    input.path == "/api/pharmacy/dispensation"
    input.user.roles[_] == "pharmacist"
}

allow {
    input.method == "POST"
    input.path == "/api/pharmacy/drug-interaction"
    input.user.roles[_] == "pharmacist"
}

allow {
    input.method == "GET"
    input.path == "/api/certificates/certificate"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/certificates/certificate"
    input.user.roles[_] == "doctor"
}

allow {
    input.method == "POST"
    input.path == "/api/certificates/template"
    input.user.roles[_] == "admin"
}
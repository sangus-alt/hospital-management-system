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
import { Consulta } from './interfaces/consulta';
import { Medico } from './interfaces/medico';
import { StatusConsulta } from './types/statusConsulta';
import { Especialidade } from "./types/especialidade";
import { Paciente } from "./types/paciente";

const cardiologia: Especialidade = {
    id: 1,
    nome: "Cardiologia",
};

const medico1: Medico = {
    id:1,
    nome: "Dr. Roberto Silva",
    crm: "CRM12345",
    especialidade: cardiologia,
    ativo: true,
};

const paciente1: Paciente = {
    id: 1,
    nome: "Carlos Andrade",
    cpf: "123.523.423-09",
    email: "c.andrade@gmail.com",
};
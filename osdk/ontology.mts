import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objEmpreiteiroRegistro = defineObject({
  apiName: "EmpreiteiroRegistro",
  displayName: "Contractor Registry Entry",
  pluralDisplayName: "Contractor Registry Entrys",
  description: "A registered public-works contractor, goods supplier, or state service provider in the Cadastro Único de Empreiteiros (UFSA Artigos 43-45).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    razaoSocial: str(),
    nuit: str(),
    categoriaRegistro: str(),
    dataInscricao: ts(),
    ativo: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFaseContratacao = defineObject({
  apiName: "FaseContratacao",
  displayName: "Procurement Phase",
  pluralDisplayName: "Procurement Phases",
  description: "A discrete phase within the public-procurement lifecycle as defined by Decreto n.º 79/2022 (e.g., qualification, invitation, evaluation, award, contract execution).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nomeFase: str(),
    sequencia: int(),
    dataInicio: ts(),
    dataFim: ts(),
    concluida: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDecretoNormativo = defineObject({
  apiName: "DecretoNormativo",
  displayName: "Normative Decree",
  pluralDisplayName: "Normative Decrees",
  description: "A statutory instrument cited in the compliance knowledge base, such as Decreto n.º 79/2022 or other Boletim da República publications.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    numeroDecreto: str(),
    dataPublicacao: ts(),
    titulo: str(),
    vigente: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegistroAuditoria = defineObject({
  apiName: "RegistroAuditoria",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only audit record capturing a governor decision, registry mutation, or compliance check outcome.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    timestampRegistro: ts(),
    tipoEvento: str(),
    resultado: str(),
    detalhes: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFatoEstatuto = defineObject({
  apiName: "FatoEstatuto",
  displayName: "Statute Fact",
  pluralDisplayName: "Statute Facts",
  description: "A discrete factual assertion derived from statute or regulatory text, used by the governor to validate compliance.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artigoReferencia: str(),
    textoFato: str(),
    fonte: str(),
    verificado: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objOperacaoGovernor = defineObject({
  apiName: "OperacaoGovernor",
  displayName: "Governor Operation",
  pluralDisplayName: "Governor Operations",
  description: "A governed operation executed by the market-entry compliance governor, such as a registry check, phase validation, or statute lookup.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nomeOperacao: str(),
    estado: str(),
    duracaoSegundos: dbl(),
    dataInicio: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEmpreiteiroParticipaFase = defineLink({
  apiName: "empreiteiroParticipaFase",
  one: {
    object: objEmpreiteiroRegistro,
    metadata: {
      apiName: "fasesContratacao",
      displayName: "fasesContratacao",
      pluralDisplayName: "fasesContratacao",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFaseContratacao,
    metadata: {
      apiName: "empreiteiros",
      displayName: "empreiteiros",
      pluralDisplayName: "empreiteiros",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFasesReferenciamDecreto = defineLink({
  apiName: "fasesReferenciamDecreto",
  one: {
    object: objFaseContratacao,
    metadata: {
      apiName: "decretosNormativos",
      displayName: "decretosNormativos",
      pluralDisplayName: "decretosNormativos",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDecretoNormativo,
    metadata: {
      apiName: "fases",
      displayName: "fases",
      pluralDisplayName: "fases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkOperacaoRegistraAuditoria = defineLink({
  apiName: "operacaoRegistraAuditoria",
  one: {
    object: objOperacaoGovernor,
    metadata: {
      apiName: "registrosAuditoria",
      displayName: "registrosAuditoria",
      pluralDisplayName: "registrosAuditoria",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegistroAuditoria,
    metadata: {
      apiName: "operacoes",
      displayName: "operacoes",
      pluralDisplayName: "operacoes",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkFatoEstatutoFundamentaOperacao = defineLink({
  apiName: "fatoEstatutoFundamentaOperacao",
  one: {
    object: objFatoEstatuto,
    metadata: {
      apiName: "operacoesFundamentadas",
      displayName: "operacoesFundamentadas",
      pluralDisplayName: "operacoesFundamentadas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objOperacaoGovernor,
    metadata: {
      apiName: "fatosEstatuto",
      displayName: "fatosEstatuto",
      pluralDisplayName: "fatosEstatuto",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDecretoContemFatos = defineLink({
  apiName: "decretoContemFatos",
  one: {
    object: objDecretoNormativo,
    metadata: {
      apiName: "fatosEstatuto",
      displayName: "fatosEstatuto",
      pluralDisplayName: "fatosEstatuto",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFatoEstatuto,
    metadata: {
      apiName: "decretos",
      displayName: "decretos",
      pluralDisplayName: "decretos",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegistrarCadastroUnico = defineCreateObjectAction({
  objectType: objEmpreiteiroRegistro,
  apiName: "registrar-cadastro-unico",
  displayName: "Register Contractor in Cadastro Único",
  description: "Create a new contractor registry entry in the Cadastro Único de Empreiteiros, validating NUIT and category against UFSA Artigos 43-45.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    razaoSocial: reqStr(),
    nuit: reqStr(),
    categoriaRegistro: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecutarVerificacaoGovernor = defineCreateObjectAction({
  objectType: objOperacaoGovernor,
  apiName: "executar-verificacao-governor",
  displayName: "Execute Governor Compliance Check",
  description: "Run a governor compliance verification against the current registry state and statute facts, producing an audit ledger entry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nomeOperacao: reqStr(),
    estado: reqStr(),
    duracaoSegundos: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionTransicionarFaseContratacao = defineCreateObjectAction({
  objectType: objFaseContratacao,
  apiName: "transicionar-fase-contratacao",
  displayName: "Transition Procurement Phase",
  description: "Advance a procurement phase to its next state, enforcing sequential ordering per Decreto n.º 79/2022.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nomeFase: reqStr(),
    sequencia: reqInt(),
    dataInicio: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCitarFatoEstatuto = defineCreateObjectAction({
  objectType: objFatoEstatuto,
  apiName: "citar-fato-estatuto",
  displayName: "Cite Statute Fact",
  description: "Record a new statute fact citation from a normative decree or UFSA publication, with source verification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artigoReferencia: reqStr(),
    textoFato: reqStr(),
    fonte: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRevogarRegistroEmpreiteiro = defineCreateObjectAction({
  objectType: objEmpreiteiroRegistro,
  apiName: "revogar-registro-empreiteiro",
  displayName: "Revoke Contractor Registration",
  description: "Deactivate a contractor's registration in the Cadastro Único, recording the revocation in the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    razaoSocial: reqStr(),
    nuit: reqStr(),
    categoriaRegistro: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

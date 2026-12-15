import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registrarCadastroUnico {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ativo: {
      displayName: 'Ativo';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    categoriaRegistro: {
      displayName: 'CategoriaRegistro';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataInscricao: {
      displayName: 'DataInscricao';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nuit: {
      displayName: 'Nuit';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    razaoSocial: {
      displayName: 'RazaoSocial';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Create a new contractor registry entry in the Cadastro Único de Empreiteiros, validating NUIT and category against UFSA Artigos 43-45.
   */
  export interface Params {
    readonly ativo?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly categoriaRegistro: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataInscricao?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nuit: ActionParam.PrimitiveType<'string'>;

    readonly razaoSocial: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new contractor registry entry in the Cadastro Único de Empreiteiros, validating NUIT and category against UFSA Artigos 43-45.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registrarCadastroUnico.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registrarCadastroUnico.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new contractor registry entry in the Cadastro Único de Empreiteiros, validating NUIT and category against UFSA Artigos 43-45.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [ativo]
 * @param {ActionParam.PrimitiveType<"string">} categoriaRegistro
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dataInscricao]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nuit
 * @param {ActionParam.PrimitiveType<"string">} razaoSocial
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registrarCadastroUnico extends ActionDefinition<registrarCadastroUnico.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registrarCadastroUnico';
    description: 'Create a new contractor registry entry in the Cadastro Único de Empreiteiros, validating NUIT and category against UFSA Artigos 43-45.';
    displayName: 'Register Contractor in Cadastro Único';
    modifiedEntities: {
      EmpreiteiroRegistro: {
        created: true;
        modified: false;
      };
    };
    parameters: registrarCadastroUnico.ParamsDefinition;
    rid: 'ri.action.registrar-cadastro-unico';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'registrar-cadastro-unico';

    signatures: registrarCadastroUnico.Signatures;
  };
  apiName: 'registrarCadastroUnico';
  type: 'action';
  unsanitizedApiName: 'registrar-cadastro-unico';
  osdkMetadata: typeof $osdkMetadata;
}

export const registrarCadastroUnico: registrarCadastroUnico = {
  apiName: 'registrarCadastroUnico',
  type: 'action',
  unsanitizedApiName: 'registrar-cadastro-unico',
  osdkMetadata: $osdkMetadata,
};

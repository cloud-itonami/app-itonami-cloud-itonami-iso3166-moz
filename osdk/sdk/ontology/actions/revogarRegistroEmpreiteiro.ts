import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace revogarRegistroEmpreiteiro {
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
   * Deactivate a contractor's registration in the Cadastro Único, recording the revocation in the audit ledger.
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
     * Deactivate a contractor's registration in the Cadastro Único, recording the revocation in the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: revogarRegistroEmpreiteiro.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<revogarRegistroEmpreiteiro.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deactivate a contractor's registration in the Cadastro Único, recording the revocation in the audit ledger.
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
export interface revogarRegistroEmpreiteiro extends ActionDefinition<revogarRegistroEmpreiteiro.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'revogarRegistroEmpreiteiro';
    description: "Deactivate a contractor's registration in the Cadastro Único, recording the revocation in the audit ledger.";
    displayName: 'Revoke Contractor Registration';
    modifiedEntities: {
      EmpreiteiroRegistro: {
        created: true;
        modified: false;
      };
    };
    parameters: revogarRegistroEmpreiteiro.ParamsDefinition;
    rid: 'ri.action.revogar-registro-empreiteiro';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'revogar-registro-empreiteiro';

    signatures: revogarRegistroEmpreiteiro.Signatures;
  };
  apiName: 'revogarRegistroEmpreiteiro';
  type: 'action';
  unsanitizedApiName: 'revogar-registro-empreiteiro';
  osdkMetadata: typeof $osdkMetadata;
}

export const revogarRegistroEmpreiteiro: revogarRegistroEmpreiteiro = {
  apiName: 'revogarRegistroEmpreiteiro',
  type: 'action',
  unsanitizedApiName: 'revogar-registro-empreiteiro',
  osdkMetadata: $osdkMetadata,
};

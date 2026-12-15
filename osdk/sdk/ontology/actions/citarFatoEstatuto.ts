import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace citarFatoEstatuto {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artigoReferencia: {
      displayName: 'ArtigoReferencia';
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
    fonte: {
      displayName: 'Fonte';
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
    textoFato: {
      displayName: 'TextoFato';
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
    verificado: {
      displayName: 'Verificado';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Record a new statute fact citation from a normative decree or UFSA publication, with source verification.
   */
  export interface Params {
    readonly artigoReferencia: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fonte: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly textoFato: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verificado?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new statute fact citation from a normative decree or UFSA publication, with source verification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: citarFatoEstatuto.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<citarFatoEstatuto.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new statute fact citation from a normative decree or UFSA publication, with source verification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artigoReferencia
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fonte
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} textoFato
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [verificado]
 */
export interface citarFatoEstatuto extends ActionDefinition<citarFatoEstatuto.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'citarFatoEstatuto';
    description: 'Record a new statute fact citation from a normative decree or UFSA publication, with source verification.';
    displayName: 'Cite Statute Fact';
    modifiedEntities: {
      FatoEstatuto: {
        created: true;
        modified: false;
      };
    };
    parameters: citarFatoEstatuto.ParamsDefinition;
    rid: 'ri.action.citar-fato-estatuto';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'citar-fato-estatuto';

    signatures: citarFatoEstatuto.Signatures;
  };
  apiName: 'citarFatoEstatuto';
  type: 'action';
  unsanitizedApiName: 'citar-fato-estatuto';
  osdkMetadata: typeof $osdkMetadata;
}

export const citarFatoEstatuto: citarFatoEstatuto = {
  apiName: 'citarFatoEstatuto',
  type: 'action',
  unsanitizedApiName: 'citar-fato-estatuto',
  osdkMetadata: $osdkMetadata,
};

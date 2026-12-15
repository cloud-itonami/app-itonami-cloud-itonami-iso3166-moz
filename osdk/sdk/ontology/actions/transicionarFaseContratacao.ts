import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace transicionarFaseContratacao {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    concluida: {
      displayName: 'Concluida';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataFim: {
      displayName: 'DataFim';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    dataInicio: {
      displayName: 'DataInicio';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    nomeFase: {
      displayName: 'NomeFase';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sequencia: {
      displayName: 'Sequencia';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Advance a procurement phase to its next state, enforcing sequential ordering per Decreto n.º 79/2022.
   */
  export interface Params {
    readonly concluida?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataFim?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly dataInicio: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nomeFase: ActionParam.PrimitiveType<'string'>;

    readonly sequencia: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Advance a procurement phase to its next state, enforcing sequential ordering per Decreto n.º 79/2022.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: transicionarFaseContratacao.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<transicionarFaseContratacao.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Advance a procurement phase to its next state, enforcing sequential ordering per Decreto n.º 79/2022.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [concluida]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dataFim]
 * @param {ActionParam.PrimitiveType<"timestamp">} dataInicio
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nomeFase
 * @param {ActionParam.PrimitiveType<"integer">} sequencia
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface transicionarFaseContratacao extends ActionDefinition<transicionarFaseContratacao.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'transicionarFaseContratacao';
    description: 'Advance a procurement phase to its next state, enforcing sequential ordering per Decreto n.º 79/2022.';
    displayName: 'Transition Procurement Phase';
    modifiedEntities: {
      FaseContratacao: {
        created: true;
        modified: false;
      };
    };
    parameters: transicionarFaseContratacao.ParamsDefinition;
    rid: 'ri.action.transicionar-fase-contratacao';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'transicionar-fase-contratacao';

    signatures: transicionarFaseContratacao.Signatures;
  };
  apiName: 'transicionarFaseContratacao';
  type: 'action';
  unsanitizedApiName: 'transicionar-fase-contratacao';
  osdkMetadata: typeof $osdkMetadata;
}

export const transicionarFaseContratacao: transicionarFaseContratacao = {
  apiName: 'transicionarFaseContratacao',
  type: 'action',
  unsanitizedApiName: 'transicionar-fase-contratacao',
  osdkMetadata: $osdkMetadata,
};

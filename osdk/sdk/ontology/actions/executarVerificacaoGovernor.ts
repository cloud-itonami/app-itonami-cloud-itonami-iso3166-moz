import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executarVerificacaoGovernor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dataInicio: {
      displayName: 'DataInicio';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    duracaoSegundos: {
      displayName: 'DuracaoSegundos';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    estado: {
      displayName: 'Estado';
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
    nomeOperacao: {
      displayName: 'NomeOperacao';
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
   * Run a governor compliance verification against the current registry state and statute facts, producing an audit ledger entry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dataInicio?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly duracaoSegundos: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly estado: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nomeOperacao: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Run a governor compliance verification against the current registry state and statute facts, producing an audit ledger entry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executarVerificacaoGovernor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executarVerificacaoGovernor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Run a governor compliance verification against the current registry state and statute facts, producing an audit ledger entry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [dataInicio]
 * @param {ActionParam.PrimitiveType<"double">} duracaoSegundos
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} estado
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} nomeOperacao
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executarVerificacaoGovernor extends ActionDefinition<executarVerificacaoGovernor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executarVerificacaoGovernor';
    description: 'Run a governor compliance verification against the current registry state and statute facts, producing an audit ledger entry.';
    displayName: 'Execute Governor Compliance Check';
    modifiedEntities: {
      OperacaoGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: executarVerificacaoGovernor.ParamsDefinition;
    rid: 'ri.action.executar-verificacao-governor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'executar-verificacao-governor';

    signatures: executarVerificacaoGovernor.Signatures;
  };
  apiName: 'executarVerificacaoGovernor';
  type: 'action';
  unsanitizedApiName: 'executar-verificacao-governor';
  osdkMetadata: typeof $osdkMetadata;
}

export const executarVerificacaoGovernor: executarVerificacaoGovernor = {
  apiName: 'executarVerificacaoGovernor',
  type: 'action',
  unsanitizedApiName: 'executar-verificacao-governor',
  osdkMetadata: $osdkMetadata,
};

import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EmpreiteiroRegistro } from './EmpreiteiroRegistro.js';
import type { DecretoNormativo } from './DecretoNormativo.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FaseContratacao {
  export type PropertyKeys =
    | 'concluida'
    | 'createdAt'
    | 'dataFim'
    | 'dataInicio'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'nomeFase'
    | 'sequencia'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly decretosNormativos: DecretoNormativo.ObjectSet;
    readonly empreiteiros: $SingleLinkAccessor<EmpreiteiroRegistro>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Concluida'
     */
    readonly concluida: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataFim'
     */
    readonly dataFim: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataInicio'
     */
    readonly dataInicio: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NomeFase'
     */
    readonly nomeFase: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Sequencia'
     */
    readonly sequencia: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FaseContratacao, FaseContratacao.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaseContratacao.Props = keyof FaseContratacao.Props,
  > = $Osdk.Instance<FaseContratacao, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FaseContratacao.Props = keyof FaseContratacao.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FaseContratacao extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FaseContratacao';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FaseContratacao.ObjectSet;
    props: FaseContratacao.Props;
    linksType: FaseContratacao.Links;
    strictProps: FaseContratacao.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FaseContratacao';
    description: 'A discrete phase within the public-procurement lifecycle as defined by Decreto n.º 79/2022 (e.g., qualification, invitation, evaluation, award, contract execution).';
    displayName: 'Procurement Phase';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      decretosNormativos: $ObjectMetadata.Link<DecretoNormativo, true>;
      empreiteiros: $ObjectMetadata.Link<EmpreiteiroRegistro, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Concluida'
       */
      concluida: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataFim'
       */
      dataFim: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataInicio'
       */
      dataInicio: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NomeFase'
       */
      nomeFase: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Sequencia'
       */
      sequencia: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FaseContratacao';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FaseContratacao = {
  type: 'object',
  apiName: 'FaseContratacao',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FaseContratacao',
  },
} satisfies FaseContratacao & { internalDoNotUseMetadata: { rid: string } } as FaseContratacao;

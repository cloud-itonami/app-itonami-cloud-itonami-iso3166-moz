import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FaseContratacao } from './FaseContratacao.js';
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

export namespace EmpreiteiroRegistro {
  export type PropertyKeys =
    | 'ativo'
    | 'categoriaRegistro'
    | 'createdAt'
    | 'dataInscricao'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'nuit'
    | 'razaoSocial'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly fasesContratacao: FaseContratacao.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Ativo'
     */
    readonly ativo: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CategoriaRegistro'
     */
    readonly categoriaRegistro: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DataInscricao'
     */
    readonly dataInscricao: $PropType['timestamp'] | undefined;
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
     *   display name: 'Nuit'
     */
    readonly nuit: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RazaoSocial'
     */
    readonly razaoSocial: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmpreiteiroRegistro, EmpreiteiroRegistro.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmpreiteiroRegistro.Props = keyof EmpreiteiroRegistro.Props,
  > = $Osdk.Instance<EmpreiteiroRegistro, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmpreiteiroRegistro.Props = keyof EmpreiteiroRegistro.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmpreiteiroRegistro extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmpreiteiroRegistro';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmpreiteiroRegistro.ObjectSet;
    props: EmpreiteiroRegistro.Props;
    linksType: EmpreiteiroRegistro.Links;
    strictProps: EmpreiteiroRegistro.StrictProps;
    requiredProps: 'entityId';
    apiName: 'EmpreiteiroRegistro';
    description: 'A registered public-works contractor, goods supplier, or state service provider in the Cadastro Único de Empreiteiros (UFSA Artigos 43-45).';
    displayName: 'Contractor Registry Entry';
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
      fasesContratacao: $ObjectMetadata.Link<FaseContratacao, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Ativo'
       */
      ativo: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CategoriaRegistro'
       */
      categoriaRegistro: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DataInscricao'
       */
      dataInscricao: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'Nuit'
       */
      nuit: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RazaoSocial'
       */
      razaoSocial: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmpreiteiroRegistro';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmpreiteiroRegistro = {
  type: 'object',
  apiName: 'EmpreiteiroRegistro',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmpreiteiroRegistro',
  },
} satisfies EmpreiteiroRegistro & { internalDoNotUseMetadata: { rid: string } } as EmpreiteiroRegistro;

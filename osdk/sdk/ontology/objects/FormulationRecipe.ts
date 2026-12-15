import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionBatch } from './ProductionBatch.js';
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

export namespace FormulationRecipe {
  export type PropertyKeys =
    | 'allergenFlags'
    | 'bakingDurationMin'
    | 'bakingTempCelsius'
    | 'batchId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'ingredientList'
    | 'mixingDurationMin'
    | 'recipeId'
    | 'recipeName'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly recipe: $SingleLinkAccessor<ProductionBatch>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AllergenFlags'
     */
    readonly allergenFlags: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BakingDurationMin'
     */
    readonly bakingDurationMin: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BakingTempCelsius'
     */
    readonly bakingTempCelsius: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BatchId'
     */
    readonly batchId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'IngredientList'
     */
    readonly ingredientList: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MixingDurationMin'
     */
    readonly mixingDurationMin: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RecipeId'
     */
    readonly recipeId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RecipeName'
     */
    readonly recipeName: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FormulationRecipe, FormulationRecipe.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormulationRecipe.Props = keyof FormulationRecipe.Props,
  > = $Osdk.Instance<FormulationRecipe, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FormulationRecipe.Props = keyof FormulationRecipe.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FormulationRecipe extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FormulationRecipe';
  primaryKeyApiName: 'recipeId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FormulationRecipe.ObjectSet;
    props: FormulationRecipe.Props;
    linksType: FormulationRecipe.Links;
    strictProps: FormulationRecipe.StrictProps;
    requiredProps: 'recipeId';
    apiName: 'FormulationRecipe';
    description: 'A standardized recipe defining ingredient ratios, mixing parameters, and baking specifications for a bakery product.';
    displayName: 'Formulation Recipe';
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
      recipe: $ObjectMetadata.Link<ProductionBatch, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'recipeId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AllergenFlags'
       */
      allergenFlags: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BakingDurationMin'
       */
      bakingDurationMin: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BakingTempCelsius'
       */
      bakingTempCelsius: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BatchId'
       */
      batchId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'IngredientList'
       */
      ingredientList: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MixingDurationMin'
       */
      mixingDurationMin: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipeId'
       */
      recipeId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RecipeName'
       */
      recipeName: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FormulationRecipe';
    status: 'ACTIVE';
    titleProperty: 'recipeId';
    type: 'object';
    visibility: undefined;
  };
}

export const FormulationRecipe = {
  type: 'object',
  apiName: 'FormulationRecipe',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'recipeId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FormulationRecipe',
  },
} satisfies FormulationRecipe & { internalDoNotUseMetadata: { rid: string } } as FormulationRecipe;

import { RECIPES, type Recipe } from '../../data/inventory';
import type { GeneratedPoolEntry, Inventory, Item } from '../../types';
import { getSatchelCapacityState } from './inventorySatchelState';

export interface InventoryCraftingMaterialState {
    name: string;
    required: number;
    available: number;
    missing: number;
}

export interface InventoryCraftingRecipeState {
    recipe: Recipe;
    materials: InventoryCraftingMaterialState[];
    isCraftable: boolean;
    missingMaterials: number;
}

export type InventoryCraftResult =
    | { status: 'crafted'; inventory: Inventory; recipe: Recipe; succeeded: boolean; output: Item[] }
    | { status: 'rejected'; reason: 'unknown-recipe' | 'missing-materials' | 'satchel-full' | 'weight-capacity'; recipe?: Recipe };

const RECIPE_BY_ID = new Map(RECIPES.map((recipe) => [recipe.id, recipe]));

function normalizeName(value: string): string {
    return value.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function countInventoryItems(items: Item[]): Map<string, number> {
    const counts = new Map<string, number>();

    for (const item of items) {
        const key = normalizeName(item.name);
        counts.set(key, (counts.get(key) ?? 0) + 1);
    }

    return counts;
}

function countRecipeMaterials(materialsRequired: string[]): { name: string; required: number }[] {
    const counts = new Map<string, { name: string; required: number }>();

    for (const materialName of materialsRequired) {
        const key = normalizeName(materialName);
        const existing = counts.get(key);

        if (existing) {
            existing.required += 1;
            continue;
        }

        counts.set(key, { name: materialName, required: 1 });
    }

    return Array.from(counts.values());
}

function removeRecipeMaterials(backpack: Item[], recipe: Recipe): Item[] | null {
    const remaining = [...backpack];

    for (const material of recipe.materialsRequired) {
        const index = remaining.findIndex((item) => normalizeName(item.name) === normalizeName(material));
        if (index < 0) return null;
        remaining.splice(index, 1);
    }

    return remaining;
}

function craftOutputType(recipe: Recipe): Item['type'] {
    if (recipe.category === 'Armor') return 'ARMOR';
    if (recipe.category === 'Weapon') return 'WEAPON';
    if (recipe.category === 'Alchemy' || recipe.category === 'Cooking') return 'CONSUMABLE';
    return 'MISC';
}

function createCraftedItems(recipe: Recipe, backpack: Item[]): Item[] {
    const idPrefix = `crafted_${recipe.id}_`;
    const usedIds = new Set(backpack.map((item) => item.id));
    let sequence = 1;

    return Array.from({ length: recipe.outputQuantity }, () => {
        while (usedIds.has(`${idPrefix}${sequence}`)) sequence += 1;
        const id = `${idPrefix}${sequence}`;
        usedIds.add(id);
        sequence += 1;
        return {
            id,
            defId: recipe.id,
            name: recipe.outputItem,
            type: craftOutputType(recipe),
            rarity: 'COMMON',
            icon: 'GiAnvilImpact',
            description: recipe.description,
            tags: ['Crafted', recipe.category],
            value: 1,
            // Recipe data does not define output mass. A crafted unit uses the
            // explicit, conservative one-kilogram inventory rule.
            weight: 1,
        };
    });
}

function calculateWeight(inventory: Inventory): number {
    return Math.round(([
        ...Object.values(inventory.equipment),
        ...inventory.backpack,
    ].reduce((sum, item) => sum + (item?.weight ?? 0), 0)) * 10) / 10;
}

/**
 * Applies one crafting attempt atomically. Materials are always consumed once
 * an attempt starts; an unsuccessful roll simply produces no output.
 */
export function craftInventoryRecipe(
    inventory: Inventory,
    entries: GeneratedPoolEntry[],
    recipeId: string,
    roll = Math.random(),
): InventoryCraftResult {
    const recipe = resolveInventoryRecipes(entries).find((candidate) => candidate.id === recipeId);
    if (!recipe) return { status: 'rejected', reason: 'unknown-recipe' };

    const recipeState = buildInventoryCraftingState(inventory, entries).find((state) => state.recipe.id === recipeId);
    if (!recipeState?.isCraftable) return { status: 'rejected', reason: 'missing-materials', recipe };

    const succeeded = roll >= recipe.failureChance / 100;
    const backpackAfterMaterials = removeRecipeMaterials(inventory.backpack, recipe);
    if (!backpackAfterMaterials) return { status: 'rejected', reason: 'missing-materials', recipe };
    const output = succeeded ? createCraftedItems(recipe, backpackAfterMaterials) : [];
    const satchelState = getSatchelCapacityState(backpackAfterMaterials.length, inventory.equipment, output.length);
    if (satchelState.overflowSlots > 0) return { status: 'rejected', reason: 'satchel-full', recipe };

    const nextInventory: Inventory = {
        ...inventory,
        backpack: [...backpackAfterMaterials, ...output],
    };
    const currentWeight = calculateWeight(nextInventory);
    if (currentWeight > inventory.weight.max) return { status: 'rejected', reason: 'weight-capacity', recipe };

    return {
        status: 'crafted',
        inventory: { ...nextInventory, weight: { ...inventory.weight, current: currentWeight } },
        recipe,
        succeeded,
        output,
    };
}

export function resolveInventoryRecipes(entries: GeneratedPoolEntry[]): Recipe[] {
    const recipes: Recipe[] = [];
    const seen = new Set<string>();

    for (const entry of entries) {
        const recipe = RECIPE_BY_ID.get(entry.id);
        if (!recipe || seen.has(recipe.id)) continue;

        seen.add(recipe.id);
        recipes.push(recipe);
    }

    return recipes;
}

export function buildInventoryCraftingState(
    inventory: Inventory,
    entries: GeneratedPoolEntry[],
): InventoryCraftingRecipeState[] {
    const inventoryCounts = countInventoryItems(inventory.backpack);

    return resolveInventoryRecipes(entries).map((recipe) => {
        const materials = countRecipeMaterials(recipe.materialsRequired).map((material) => {
            const available = inventoryCounts.get(normalizeName(material.name)) ?? 0;
            const missing = Math.max(0, material.required - available);

            return {
                name: material.name,
                required: material.required,
                available,
                missing,
            };
        });

        return {
            recipe,
            materials,
            isCraftable: materials.every((material) => material.missing === 0),
            missingMaterials: materials.filter((material) => material.missing > 0).length,
        };
    });
}

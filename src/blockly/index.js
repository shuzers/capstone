// Register all custom block definitions and the Solidity generator
import { registerContractBlocks } from './blocks/contract.js';
import { registerVariableBlocks } from './blocks/variables.js';
import { registerFunctionBlocks } from './blocks/functions.js';
import { registerControlBlocks } from './blocks/control.js';
import { registerSecurityBlocks } from './blocks/security.js';
import { registerEventBlocks } from './blocks/events.js';
import { registerDataStructureBlocks } from './blocks/dataStructures.js';
import { registerMathBlocks } from './blocks/math.js';
import { registerInheritanceBlocks } from './blocks/inheritance.js';

registerContractBlocks();
registerVariableBlocks();
registerFunctionBlocks();
registerControlBlocks();
registerSecurityBlocks();
registerEventBlocks();
registerDataStructureBlocks();
registerMathBlocks();
registerInheritanceBlocks();

export { SolidityGenerator } from './generators/solidity.js';
export { toolboxConfig } from './toolbox.js';

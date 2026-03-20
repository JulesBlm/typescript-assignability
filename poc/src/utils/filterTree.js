export function filterTree(node, allowedNames) {
  if (!node.children) {
    return allowedNames.has(node.name) ? { ...node } : null;
  }

  // Recursively filter children, collecting results
  const filteredChildren = [];
  for (const child of node.children) {
    const result = filterTree(child, allowedNames);
    if (result) filteredChildren.push(result);
  }

  if (allowedNames.has(node.name)) {
    // This node is allowed — keep it with its filtered children
    if (filteredChildren.length === 0) {
      return { ...node, children: undefined, size: node.size || 100 };
    }
    return { ...node, children: filteredChildren };
  }

  // This node is NOT allowed — hoist its children up to the caller
  // Return them as an array so the parent can spread them in
  return filteredChildren.length > 0 ? filteredChildren : null;
}

// Wrapper that handles the hoisting at the top level
export function filterTreeRoot(root, allowedNames) {
  const result = filterTree(root, allowedNames);
  if (!result) return null;
  // Root should never be hoisted, but handle arrays defensively
  if (Array.isArray(result)) return null;
  // Flatten any hoisted arrays in children
  return flattenChildren(result);
}

function flattenChildren(node) {
  if (!node.children) return node;
  const flat = [];
  for (const child of node.children) {
    if (Array.isArray(child)) {
      flat.push(...child.map(flattenChildren));
    } else {
      flat.push(flattenChildren(child));
    }
  }
  return { ...node, children: flat.length > 0 ? flat : undefined, size: flat.length > 0 ? node.size : (node.size || 100) };
}
